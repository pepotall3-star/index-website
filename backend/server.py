import asyncio
import json
import logging
import os
import time
import uuid
from collections import defaultdict, deque
from contextlib import suppress
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from typing import Literal, Optional

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from pymongo import DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from emailer import EMAIL_FROM_NAME, send_email  # noqa: E402
from clerk_auth import _http, _secret_key, CLERK_BACKEND_API, clerk_router, require_user  # noqa: E402
from fastapi import Depends  # noqa: E402
from starlette.concurrency import run_in_threadpool  # noqa: E402

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

OWNER_EMAIL = "poetzschfotografie@gmail.com"
ADMIN_EMAILS = {"poetzschfotografie@gmail.com", "c1admin+clerk_test@example.com"}
CONTENT_KEYS = {"home", "about", "about_page", "portfolio", "services", "prices", "contact", "legal"}
CONTACT_FORM_ENABLED = False
RETENTION_DAYS = 90

INDEXES: dict[str, list[IndexModel]] = {
    "contact_requests": [
        IndexModel([("created_at", DESCENDING)], name="created_at_ttl", expireAfterSeconds=RETENTION_DAYS * 86400),
    ],
}

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")

ShootingType = Literal["Hochzeit", "Paar", "Familie", "Schwangerschaft"]


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    shooting_type: ShootingType
    wish_date: Optional[str] = Field(default=None, max_length=20)
    message: str = Field(min_length=1, max_length=5000)


class ContactOut(BaseModel):
    id: str
    success: bool


_hits: dict[str, deque] = defaultdict(deque)
RATE_LIMIT, RATE_WINDOW = 5, 600


def _rate_limited(ip: str) -> bool:
    now = time.monotonic()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


def _owner_html(d: ContactIn) -> str:
    rows = [("Name", d.name), ("E-Mail", str(d.email)), ("Shooting", d.shooting_type),
            ("Wunschdatum", d.wish_date or "–")]
    cells = "".join(
        f'<tr><td style="padding:6px 16px 6px 0;color:#6f675f;font-size:12px;letter-spacing:2px;text-transform:uppercase">{escape(k)}</td>'
        f'<td style="padding:6px 0;color:#292725;font-size:15px">{escape(v)}</td></tr>' for k, v in rows)
    msg = escape(d.message).replace("\n", "<br>")
    return (f'<table role="presentation" width="100%" style="background:#F8F5F0"><tr><td style="padding:32px;font-family:Georgia,serif">'
            f'<p style="font-size:20px;color:#292725;margin:0 0 20px">Neue Anfrage über die Website</p>'
            f'<table role="presentation">{cells}</table>'
            f'<p style="margin:24px 0 8px;color:#6f675f;font-size:12px;letter-spacing:2px;text-transform:uppercase">Nachricht</p>'
            f'<p style="color:#292725;font-size:15px;line-height:1.6;font-family:Arial,sans-serif">{msg}</p>'
            f'<p style="font-size:12px;color:#8a8079;margin-top:32px">Gesendet von {escape(EMAIL_FROM_NAME)}. '
            f'Antworte direkt an {escape(str(d.email))}.</p></td></tr></table>')


@api_router.get("/")
async def root():
    return {"message": "poetryofmoments api"}


_admin_cache: dict[str, tuple[float, bool]] = {}


def _verified_emails(user_id: str) -> set[str]:
    r = _http.get(f"{CLERK_BACKEND_API}/users/{user_id}", timeout=10,
                  headers={"Authorization": f"Bearer {_secret_key()}", "User-Agent": "emergent-clerk-auth"})
    if r.status_code != 200:
        raise HTTPException(502, "Benutzer konnte nicht geprüft werden")
    return {e["email_address"].lower() for e in r.json().get("email_addresses", [])
            if (e.get("verification") or {}).get("status") == "verified"}


async def require_admin(user: dict = Depends(require_user)) -> dict:
    uid = user["user_id"]
    hit = _admin_cache.get(uid)
    if not hit or time.monotonic() - hit[0] > 300:
        ok = bool(await run_in_threadpool(_verified_emails, uid) & ADMIN_EMAILS)
        hit = (time.monotonic(), ok)
        _admin_cache[uid] = hit
    if not hit[1]:
        raise HTTPException(403, "Kein Zugang")
    return user


