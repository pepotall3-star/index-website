import { useCallback, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ImagePlus } from "lucide-react";
import { MaskLines, Reveal } from "../site/Motion";
import { Lightbox } from "../site/Lightbox";
import { EASE } from "../site/content";
import { useGo, usePageMeta } from "../site/nav";
import { list, useContent } from "../site/useContent";

const Hero = ({ c, go }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  return (
    <section ref={ref} className="gal-hero sec-dark" data-testid="gallery-hero">
      <div className="wrap gal-hero-grid">
        <div className="gal-hero-copy">
          <a href="/portfolio" className="back-link" data-testid="gallery-back-link" onClick={(e) => { e.preventDefault(); go("/portfolio"); }}>
            <ArrowLeft size={16} strokeWidth={1.3} /> Zurück zum Portfolio
          </a>
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ duration: 1, delay: 0.3 }}>
            Portfolio · {c.roman} · {c.name}
          </motion.span>
          <MaskLines as="h1" onLoad className="gal-title" testId="gallery-title" lines={c.heading.split(" ").length > 2 ? [c.heading.split(" ").slice(0, 2).join(" "), c.heading.split(" ").slice(2).join(" ")] : c.heading.split(" ")} />
          <motion.p className="gal-intro" data-testid="gallery-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}>{c.intro}</motion.p>
        </div>
        <motion.div className="gal-hero-img" initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}>
          <motion.img src={c.cover} alt={`${c.name}: Titelbild`} style={{ y }} />
        </motion.div>
      </div>
    </section>
  );
};

const Placeholder = ({ i }) => (
  <div className={`gal-item gal-ph ph${i % 3}`} data-testid={`gallery-placeholder-${i}`}>
    <ImagePlus size={22} strokeWidth={1.1} />
    <span>Platzhalter für euer Foto</span>
  </div>
);

const Masonry = ({ c, onOpen }) => (
  <section className="gal-body sec-ivory" data-testid="gallery-grid">
    <div className="wrap gal-masonry">
      {list(c.images).map((img, i) => (
        <motion.button key={`${img.src}-${i}`} className="gal-item" onClick={() => onOpen(i)} data-testid={`gallery-image-${i}`} aria-label={`${img.alt} vergrößern`}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.1, ease: EASE, delay: (i % 3) * 0.08 }}>
          <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
        </motion.button>
      ))}
      {Array.from({ length: Number(c.placeholders) || 0 }, (_, i) => <Placeholder key={i} i={i} />)}
    </div>
  </section>
);

const NextAndContact = ({ n, t, go }) => (
    <>
      <section className="gal-next sec-beige" data-testid="gallery-next">
        <a href={`/portfolio/${n.slug}`} className="wrap gal-next-in" data-testid="gallery-next-link" onClick={(e) => { e.preventDefault(); go(`/portfolio/${n.slug}`); }}>
          <span className="gal-next-img"><img src={n.cover} alt={`${n.name}: Vorschau`} loading="lazy" /></span>
          <span className="gal-next-copy">
            <span className="eyebrow">Nächster Bereich</span>
            <span className="gal-next-name">{n.name}</span>
            <span className="gal-next-cta">Galerie ansehen <ArrowRight size={18} strokeWidth={1.2} /></span>
          </span>
        </a>
      </section>
      <section className="gal-contact sec-dark" data-testid="gallery-contact">
        <div className="wrap">
          <MaskLines as="h2" className="sec-title" lines={[t.gallery_title_1, <em key="e">{t.gallery_title_2}</em>]} />
          <Reveal delay={0.1}>
            <button className="btn btn-light" onClick={() => go("/#kontakt")} data-testid="gallery-inquiry-button"><span>{t.gallery_button}</span></button>
          </Reveal>
        </div>
      </section>
    </>
);

export default function PortfolioCategory() {
  const { slug } = useParams();
  const t = useContent("portfolio");
  const cats = list(t.categories);
  const idx = cats.findIndex((x) => x.slug === slug);
  const c = cats[idx];
  const go = useGo();
  usePageMeta(c?.title ?? "Portfolio – poetryofmoments", c?.description);
  const [lb, setLb] = useState(null);
  const close = useCallback(() => setLb(null), []);
  const step = useCallback((d) => setLb((s) => s && ({ ...s, index: (s.index + d + s.chapter.images.length) % s.chapter.images.length })), []);
  if (!c) return <Navigate to="/portfolio" replace />;
  const chapter = { title: c.heading, images: list(c.images).map((im) => im.src) };
  return (
    <div key={c.slug}>
      <Hero c={c} go={go} />
      <Masonry c={c} onOpen={(index) => setLb({ chapter, index })} />
      <NextAndContact n={cats[(idx + 1) % cats.length]} t={t} go={go} />
      <Lightbox state={lb} onClose={close} onStep={step} />
    </div>
  );
}
