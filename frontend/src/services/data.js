const p = (n) => `/photos/${n}.jpg`;

export const HERO_IMGS = [p("couple-2"), p("wedding-1"), p("family-1")];

export const INCLUDED = [
  ["MessagesSquare", "Pers\u00f6nliche Vorbereitung", "Wir besprechen eure W\u00fcnsche und Vorstellungen vorab und planen gemeinsam euer individuelles Shooting."],
  ["Sparkles", "Professionelle Bildbearbeitung", "Alle ausgew\u00e4hlten Bilder werden von uns sorgf\u00e4ltig und mit viel Liebe zum Detail bearbeitet."],
  ["Images", "Private Online-Galerie", "Ihr erhaltet eine pers\u00f6nliche Online-Galerie, in der ihr eure Bilder ansehen und in hoher Aufl\u00f6sung herunterladen k\u00f6nnt."],
  ["Car", "Anfahrt", "Die ersten 15 gefahrenen Kilometer ab Dresden (Hin- und R\u00fcckfahrt zusammengerechnet) sind inklusive. Jeder weitere gefahrene Kilometer wird mit 0,50 \u20ac berechnet."],
];

export const OFFERS = [
  {
    id: "paare", title: "Paar\u00ADfotografie", heading: "Love Stories", sub: "Eure Liebe. Eure Geschichte.", img: p("couple-3"), img2: p("couple-5"),
    text: "Die kleinen Blicke, das gemeinsame Lachen und die N\u00e4he zwischen euch \u2013 oft sind es gerade die unscheinbaren Augenblicke, die am meisten bedeuten. Wir m\u00f6chten eure Verbindung so festhalten, wie sie wirklich ist: authentisch, ungezwungen und voller Gef\u00fchl.",
  },
  {
    id: "familien", title: "Familien\u00ADfotografie", heading: "Family Moments", sub: "Die kleinen Momente werden zu den gr\u00f6\u00dften Erinnerungen.", img: p("family-1"),
    text: "Kinder wachsen viel zu schnell und jeder gemeinsame Augenblick ist einzigartig. Wir halten eure Familienzeit so fest, wie sie ist: voller Lachen, N\u00e4he, kleiner Abenteuer und echter Emotionen. Ohne k\u00fcnstliches Posieren, sondern mit ganz viel Nat\u00fcrlichkeit.",
  },
  {
    id: "schwangerschaft", title: "Schwangerschafts\u00ADfotografie", heading: "Waiting for You", sub: "Ein kleines Wunder w\u00e4chst.", img: p("maternity-1"),
    text: "Eine ganz besondere Zeit voller Vorfreude, Liebe und Ver\u00e4nderungen. Wir halten diese einzigartigen Monate f\u00fcr euch fest und schaffen Erinnerungen an eine Zeit, die viel zu schnell vergeht.",
  },
];

export const PACKAGES = [
  ["30 Minuten", "230 \u20ac", 5],
  ["1 Stunde", "300 \u20ac", 10],
  ["1,5 Stunden", "390 \u20ac", 20],
  ["2 Stunden", "480 \u20ac", 30],
  ["2,5 Stunden", "590 \u20ac", 40],
  ["3 Stunden", "710 \u20ac", 50],
];

export const EXTRAS = [
  [75, "190 \u20ac"],
  [150, "350 \u20ac"],
];

export const GALLERY_BG = p("couple-6");
export const WEDDING_IMGS = [p("wedding-2"), p("wedding-3"), p("wedding-4"), p("wedding-5")];
export const CLOSING_IMGS = [p("couple-4"), p("hero"), p("wedding-6")];

export const STEPS = [
  ["01", "Kennenlernen", "Ihr erz\u00e4hlt uns von euren W\u00fcnschen, Vorstellungen und Ideen."],
  ["02", "Planung", "Gemeinsam stimmen wir Location, Zeitpunkt und den Ablauf ab."],
  ["03", "Euer Shooting", "Wir schaffen eine entspannte Atmosph\u00e4re, in der ihr euch wohlf\u00fchlen und ganz ihr selbst sein k\u00f6nnt."],
  ["04", "Eure Erinnerungen", "Nach der professionellen Bildbearbeitung erhaltet ihr eure pers\u00f6nliche Online-Galerie zum Ansehen und Herunterladen."],
];