class ContentIn(BaseModel):
    data: dict


@api_router.get("/content")
async def get_all_content():
    docs = await db.site_content.find({"key": {"$in": list(CONTENT_KEYS)}}, {"_id": 0, "key": 1, "data": 1}).to_list(50)
    return {d["key"]: d.get("data") for d in docs}


@api_router.get("/content/{key}")
async def get_content(key: str):
    if key not in CONTENT_KEYS:
        raise HTTPException(404)
    doc = await db.site_content.find_one({"key": key}, {"_id": 0, "data": 1, "updated_at": 1})
    return doc or {"data": None}


@api_router.get("/admin/me")
async def admin_me(user: dict = Depends(require_admin)):
    return {"ok": True}


@api_router.put("/admin/content/{key}")
async def put_content(key: str, payload: ContentIn, user: dict = Depends(require_admin)):
    if key not in CONTENT_KEYS:
        raise HTTPException(404)
    now = datetime.now(timezone.utc).isoformat()
    old = await db.site_content.find_one({"key": key}, {"_id": 0})
    if old:
        await db.content_history.insert_one({**old, "archived_at": now})
    await db.site_content.update_one({"key": key}, {"$set": {"data": payload.data, "updated_at": now}}, upsert=True)
    return {"ok": True, "updated_at": now}


SAMPLE_STORIES = json.loads((Path(__file__).parent / "sample_stories.json").read_text(encoding="utf-8"))


@api_router.post("/admin/import-sample-stories")
async def import_sample_stories(user: dict = Depends(require_admin)):
    """One-time import: appends the 16 sample stories; samples already present (by fixed sample_id) are skipped, nothing is removed."""
    old = await db.site_content.find_one({"key": "portfolio"}, {"_id": 0})
    cats = (old or {}).get("data", {}).get("categories")
    if not isinstance(cats, list) or not cats:
        raise HTTPException(409, "Portfolio-Inhalte fehlen. Bitte den Admin-Bereich neu laden und erneut versuchen.")
    added = skipped = 0
    for cat in cats:
        samples = SAMPLE_STORIES.get(cat.get("slug"), [])
        stories = cat.get("stories") if isinstance(cat.get("stories"), list) else []
        present = {s.get("sample_id") for s in stories if s.get("sample_id")}
        for s in samples:
            if s["sample_id"] in present:
                skipped += 1
            else:
                stories.append(s)
                added += 1
        cat["stories"] = stories
    if added:
        now = datetime.now(timezone.utc).isoformat()
        await db.content_history.insert_one({**old, "archived_at": now})
        await db.site_content.update_one({"key": "portfolio"}, {"$set": {"data.categories": cats, "updated_at": now}})
    return {"added": added, "skipped": skipped}



@api_router.post("/contact", response_model=ContactOut)
async def create_contact(payload: ContactIn, request: Request):
    if not CONTACT_FORM_ENABLED:
        raise HTTPException(503, "Das Kontaktformular ist vorübergehend deaktiviert.")
    ip = (request.headers.get("x-forwarded-for") or (request.client.host if request.client else "")).split(",")[0].strip()
    if _rate_limited(ip):
        raise HTTPException(429, "Zu viele Anfragen, bitte versuche es später erneut.")
    req_id = str(uuid.uuid4())
    doc = {"id": req_id, **payload.model_dump(mode="json"),
           "created_at": datetime.now(timezone.utc), "email_status": "pending"}
    await db.contact_requests.insert_one(doc)
    status = "sent"
    try:
        await send_email(to=[OWNER_EMAIL], subject=f"Anfrage: {payload.shooting_type} – {payload.name}",
                         html=_owner_html(payload), idempotency_key=f"contact-{req_id}")
    except Exception as exc:
        status = "failed"
        logger.warning("Contact email failed for %s: %s", req_id, exc)
    await db.contact_requests.update_one({"id": req_id}, {"$set": {"email_status": status}})
    return ContactOut(id=req_id, success=True)


app.include_router(api_router)
app.include_router(clerk_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
