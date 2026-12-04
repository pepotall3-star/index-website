import { motion } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { CHAPTERS, EASE } from "./content";
import { useGo } from "./nav";
import { list, useContent } from "./useContent";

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
  const t = useContent("home");
  return (
    <section id="werke" className="pteaser sec-dark" data-testid="portfolio-teaser">
      <div className="wrap">
        <div className="pt-head">
          <div>
            <Reveal><span className="eyebrow">{t.pt_eyebrow}</span></Reveal>
            <MaskLines as="h2" className="sec-title" lines={[t.pt_title_1, <em key="e">{t.pt_title_2}</em>]} />
          </div>
          <Reveal delay={0.1}>
            <button className="btn btn-light" onClick={() => go("/portfolio")} data-testid="teaser-portfolio-button"><span>{t.pt_button}</span></button>
          </Reveal>
        </div>
        <div className="pt-grid">
          {CHAPTERS.map((c, i) => <Card key={c.id} c={c} i={i} go={go} />)}
        </div>
      </div>
    </section>
  );
};

export const ServicesTeaser = () => {
  const go = useGo();
  const t = useContent("home");
  return (
    <section id="angebote" className="steaser sec-beige" data-testid="services-teaser">
      <div className="wrap st-grid">
        <div>
          <Reveal><span className="eyebrow">{t.st_eyebrow}</span></Reveal>
          <MaskLines as="h2" className="sec-title" lines={[t.st_title_1, <em key="e">{t.st_title_2}</em>]} />
          <Reveal delay={0.1}>
            <p className="muted st-text">{t.st_text}</p>
            <button className="btn btn-dark" onClick={() => go("/leistungen")} data-testid="teaser-services-button"><span>{t.st_button}</span></button>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <ul className="st-list">
            {list(t.st_offers).map(({ name: n, price: p }, i) => (
              <li key={i}>
                <button onClick={() => go("/leistungen")} data-testid={`teaser-offer-${i}`}>
                  <span className="st-num">Nr. {["I", "II", "III", "IV", "V", "VI"][i]}</span>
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
