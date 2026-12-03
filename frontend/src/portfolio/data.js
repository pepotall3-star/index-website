const p = (n) => `/photos/${n}.jpg`;
const own = (prefix, nums, label) => nums.map((n, i) => ({ src: p(`${prefix}-${n}`), alt: `${label}, Bild ${i + 1}` }));

export const CATEGORIES = [
  {
    slug: "hochzeiten", roman: "I", name: "Hochzeiten",
    tagline: "Echte Liebe, große Gefühle und unvergessliche Momente.",
    heading: "Wedding Stories",
    intro: "Jeder Hochzeitstag erzählt eine eigene Geschichte. Von den leisen, emotionalen Momenten bis zu den großen Gefühlen – hier findet ihr echte Erinnerungen voller Liebe.",
    cover: p("wedding-1"),
    images: [{ src: p("hero"), alt: "Hochzeitsreportage: Brautpaar im weichen Abendlicht" }, ...own("wedding", [1, 2, 3, 4, 5, 6], "Hochzeitsreportage von poetryofmoments aus Dresden")],
    placeholders: 0,
    title: "Hochzeiten – Wedding Stories | poetryofmoments Dresden",
    description: "Hochzeitsfotografie aus Dresden: echte Emotionen, leise Momente und große Gefühle. Hochzeitsreportagen des Fotografenpaares poetryofmoments.",
  },
  {
    slug: "paare", roman: "II", name: "Paare",
    tagline: "Nähe, Verbundenheit und gemeinsame Geschichten.",
    heading: "Love Stories",
    intro: "Zwei Menschen, eine Verbindung und unzählige kleine Momente, die eure Geschichte erzählen. Natürlich, authentisch und voller Gefühl.",
    cover: p("couple-1"),
    images: own("couple", [1, 2, 3, 4, 5, 6], "Paarshooting von poetryofmoments aus Dresden"),
    placeholders: 0,
    title: "Paare – Love Stories | poetryofmoments Dresden",
    description: "Paarfotografie aus Dresden: natürlich, authentisch und voller Gefühl. Love Stories des Fotografenpaares poetryofmoments.",
  },
  {
    slug: "familien", roman: "III", name: "Familien",
    tagline: "Kleine Augenblicke, große Erinnerungen.",
    heading: "Family Moments",
    intro: "Echte Nähe, gemeinsames Lachen und die kleinen Augenblicke des Familienlebens. Erinnerungen, die mit jedem Jahr wertvoller werden.",
    cover: p("family-1"),
    images: own("family", [1], "Familienshooting von poetryofmoments aus Dresden"),
    placeholders: 5,
    title: "Familien – Family Moments | poetryofmoments Dresden",
    description: "Familienfotografie aus Dresden: echte Nähe, gemeinsames Lachen und ungestellte Momente. Family Moments von poetryofmoments.",
  },
  {
    slug: "schwangerschaft", roman: "IV", name: "Schwangerschaft",
    tagline: "Vorfreude, Liebe und das Wunder des Lebens.",
    heading: "Waiting for You",
    intro: "Eine besondere Zeit voller Vorfreude, Liebe und Magie. Wir halten diese einzigartigen Momente fest, bevor ein ganz neues Kapitel beginnt.",
    cover: p("maternity-1"),
    images: own("maternity", [1], "Schwangerschaftsshooting von poetryofmoments aus Dresden"),
    placeholders: 5,
    title: "Schwangerschaft – Waiting for You | poetryofmoments Dresden",
    description: "Schwangerschaftsfotografie aus Dresden: Vorfreude, Liebe und das Wunder des Lebens, festgehalten vom Fotografenpaar poetryofmoments.",
  },
];

export const findCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const nextCategory = (slug) => CATEGORIES[(CATEGORIES.findIndex((c) => c.slug === slug) + 1) % CATEGORIES.length];
