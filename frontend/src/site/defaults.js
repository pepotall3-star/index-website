import { LEGAL } from "./legal";
import { ABOUT_IMG, EMAIL, INSTAGRAM } from "./content";
import { EXTRAS, INCLUDED, OFFERS, PACKAGES, STEPS } from "../services/data";
import { CATEGORIES } from "../portfolio/data";

const toText = (sections) => sections.map(([h, lines]) => [h, ...lines.map((l) => (Array.isArray(l) ? l.map((x) => `- ${x}`).join("\n") : l))].join("\n")).join("\n\n");

export const HOME_DEFAULTS = {
  slogan: "Echte Momente. Für immer festgehalten.",
  button: "Unsere Arbeit entdecken",
  tiles: [
    { src: "/photos/hero.jpg", alt: "Hochzeit: Brautpaar im weichen Abendlicht", label: "I · Hochzeiten", link: "/portfolio/hochzeiten", focus: "center 42%" },
    { src: "/photos/couple-1.jpg", alt: "Paarshooting: Paar in inniger Umarmung", label: "II · Paare", link: "/portfolio/paare", focus: "center 30%" },
    { src: "/photos/family-1.jpg", alt: "Familienshooting: Mama mit ihrer kleinen Tochter", label: "III · Familien", link: "/portfolio/familien", focus: "center 35%" },
    { src: "/photos/maternity-1.jpg", alt: "Schwangerschaftsshooting im Abendlicht", label: "IV · Schwangerschaft", link: "/portfolio/schwangerschaft", focus: "center 40%" },
  ],
  intro_eyebrow: "Prolog",
  intro_verse_1: "Zwischen zwei Atemzügen",
  intro_verse_2: "liegt oft das Schönste.",
  intro_verse_3: "Wir sind da, um es zu finden.",
  intro_sub: "Fotografie für Liebe, Familie und Erinnerungen, die ihr euer Leben lang wieder anschauen werdet.",
  pt_eyebrow: "Portfolio",
  pt_title_1: "Vier Kapitel,",
  pt_title_2: "unzählige Geschichten.",
  pt_button: "Zum Portfolio",
  st_eyebrow: "Preise & Leistungen",
  st_title_1: "Ein Blick in",
  st_title_2: "unsere Angebote.",
  st_text: "Persönliche Vorbereitung, liebevolle Bildbearbeitung und eure private Online-Galerie. Alle Pakete und Preise findet ihr transparent auf einen Blick.",
  st_button: "Preise & Leistungen",
  st_offers: [
    { name: "Hochzeiten", price: "ab 1.090 €" },
    { name: "Paare", price: "ab 230 €" },
    { name: "Familie", price: "ab 230 €" },
    { name: "Schwangerschaft", price: "ab 230 €" },
  ],
};

export const ABOUT_DEFAULTS = {
  eyebrow: "Über uns",
  title_1: "Zwei Blicke,",
  title_2: "eine Leidenschaft.",
  lead: "Wir sind ein Ehepaar aus Dresden, teilen die Leidenschaft für die Fotografie und halten gemeinsam die schönsten Momente im Leben fest. Als Eltern von zwei Kindern wissen wir, wie wertvoll echte Emotionen und unvergessliche Augenblicke sind.",
  text: "Mit viel Herz, Liebe zum Detail und einem Blick für das Besondere begleiten wir Hochzeiten und erzählen eure ganz persönliche Geschichte in authentischen Bildern.",
  soon: "Weitere Einblicke in uns und unsere Arbeit folgen bald.",
  facts: [{ label: "Zuhause", value: "Dresden" }, { label: "Wir", value: "Ein Ehepaar" }, { label: "Familie", value: "Eltern von zwei Kindern" }],
  button: "Mehr über uns",
  image: ABOUT_IMG,
  image_alt: "Das Fotografenpaar von poetryofmoments mit Kamera",
};

