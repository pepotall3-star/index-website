import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MaskLines, Reveal } from "../site/Motion";
import { EASE } from "../site/content";
import { useGo, usePageMeta } from "../site/nav";
import { CATEGORIES } from "../portfolio/data";

const CategoryCard = ({ c, i, go }) => (
  <motion.a
    href={`/portfolio/${c.slug}`} className="cat-card" data-testid={`portfolio-category-${c.slug}`}
    onClick={(e) => { e.preventDefault(); go(`/portfolio/${c.slug}`); }}
    initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 1.2, ease: EASE, delay: (i % 2) * 0.12 }}
  >
    <span className="cat-frame">
      <img src={c.cover} alt={`${c.name}: Vorschau Portfolio poetryofmoments`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
      <span className="cat-shade" />
      <span className="cat-arrow"><ArrowUpRight size={22} strokeWidth={1.2} /></span>
    </span>
    <span className="cat-info">
      <span className="cat-roman">{c.roman}</span>
      <span className="cat-name">{c.name}</span>
      <span className="cat-tag">{c.tagline}</span>
    </span>
  </motion.a>
);

export default function Portfolio() {
  usePageMeta("Portfolio – poetryofmoments Fotografie Dresden", "Portfolio von poetryofmoments: Hochzeiten, Paare, Familien und Schwangerschaft, fotografiert vom Fotografenpaar aus Dresden.");
  const go = useGo();
  return (
    <>
      <section className="page-hero sec-dark" data-testid="portfolio-hero">
        <div className="wrap">
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ duration: 1, delay: 0.3 }}>Portfolio</motion.span>
          <MaskLines as="h1" onLoad className="page-title" testId="portfolio-title" lines={["Eure", <em key="e">Geschichten.</em>]} />
          <motion.p className="page-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}>
            Vier Bereiche, unzählige echte Momente. Wählt einen Bereich und taucht ein in unsere Galerien.
          </motion.p>
        </div>
      </section>
      <section className="cat-section sec-dark" data-testid="portfolio-categories">
        <div className="wrap cat-grid">
          {CATEGORIES.map((c, i) => <CategoryCard key={c.slug} c={c} i={i} go={go} />)}
        </div>
      </section>
      <section className="to-services sec-ivory" data-testid="portfolio-services-cta">
        <div className="wrap">
          <Reveal><span className="eyebrow">Individuell geplant, mit Herz begleitet</span></Reveal>
          <MaskLines as="h2" className="sec-title" lines={["Preise &", <em key="e">Leistungen.</em>]} />
          <Reveal delay={0.1}>
            <p className="muted">Persönliche Vorbereitung · Professionelle Bildbearbeitung · Private Online-Galerie · 15 km Anfahrt inklusive</p>
            <button className="btn btn-dark" onClick={() => go("/leistungen")} data-testid="portfolio-to-services-button"><span>Pakete &amp; Preise ansehen</span></button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
