const p = (name) => `/photos/${name}.jpg`;
const series = (k, n) => Array.from({ length: n }, (_, i) => p(`${k}-${i + 1}`));

export const EASE = [0.16, 1, 0.3, 1];

export const CHAPTERS = [
  {
    id: "weddings", slug: "hochzeiten", roman: "I", title: "Weddings", de: "Hochzeiten",
    verse: "Zwischen dem Ja und dem ersten Tanz liegen tausend leise Momente.",
    text: "Romantische Hochzeiten, echte Emotionen, elegante Details und unvergessliche Augenblicke. Euer Tag, so erinnert, wie er sich angefühlt hat.",
    images: series("wedding", 6),
  },
  {
    id: "couples", slug: "paare", roman: "II", title: "Couples", de: "Paare",
    verse: "Ihr zwei, ein bisschen Licht und alle Zeit der Welt.",
    text: "Liebevolle, natürliche und authentische Paarfotografie. Keine steifen Posen, nur die Leichtigkeit, zusammen zu sein.",
    images: series("couple", 6),
  },
  {
    id: "family", slug: "familien", roman: "III", title: "Family", de: "Familie",
    verse: "Das Chaos von heute ist die schönste Erinnerung von morgen.",
    text: "Ungestellte Familienmomente, Nähe, Lachen und echte Verbundenheit. Eure Familie, genau so, wie sie ist.",
    images: series("family", 5),
  },
  {
    id: "maternity", slug: "schwangerschaft", roman: "IV", title: "Maternity", de: "Schwangerschaft",
    verse: "Zwei Herzen, ein Rhythmus, und die Welt hält kurz den Atem an.",
    text: "Ästhetische Schwangerschaftsfotografie: Weiblichkeit und die besondere Zeit vor der Geburt.",
    images: series("maternity", 5),
  },
];

export const NAV = [
  ["start", "Start"],
  ["werke", "Portfolio"],
  ["angebote", "Leistungen"],
  ["about", "Über uns"],
  ["kontakt", "Kontakt"],
];

export const NAV_LINKS = [
  ["/", "Start", "start"],
  ["/portfolio", "Portfolio", "portfolio"],
  ["/leistungen", "Preise & Leistungen", "leistungen"],
  ["/ueber-uns", "Über uns", "about"],
  ["/#kontakt", "Kontakt", "kontakt"],
];

export const HERO_IMG = p("hero");
export const ABOUT_IMG = p("about");
export const EMAIL = "poetzschfotografie@gmail.com";
export const INSTAGRAM = "@poetryofmoments_";
export const SHOOTING_TYPES = ["Hochzeit", "Paar", "Familie", "Schwangerschaft"];
export const CONTACT_FORM_ENABLED = false;

export const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
};
