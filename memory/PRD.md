# PRD – poetryofmoments

## Original problem statement
"Erstelle mir eine Website auf Grundlage dieses Index" (uploaded index.html of the photography brand poetryofmoments with 15 embedded photos).

User choices: keep content/brand of the original but with elevated design; contact requests stored in DB + emailed; missing photos filled with stock; About text: "Wir sind ein Ehepaar aus Dresden, teilen die Leidenschaft für die Fotografie … Weitere Einblicke in uns und unsere Arbeit folgen bald."

## Architecture
- React (CRA) + framer-motion + lenis; components in /app/frontend/src/site/*
- Photos in /app/frontend/public/photos (15 user photos extracted from index.html + 9 Unsplash stock: family-2..5, maternity-2..5, about)
- FastAPI: POST /api/contact → MongoDB `contact_requests` + Emergent managed email (emailer.py, email_guard.py) to hello@poetryofmoments.com; in-memory rate limit 5/10min per IP

## User personas
Couples planning weddings, families, expecting mothers in/around Dresden.

## Core requirements
Kinetic hero (arch photo, masked line reveal, 3D tilt, parallax), editorial marquee, 4 chapters (Weddings, Couples, Family, Maternity) with sliders + lightbox, About (couple from Dresden), contact form, legal overlays, SVG logo/favicon, German language.

## Implemented (2026-12-03)
- Full single-page site, menu overlay, side index, lightbox, contact form w/ DB + email
- Verified: desktop 1440 + mobile 390 screenshots, form submit, lightbox, menu

## Known issues
- 2026-12-03: Inquiry emails now go to poetzschfotografie@gmail.com (send verified, 202). Displayed address on the site (contact, menu, footer) also changed to poetzschfotografie@gmail.com.
- Impressum filled with owner's text (Peter Pötzsch, Dresden); Datenschutz filled verbatim from owner (2026-12-03), section 1 filled with Peter Pötzsch, Reißigerstr. 14, 01307 Dresden.
- 2026-12-04: Etappe A1 (admin, budget ≤50 credits): backup in /app/backups (code tgz + preview DB json). Clerk login (email+password) at /admin, server-side allow-list ADMIN_EMAILS. Collections site_content {key: home|prices|legal, data} + content_history (previous versions). Public GET /api/content/{key}; PUT /api/admin/content/{key} (admin). Frontend useContent() merges DB over built-in defaults (src/site/defaults.js); first admin login auto-migrates defaults. Editable: home slogan/button, packages, extras, wedding price/note, travel text, Impressum, Datenschutz (text format: blank-line blocks, first line heading, "- " bullets).
- Backlog A2: Startseite texts, Über uns, Portfolio headings/intros, Leistungen descriptive texts. Etappe B: photo management with IONOS S3 Frankfurt (user to create account/AVV/bucket, no versioning/Object Lock).
- 2026-12-04: Home hero replaced by HeroArch (src/site/HeroArch.jsx): static arch collage of 5 own photos (wedding center, couple/family left, maternity/wedding right), wordmark POETRY of MOMENTS below, slogan "Echte Momente. Für immer festgehalten.", button "Unsere Arbeit entdecken" → /portfolio. No slideshow. Mobile overflow fix (footer-legal wrap, .site overflow-x clip).
- 2026-12-03: Portfolio restructured: /portfolio = 4 large category cards; /portfolio/:slug (hochzeiten, paare, familien, schwangerschaft) = hero + masonry gallery (own photos only, data in src/portfolio/data.js) + lightbox + next-category + contact CTA. Familien/Schwangerschaft have 1 own photo + 5 placeholder tiles each. Home teaser/intro links now point to /portfolio/<slug>.
- 2026-12-03: Multi-page with react-router: / (Hero, Marquee, Intro, PortfolioTeaser, ServicesTeaser, About, Contact), /portfolio (page hero + 4 chapters with sliders/lightbox + CTA), /leistungen (owner brief: hero triptych, Inklusive, 3 offers, THE EXPERIENCE 6 packages, YOUR COMPLETE GALLERY extras, YOUR WEDDING STORY ab 1.090 €, Ablauf, Closing). Data in src/services/data.js. Buttons go to /#kontakt (mailto, form disabled).
- 2026-12-03: Contact form disabled (CONTACT_FORM_ENABLED=False in server.py + content.js; API returns 503; mailto CTA shown instead). TTL index deletes contact_requests 90 days after created_at (now stored as datetime). Re-enable both flags once Emergent AVV is clarified.
- 2026-12-03: PostHog analytics removed from index.html; fonts self-hosted via @fontsource (no Google Fonts requests). Remaining external requests come from the hosting platform: assets.emergent.sh script, Cloudflare (static.cloudflareinsights.com, __cf_bm/cf_clearance cookies).

## Backlog
- P0: real owner email address; legal texts
- P1: admin view for inquiries; replace stock photos with own photos
- P2: Instagram feed, testimonials, packages/prices
