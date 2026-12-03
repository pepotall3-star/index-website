import { motion } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { CHAPTERS, EASE } from "./content";
import { useGo } from "./nav";

const Card = ({ c, i, go }) => (
  <motion.button
    className="pt-card" onClick={() => go(`/portfolio/${c.slug}`)} data-testid={`teaser-${c.id}`}
    initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 1.1, ease: EASE, delay: i * 0.08 }}
  >
    <span className="pt-frame"><img src={c.images[0]} alt={`${c.title} Fotografie`} loading="lazy" /></span>
    <span className="pt-meta"><span>{c.roman}</span>{c.title}</span>
    <span className="pt-de">{c.de}</span>
  </motion.button>
);

export const PortfolioTeaser = () => {
  const go = useGo();
  return (
    <section id="werke" className="pteaser sec-dark" data-testid="portfolio-teaser">
      <div className="wrap">
        <div className="pt-head">
          <div>
            <Reveal><span className="eyebrow">Portfolio</span></Reveal>
            <MaskLines as="h2" className="sec-title" lines={["Vier Kapitel,", <em key="e">unzählige Geschichten.</em>]} />
          </div>
          <Reveal delay={0.1}>
            <button className="btn btn-light" onClick={() => go("/portfolio")} data-testid="teaser-portfolio-button"><span>Zum Portfolio</span></button>
          </Reveal>
        </div>
        <div className="pt-grid">
          {CHAPTERS.map((c, i) => <Card key={c.id} c={c} i={i} go={go} />)}
        </div>
      </div>
    </section>
  );
};

const OFFERS = [
  ["Hochzeiten", "ab 1.090 €"],
  ["Paare", "ab 230 €"],
  ["Familie", "ab 230 €"],
  ["Schwangerschaft", "ab 230 €"],
];

export const ServicesTeaser = () => {
  const go = useGo();
  return (
    <section id="angebote" className="steaser sec-beige" data-testid="services-teaser">
      <div className="wrap st-grid">
        <div>
          <Reveal><span className="eyebrow">Preise &amp; Leistungen</span></Reveal>
          <MaskLines as="h2" className="sec-title" lines={["Ein Blick in", <em key="e">unsere Angebote.</em>]} />
          <Reveal delay={0.1}>
            <p className="muted st-text">Persönliche Vorbereitung, liebevolle Bildbearbeitung und eure private Online-Galerie. Alle Pakete und Preise findet ihr transparent auf einen Blick.</p>
            <button className="btn btn-dark" onClick={() => go("/leistungen")} data-testid="teaser-services-button"><span>Preise &amp; Leistungen</span></button>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <ul className="st-list">
            {OFFERS.map(([n, p], i) => (
              <li key={n}>
                <button onClick={() => go("/leistungen")} data-testid={`teaser-offer-${i}`}>
                  <span className="st-num">Nr. {["I", "II", "III", "IV"][i]}</span>
                  <span className="st-name">{n}</span>
                  <span className="st-price">{p}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};
