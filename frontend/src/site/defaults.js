import { LEGAL } from "./legal";
import { EXTRAS, INCLUDED, PACKAGES } from "../services/data";

const toText = (sections) => sections.map(([h, lines]) => [h, ...lines.map((l) => (Array.isArray(l) ? l.map((x) => `- ${x}`).join("\n") : l))].join("\n")).join("\n\n");

export const HOME_DEFAULTS = { slogan: "Echte Momente. Für immer festgehalten.", button: "Unsere Arbeit entdecken" };

export const PRICES_DEFAULTS = {
  packages: PACKAGES.map(([dur, price, images]) => ({ dur, price, images })),
  extras: EXTRAS.map(([count, price]) => ({ count, price })),
  wedding_price: "ab 1.090 €",
  wedding_note: "Jede Hochzeit ist einzigartig. Deshalb erstellen wir euch gerne ein individuelles Angebot, passend zu euren Wünschen und der gewünschten Begleitungsdauer.",
  travel: INCLUDED[3][2],
};

export const LEGAL_DEFAULTS = { impressum: toText(LEGAL.Impressum), datenschutz: toText(LEGAL.Datenschutz) };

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
