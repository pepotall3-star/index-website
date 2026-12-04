"""Backend tests for POST /api/admin/import-sample-stories (one-time Portfolio import)."""
import os
import json
import urllib.request

import pytest
import requests

BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
EMAIL = "c1admin+clerk_test@example.com"


def _clerk(path, body=None, method="POST"):
    SK = os.environ["CLERK_SECRET_KEY"]
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        "https://api.clerk.com/v1" + path,
        data=data,
        method=method,
        headers={"Authorization": "Bearer " + SK, "Content-Type": "application/json",
                 "User-Agent": "emergent-test"},
    )
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        return {"__status": e.code, "__body": e.read().decode()}


@pytest.fixture(scope="module")
def token():
    # find or create the user
    from urllib.parse import quote
    users = _clerk(f"/users?email_address={quote(EMAIL)}", method="GET")
    if isinstance(users, list) and users:
        uid = users[0]["id"]
    else:
        res = _clerk("/users", {"email_address": [EMAIL], "password": "C1-Test-Pass-9182!",
                                 "skip_password_checks": True})
        assert "id" in res, f"create user failed: {res}"
        uid = res["id"]
    sess = _clerk("/sessions", {"user_id": uid})
    tok = _clerk(f"/sessions/{sess['id']}/tokens", {"expires_in_seconds": 600})
    return tok["jwt"]


def test_unauth_import_returns_401():
    r = requests.post(f"{BASE_URL}/api/admin/import-sample-stories")
    assert r.status_code == 401


def test_import_first_call_adds_15_skips_1(token):
    r = requests.post(f"{BASE_URL}/api/admin/import-sample-stories",
                      headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200, r.text
    data = r.json()
    assert data == {"added": 15, "skipped": 1}, data


def test_content_shape_after_import():
    r = requests.get(f"{BASE_URL}/api/content")
    assert r.status_code == 200
    cats = {c["slug"]: c for c in r.json()["portfolio"]["categories"]}

    # Hochzeiten: 5 stories, custom first, then the one duplicate title retained, then 3 new
    h_titles = [s["title"] for s in cats["hochzeiten"]["stories"]]
    assert h_titles == [
        "TEST Eigene Reportage",
        "Ein Tag voller Liebe – Anna & Max",
        "Für immer beginnt heute – Julia & Daniel",
        "Ein Sommer voller Erinnerungen – Lisa & Tom",
        "Zwei Herzen, eine Geschichte – Sophie & Paul",
    ], h_titles

    assert [s["title"] for s in cats["paare"]["stories"]] == [
        "Einfach wir zwei – Marie & Jonas",
        "Zuhause ist, wo du bist – Clara & Ben",
        "Salzige Luft und große Gefühle – Mia & Felix",
        "Mit dir durch jede Jahreszeit – Nina & Lukas",
    ]
    assert [s["title"] for s in cats["familien"]["stories"]] == [
        "Unser kleines großes Glück – Familie Weber",
        "Ein Nachmittag voller Lachen – Familie Schneider",
        "Gemeinsam unterwegs – Familie Hoffmann",
        "Generationen voller Liebe – Familie Berger",
    ]
    assert [s["title"] for s in cats["schwangerschaft"]["stories"]] == [
        "Ein kleines Wunder wächst – Laura",
        "Vorfreude zu dritt – Anna & David",
        "Die Magie des Anfangs – Emilia",
        "Ein neues Kapitel beginnt – Familie Müller",
    ]

    # Paare images marker preserved (was 2)
    assert len(cats["paare"]["images"]) == 2

    # Each sample story has cover + 4 images and the expected preview text
    for slug in ("hochzeiten", "paare", "familien", "schwangerschaft"):
        for s in cats[slug]["stories"]:
            if s["title"] == "TEST Eigene Reportage":
                continue
            assert s.get("cover"), f"missing cover for {s['title']}"
            assert len(s.get("images", [])) == 4, f"{s['title']} images={len(s.get('images', []))}"
            assert s.get("text") == "Beispiel-Reportage zur Vorschau.", s.get("text")


def test_import_second_call_is_idempotent(token):
    r = requests.post(f"{BASE_URL}/api/admin/import-sample-stories",
                      headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    assert r.json() == {"added": 0, "skipped": 16}

    # shape unchanged
    cats = {c["slug"]: c for c in requests.get(f"{BASE_URL}/api/content").json()["portfolio"]["categories"]}
    assert len(cats["hochzeiten"]["stories"]) == 5
    assert len(cats["paare"]["stories"]) == 4
    assert len(cats["familien"]["stories"]) == 4
    assert len(cats["schwangerschaft"]["stories"]) == 4
