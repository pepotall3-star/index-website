import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Chapter } from "../site/Chapter";
import { Lightbox } from "../site/Lightbox";
import { MaskLines, Reveal } from "../site/Motion";
import { CHAPTERS, EASE, goTo } from "../site/content";
import { useGo, usePageMeta } from "../site/nav";

const PageHero = () => (
  <section className="page-hero sec-dark" data-testid="portfolio-hero">
    <div className="wrap">
      <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ duration: 1, delay: 0.3 }}>Portfolio</motion.span>
      <MaskLines as="h1" onLoad className="page-title" testId="portfolio-title" lines={["Eure", <em key="e">Geschichten.</em>]} />
      <motion.p className="page-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}>
        Hochzeiten, Paare, Familien und Schwangerschaft. Jedes Kapitel erzählt von echten Momenten, die wir festhalten durften.
      </motion.p>
      <motion.nav className="cat-nav" aria-label="Kategorien" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
        {CHAPTERS.map((c) => (
          <button key={c.id} onClick={() => goTo(c.id)} data-testid={`portfolio-cat-${c.id}`}><span>{c.roman}</span>{c.de}</button>
        ))}
      </motion.nav>
    </div>
  </section>
);

const ToServices = () => {
  const go = useGo();
  return (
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
  );
};

export default function Portfolio() {
  usePageMeta("Portfolio – poetryofmoments Fotografie Dresden", "Portfolio von poetryofmoments: Hochzeiten, Paare, Familien und Schwangerschaft, fotografiert mit Herz in Dresden und Umgebung.");
  const [lb, setLb] = useState(null);
  const close = useCallback(() => setLb(null), []);
  const step = useCallback((d) => setLb((s) => s && ({ ...s, index: (s.index + d + s.chapter.images.length) % s.chapter.images.length })), []);
  return (
    <>
      <PageHero />
      {CHAPTERS.map((c, i) => (
        <Chapter key={c.id} c={c} index={i} shift={1} onOpen={(index) => setLb({ chapter: c, index })} />
      ))}
      <ToServices />
      <Lightbox state={lb} onClose={close} onStep={step} />
    </>
  );
}
