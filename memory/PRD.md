# POETRY OF MOMENTS – PRD

## Original problem statement
"Erstelle mir eine Website auf Grundlage dieses Index" (uploaded index.html). Later: self-managed site via admin area ("Wir möchten unsere Website vollständig zu einer selbstständig verwaltbaren Website ausbauen … Startseite, Über uns, Portfolio, Fotos hochladen/löschen/sortieren, Galerien, Leistungen und Preise, Impressum und Datenschutz, visuelle Inline-Bearbeitung, Vorschau Desktop/Smartphone, Änderungen speichern und selbstständig veröffentlichen"). Keep design, no extra features without approval, inform about credits before each stage, stop if a stage may exceed its upper estimate.

## Architecture
- React (CRA) + FastAPI + MongoDB. Live: https://poetryofmoments.de
- Admin: /admin (Clerk email+password, Emergent-managed), /admin/sign-up. Server-side allow-list ADMIN_EMAILS = poetzschfotografie@gmail.com (verified email).
- Content: collection site_content {key, data, updated_at}; content_history archives previous version on each save.
- Keys: home, about, portfolio, services, prices, contact, legal. GET /api/content (all), GET /api/content/{key}, PUT /api/admin/content/{key} (admin).
- Frontend: site/defaults.js (ALL_DEFAULTS = fallback, current texts), site/useContent.js (single shared fetch, merge over defaults, invalidateContent), admin/schema.js (field definitions per tab; reusable later for inline editor), admin/Forms.jsx (generic form renderer: text, textarea, image path, number, lists with add/remove/up/down).
- Images still in frontend/public/photos; content stores image paths (C2 will store media URLs in same fields).
- Contact form disabled (503); email CTA instead. No analytics, local fonts.

## Implemented
- 2026 earlier: site, portfolio pages, Leistungen, legal texts, privacy changes, A1 admin (home slogan/button, prices, legal).
- 2026-12-04: Sign-up fix (/admin/sign-up route + link). Published.
- 2026-12-04: C1 Fundament – all texts of all pages + image paths editable in admin (7 tabs). Tested (iteration_2: 100%).
- 2026-12-04: Home hero back to arch window with cross-fading areas (label, click → category). New logo (swirl PNG mask src/logo-symbol.png + Cinzel wordmark) in header/footer.
- 2026-12-04: Portfolio Reportagen for all 4 categories: categories[].stories[] {title, text, cover, images[]}; /portfolio/:slug shows story cards when stories exist (else old gallery); /portfolio/:slug/:story gallery (slug from title). Admin: nested list "Reportagen". Self-tested via screenshots (390/1440).
- 2026-12-04: Seite /ueber-uns (key about_page, admin tab "Seite Über uns"), menu + home button link there.
- 2026-12-04: One-time admin button "Beispiel-Reportagen übernehmen" (Portfolio tab) → POST /api/admin/import-sample-stories, data backend/sample_stories.json; append-only, skips same titles, returns {added, skipped}. Tested (iteration_5: 100%). Remove button after user confirms live import.
- 2026-12-04: C1 additions – required-field validation (all text/image fields except opts.optional; error toast + red field), per-field/list "Original" reset, "Ganzen Bereich zurücksetzen". Tested (iteration_3: 100%). Published.

## Roadmap (approved order, estimates)
- C2 Bildspeicher IONOS Frankfurt (10–15 credits) – needs bucket, access key/secret via secure secrets card, AVV
- C3 Galerien (upload into galleries, hero/about/logo images) (8–12)
- C4 Entwurf & Freigabe (5–8)
- C5 Vorschau Desktop/Handy (4–6)
- C6 Inline-Editor (15–25)
- C7 Sicherung Export/Import (3–5)

## Open review notes
- Reset-all uses browser confirm dialog (not styled).
- Admin save errors show generic message only.