export const ABOUT_PAGE_DEFAULTS = {
  meta_title: "Über uns – poetryofmoments Fotografie Dresden",
  meta_description: "Wir sind ein Ehepaar aus Dresden und halten gemeinsam die schönsten Momente im Leben fest. Lernt uns und unsere Philosophie kennen.",
  eyebrow: "Über uns",
  title_1: "Zwei Blicke,",
  title_2: "eine Leidenschaft.",
  intro: "Wir sind ein Ehepaar aus Dresden, teilen die Leidenschaft für die Fotografie und halten gemeinsam die schönsten Momente im Leben fest.",
  image: ABOUT_IMG,
  image_alt: "Das Fotografenpaar von poetryofmoments mit Kamera",
  story_eyebrow: "Unsere Geschichte",
  story_title_1: "Wer wir",
  story_title_2: "sind.",
  story_text: "Als Eltern von zwei Kindern wissen wir, wie wertvoll echte Emotionen und unvergessliche Augenblicke sind.\n\nMit viel Herz, Liebe zum Detail und einem Blick für das Besondere begleiten wir Hochzeiten und erzählen eure ganz persönliche Geschichte in authentischen Bildern.\n\n[Platzhalter: Hier könnt ihr mehr über euch erzählen – wie ihr zur Fotografie gekommen seid, was euch verbindet und was euch antreibt.]",
  phil_eyebrow: "Unsere Philosophie",
  phil_title_1: "Was uns",
  phil_title_2: "wichtig ist.",
  phil_text: "[Platzhalter: Beschreibt hier eure Philosophie – wie ihr fotografiert und was eure Bilder ausmacht.]",
  values: [
    { title: "[Platzhalter: Wert 1]", text: "[Platzhalter: kurze Beschreibung]" },
    { title: "[Platzhalter: Wert 2]", text: "[Platzhalter: kurze Beschreibung]" },
    { title: "[Platzhalter: Wert 3]", text: "[Platzhalter: kurze Beschreibung]" },
  ],
  close_title_1: "Lasst uns",
  close_title_2: "kennenlernen.",
  close_button: "Kontakt aufnehmen",
};

export const CONTACT_DEFAULTS = {
  eyebrow: "Kontakt",
  title_1: "Erzählt uns",
  title_2: "eure Geschichte.",
  verse: "Jede Geschichte beginnt mit einem ersten Satz.",
  text: "Erzählt uns ein wenig von eurem Tag, eurer Familie oder euren Plänen. Wir antworten persönlich, in der Regel innerhalb von zwei Tagen.",
  mail_text: "Schreibt uns einfach eine E-Mail mit ein paar Zeilen zu euch: Art des Shootings, Wunschdatum und eure Geschichte.",
  mail_button: "E-Mail schreiben",
  email: EMAIL,
  instagram: INSTAGRAM,
  footer_slogan: "The beauty of your story.",
  footer_button: "Termin anfragen",
};

export const PORTFOLIO_DEFAULTS = {
  title_1: "Eure",
  title_2: "Geschichten.",
  lead: "Vier Bereiche, unzählige echte Momente. Wählt einen Bereich und taucht ein in unsere Galerien.",
  cta_eyebrow: "Individuell geplant, mit Herz begleitet",
  cta_text: "Persönliche Vorbereitung · Professionelle Bildbearbeitung · Private Online-Galerie · 15 km Anfahrt inklusive",
  cta_button: "Pakete & Preise ansehen",
  gallery_title_1: "Eure Geschichte",
  gallery_title_2: "wartet darauf, erzählt zu werden.",
  gallery_button: "Euer Shooting anfragen",
  categories: CATEGORIES,
};

