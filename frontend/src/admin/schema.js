// Admin field definitions per content area. Each entry: [field, label, type, options].
// Types: line, area, img, num, list (options.fields, options.fixed = no add/remove), "#" = section heading.
const L = (f, l) => [f, l, "line"];
const A = (f, l, o) => [f, l, "area", o];
const H = (l) => ["#", l, "#"];
const TITLE = (p, l) => [L(`${p}_1`, `${l} – Zeile 1`), L(`${p}_2`, `${l} – Zeile 2 (kursiv)`)];

const LEGAL_HINT = "Absätze durch eine Leerzeile trennen. Erste Zeile eines Absatzes = Überschrift. Zeilen mit „- “ werden zu Aufzählungspunkten.";

export const SCHEMA = {
  home: [
    H("Titelbereich"), L("slogan", "Slogan unter dem Schriftzug"), L("button", "Button-Text"),
    ["tiles", "Wechselnde Titelbilder (in dieser Reihenfolge)", "list", { fields: [["src", "Bild", "img"], L("alt", "Bildbeschreibung"), ["label", "Bereichsname im Bild (optional)", "line", { optional: true }], ["link", "Ziel beim Antippen (z. B. /portfolio/paare)", "line", { optional: true }], ["focus", "Bildausschnitt (z. B. „center 30%“ = Bild weiter oben zeigen)", "line", { optional: true }]] }],
    H("Prolog"), L("intro_eyebrow", "Kleine Überschrift"), L("intro_verse_1", "Vers – Zeile 1"), L("intro_verse_2", "Vers – Zeile 2"), L("intro_verse_3", "Vers – Zeile 3 (kursiv)"), A("intro_sub", "Text"),
    H("Portfolio-Vorschau"), L("pt_eyebrow", "Kleine Überschrift"), ...TITLE("pt_title", "Überschrift"), L("pt_button", "Button-Text"),
    H("Leistungs-Vorschau"), L("st_eyebrow", "Kleine Überschrift"), ...TITLE("st_title", "Überschrift"), A("st_text", "Text"), L("st_button", "Button-Text"),
    ["st_offers", "Bereiche mit Preis", "list", { fields: [L("name", "Bereich"), L("price", "Preis")] }],
  ],
  about: [
    L("eyebrow", "Kleine Überschrift"), ...TITLE("title", "Überschrift"),
    A("lead", "Erster Absatz"), A("text", "Zweiter Absatz"), A("soon", "Hinweis (leer lassen zum Ausblenden)", { optional: true }),
    ["facts", "Kurzinfos", "list", { fields: [L("label", "Bezeichnung"), L("value", "Wert")] }],
    L("button", "Button-Text"), ["image", "Foto", "img"], L("image_alt", "Bildbeschreibung"),
  ],
  about_page: [
    H("Kopfbereich"), L("eyebrow", "Kleine Überschrift"), ...TITLE("title", "Überschrift"), A("intro", "Einleitung"), ["image", "Foto", "img"], L("image_alt", "Bildbeschreibung"),
    H("Unsere Geschichte"), L("story_eyebrow", "Kleine Überschrift"), ...TITLE("story_title", "Überschrift"), A("story_text", "Text (Absätze durch Leerzeile trennen)", { rows: 8 }),
    H("Philosophie"), L("phil_eyebrow", "Kleine Überschrift"), ...TITLE("phil_title", "Überschrift"), A("phil_text", "Text (Absätze durch Leerzeile trennen)", { rows: 6 }),
    ["values", "Was uns ausmacht", "list", { title: "title", fields: [L("title", "Titel"), A("text", "Text")] }],
    H("Abschluss"), ...TITLE("close_title", "Überschrift"), L("close_button", "Button-Text"),
    H("Google"), L("meta_title", "Seitentitel"), A("meta_description", "Beschreibung"),
  ],
  portfolio: [
    H("Portfolio-Übersicht"), ...TITLE("title", "Überschrift"), A("lead", "Einleitung"),
    L("cta_eyebrow", "Hinweis unten – kleine Überschrift"), A("cta_text", "Hinweis unten – Text"), L("cta_button", "Hinweis unten – Button"),
    H("Unter jeder Galerie"), ...TITLE("gallery_title", "Überschrift"), L("gallery_button", "Button-Text"),
    ["categories", "Kategorien", "list", { fixed: true, title: "name", fields: [
      L("name", "Name"), L("tagline", "Kurzsatz in der Übersicht"), L("heading", "Galerie-Überschrift"), A("intro", "Galerie-Einleitung"),
      ["cover", "Titelbild", "img"],
      ["images", "Galerie-Bilder", "list", { fields: [["src", "Bild", "img"], L("alt", "Bildbeschreibung")] }],
      ["placeholders", "Anzahl Platzhalter-Kacheln", "num"],
      ["stories", "Reportagen (sobald eine angelegt ist, zeigt die Kategorie Reportage-Karten statt der Galerie oben)", "list", { title: "title", fields: [
        L("title", "Titel (ergibt auch die Adresse, z. B. „Hochzeit Anna & Max“)"), A("text", "Kurztext"), ["cover", "Titelbild", "img"],
        ["images", "Bilder der Reportage", "list", { fields: [["src", "Bild", "img"], L("alt", "Bildbeschreibung")] }],
      ] }],
      L("title", "Seitentitel für Google"), A("description", "Beschreibung für Google"),
    ] }],
  ],
  services: [
    H("Kopfbereich"), L("eyebrow", "Kleine Überschrift"), L("title_1", "Überschrift – Zeile 1"), L("title_2", "Überschrift – Zeile 2 (kursiv)"), L("title_3", "Überschrift – Zeile 3"), A("lead", "Einleitung"), A("hint", "Hinweis"),
    H("In jedem Shooting enthalten"), L("incl_eyebrow", "Kleine Überschrift"), ...TITLE("incl_title", "Überschrift"),
    ["included", "Leistungen", "list", { fixed: true, title: "title", fields: [L("title", "Titel"), A("text", "Text")] }],
    L("travel_title", "Titel „Anfahrt“ (Text unter „Preise“)"),
    H("Nr. I – Hochzeit"), L("wed_eyebrow", "Kleine Überschrift"), L("wed_heading", "Überschrift"), L("wed_sub", "Untertitel"), A("wed_text_1", "Text 1"), A("wed_text_2", "Text 2 (optional)", { optional: true }), L("wed_label", "Bezeichnung über dem Preis"), L("wed_button", "Button-Text"),
    H("Nr. II–IV – Paare, Familien, Schwangerschaft"),
    ["offers", "Bereiche", "list", { fixed: true, title: "heading", fields: [L("title", "Bereich"), L("heading", "Überschrift"), L("sub", "Untertitel"), A("text", "Text")] }],
    L("offer_link", "Link-Text zu den Paketen"), A("offers_note", "Hinweis darunter"),
    H("The Experience – Pakete"), L("exp_title", "Überschrift"), L("exp_sub", "Untertitel"), L("pkg_label", "Text hinter der Bildanzahl"), A("pkg_note", "Hinweis unter den Paketen"),
    H("Your Complete Gallery"), L("gal_title_1", "Überschrift – Zeile 1"), L("gal_title_2", "Überschrift – Zeile 2"), L("gal_sub", "Untertitel"), A("gal_text", "Text"), L("extra_label", "Text hinter der Bildanzahl"), A("extra_note", "Hinweis"),
    H("Ablauf"), L("proc_eyebrow", "Kleine Überschrift"), ...TITLE("proc_title", "Überschrift"),
    ["steps", "Schritte", "list", { title: "title", fields: [L("title", "Titel"), A("text", "Text")] }],
    H("Abschluss"), ...TITLE("close_title", "Überschrift"), A("close_text", "Text"), L("close_button", "Button-Text"),
  ],
  prices: [
    ["packages", "The Experience – Pakete", "list", { fields: [L("dur", "Dauer"), L("price", "Preis"), L("images", "Anzahl Bilder")] }],
    ["extras", "Your Complete Gallery – Zusatzoptionen", "list", { fields: [L("count", "Zusätzliche Bilder"), L("price", "Preis")] }],
    H("Hochzeit"), L("wedding_price", "Preis"), A("wedding_note", "Hinweis"),
    H("Anfahrt"), A("travel", "Text bei „Anfahrt“"),
  ],
  contact: [
    H("Kontaktbereich"), L("eyebrow", "Kleine Überschrift"), ...TITLE("title", "Überschrift"), L("verse", "Vers"), A("text", "Text"),
    A("mail_text", "Text neben dem E-Mail-Button"), L("mail_button", "E-Mail-Button"), L("email", "E-Mail-Adresse"), L("instagram", "Instagram"),
    H("Fußzeile"), L("footer_slogan", "Slogan"), L("footer_button", "Button-Text"),
  ],
  legal: [
    A("impressum", "Impressum", { rows: 14, hint: LEGAL_HINT }),
    A("datenschutz", "Datenschutzerklärung", { rows: 22, hint: LEGAL_HINT }),
  ],
};

export const TABS = [
  ["home", "Startseite"], ["about", "Über uns (Startseite)"], ["about_page", "Seite Über uns"], ["portfolio", "Portfolio"], ["services", "Leistungen"],
  ["prices", "Preise"], ["contact", "Kontakt & Fußzeile"], ["legal", "Rechtstexte"],
];