export const SERVICES_DEFAULTS = {
  eyebrow: "Preise & Leistungen",
  title_1: "Eure Geschichten.",
  title_2: "Eure Momente.",
  title_3: "Eure Erinnerungen.",
  lead: "Manche Momente sind viel zu wertvoll, um sie nur in Erinnerung zu behalten. Wir halten für euch echte Emotionen, kleine Gesten und die besonderen Augenblicke fest, die eure Geschichte einzigartig machen.",
  hint: "Ob Hochzeit, Paarshooting, Familienzeit oder Schwangerschaft – wir finden gemeinsam das passende Shooting für euch.",
  incl_eyebrow: "In jedem Shooting enthalten",
  incl_title_1: "Damit ihr euch um",
  incl_title_2: "nichts sorgen müsst.",
  included: INCLUDED.slice(0, 3).map(([, title, text]) => ({ title, text })),
  travel_title: INCLUDED[3][1],
  wed_eyebrow: "Nr. I · Hochzeitsfotografie",
  wed_heading: "Your Wedding Story",
  wed_sub: "Einer der schönsten Tage eures Lebens. Für immer in Bildern.",
  wed_text_1: "Euer Hochzeitstag ist voller einzigartiger Augenblicke. Das nervöse Lächeln vor dem Ja-Wort, die Freudentränen, die Umarmungen und das gemeinsame Lachen. Wir möchten nicht nur zeigen, wie euer Tag aussah, sondern auch, wie er sich angefühlt hat.",
  wed_text_2: "Als Fotografenpaar begleiten wir Hochzeiten mit viel Herz, einem Blick für echte Emotionen und Liebe zum Detail.",
  wed_label: "Hochzeitsbegleitungen",
  wed_button: "Hochzeit anfragen",
  offers: OFFERS.map(({ id, title, heading, sub, text }) => ({ id, title, heading, sub, text })),
  offer_link: "Zu den Paketen ab 230 €",
  offers_note: "Für Paar-, Familien- und Schwangerschaftsshootings gilt dieselbe Preisstruktur.",
  exp_title: "The Experience",
  exp_sub: "Findet das Shooting, das zu euch und euren Momenten passt.",
  pkg_label: "professionell bearbeitete Bilder",
  pkg_note: "Gilt für Paar-, Familien- und Schwangerschaftsshootings. Inklusive persönlicher Vorbereitung, Bildbearbeitung, privater Online-Galerie und 15 km Anfahrt.",
  gal_title_1: "Your Complete",
  gal_title_2: "Gallery",
  gal_sub: "Weil manche Erinnerungen einfach alle bleiben sollen.",
  gal_text: "Ihr möchtet noch mehr eurer besonderen Momente behalten? Dann könnt ihr eure persönliche Galerie ganz einfach erweitern.",
  extra_label: "zusätzliche professionell bearbeitete Bilder",
  extra_note: "Zusätzlich zu den Bildern, die in eurem gebuchten Shootingpaket enthalten sind.",
  proc_eyebrow: "Ablauf",
  proc_title_1: "So läuft",
  proc_title_2: "euer Shooting ab.",
  steps: STEPS.map(([, title, text]) => ({ title, text })),
  close_title_1: "Lasst uns eure",
  close_title_2: "Geschichte erzählen.",
  close_text: "Ihr habt eine Idee, einen besonderen Anlass oder möchtet einfach Erinnerungen schaffen, die bleiben? Wir freuen uns darauf, euch kennenzulernen.",
  close_button: "Jetzt unverbindlich anfragen",
};

export const PRICES_DEFAULTS = {
  packages: PACKAGES.map(([dur, price, images]) => ({ dur, price, images })),
  extras: EXTRAS.map(([count, price]) => ({ count, price })),
  wedding_price: "ab 1.090 €",
  wedding_note: "Jede Hochzeit ist einzigartig. Deshalb erstellen wir euch gerne ein individuelles Angebot, passend zu euren Wünschen und der gewünschten Begleitungsdauer.",
  travel: INCLUDED[3][2],
};

export const LEGAL_DEFAULTS = { impressum: toText(LEGAL.Impressum), datenschutz: toText(LEGAL.Datenschutz) };

export const ALL_DEFAULTS = {
  home: HOME_DEFAULTS, about: ABOUT_DEFAULTS, about_page: ABOUT_PAGE_DEFAULTS, portfolio: PORTFOLIO_DEFAULTS, services: SERVICES_DEFAULTS,
  prices: PRICES_DEFAULTS, contact: CONTACT_DEFAULTS, legal: LEGAL_DEFAULTS,
};

// Text format: blocks separated by blank lines, first line = heading, "- " lines = list.
export const parseLegal = (text) => String(text || "").split(/\n\s*\n/).map((b) => b.split("\n")).filter((l) => l[0]?.trim()).map(([h, ...rest]) => {
  const lines = [];
  rest.forEach((l) => {
    if (l.startsWith("- ")) {
      const last = lines[lines.length - 1];
      if (Array.isArray(last)) last.push(l.slice(2)); else lines.push([l.slice(2)]);
    } else if (l.trim()) lines.push(l);
  });
  return [h, lines];
});
