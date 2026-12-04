import { useCallback, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ImagePlus } from "lucide-react";
import { MaskLines, Reveal } from "../site/Motion";
import { Lightbox } from "../site/Lightbox";
import { EASE } from "../site/content";
import { useGo, usePageMeta } from "../site/nav";
import { list, useContent, useContentReady } from "../site/useContent";

const slugify = (s) => String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "reportage";

// Stories with a URL slug derived from the title (duplicates get -2, -3 …).
const storiesOf = (c) => {
  const seen = {};
  return list(c?.stories).filter((s) => s?.title).map((s) => {
    const base = slugify(s.title);
    seen[base] = (seen[base] || 0) + 1;
    return { ...s, slug: seen[base] > 1 ? `${base}-${seen[base]}` : base };
  });
};

const Hero = ({ eyebrow, heading, intro, cover, back, go }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  return (
    <section ref={ref} className="gal-hero sec-dark" data-testid="gallery-hero">
      <div className="wrap gal-hero-grid">
        <div className="gal-hero-copy">
          <a href={back.to} className="back-link" data-testid="gallery-back-link" onClick={(e) => { e.preventDefault(); go(back.to); }}>
            <ArrowLeft size={16} strokeWidth={1.3} /> {back.label}
          </a>
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ duration: 1, delay: 0.3 }}>
            {eyebrow}
          </motion.span>
          <MaskLines as="h1" onLoad className="gal-title" testId="gallery-title" lines={heading.split(" ").length > 2 ? [heading.split(" ").slice(0, 2).join(" "), heading.split(" ").slice(2).join(" ")] : heading.split(" ")} />
          {intro && <motion.p className="gal-intro" data-testid="gallery-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}>{intro}</motion.p>}
        </div>
        <motion.div className="gal-hero-img" initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}>
          <motion.img src={cover} alt={`${heading}: Titelbild`} style={{ y }} />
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

const StoryCards = ({ c, stories, go }) => (
  <section className="gal-body sec-ivory" data-testid="story-grid">
    <div className="wrap story-grid">
      {stories.map((s, i) => {
        const to = `/portfolio/${c.slug}/${s.slug}`;
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.08}>
            <a href={to} className="story-card" data-testid={`story-card-${s.slug}`} onClick={(e) => { e.preventDefault(); go(to); }}>
              <span className="story-img"><img src={s.cover || list(s.images)[0]?.src} alt={`${s.title}: Titelbild`} loading="lazy" decoding="async" /></span>
              <span className="story-title">{s.title}</span>
              <span className="story-more">Reportage ansehen <ArrowRight size={15} strokeWidth={1.2} /></span>
            </a>
          </Reveal>
        );
      })}
    </div>
  </section>
);

const NextAndContact = ({ n, t, go }) => (
    <>
      <section className="gal-next sec-beige" data-testid="gallery-next">
        <a href={n.to} className="wrap gal-next-in" data-testid="gallery-next-link" onClick={(e) => { e.preventDefault(); go(n.to); }}>
          <span className="gal-next-img"><img src={n.img} alt={`${n.name}: Vorschau`} loading="lazy" /></span>
          <span className="gal-next-copy">
            <span className="eyebrow">{n.label}</span>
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
  const { slug, story } = useParams();
  const t = useContent("portfolio");
  const ready = useContentReady();
  const cats = list(t.categories);
  const idx = cats.findIndex((x) => x.slug === slug);
  const c = cats[idx];
  const stories = storiesOf(c);
  const sIdx = stories.findIndex((s) => s.slug === story);
  const s = stories[sIdx];
  const go = useGo();
  usePageMeta(s ? `${s.title} – ${c.name} – poetryofmoments` : c?.title ?? "Portfolio – poetryofmoments", s?.text || c?.description);
  const [lb, setLb] = useState(null);
  const close = useCallback(() => setLb(null), []);
  const step = useCallback((d) => setLb((st) => st && ({ ...st, index: (st.index + d + st.chapter.images.length) % st.chapter.images.length })), []);
  if (!c) return <Navigate to="/portfolio" replace />;
  if (story && !s) return ready ? <Navigate to={`/portfolio/${c.slug}`} replace /> : <div className="sec-dark" style={{ minHeight: "100svh" }} />;
  const nc = cats[(idx + 1) % cats.length];
  const nextCat = { to: `/portfolio/${nc.slug}`, img: nc.cover, name: nc.name, label: "Nächster Bereich" };
  const eyebrow = `Portfolio · ${c.roman} · ${c.name}`;
  if (s) {
    const ns = stories[(sIdx + 1) % stories.length];
    const next = stories.length > 1
      ? { to: `/portfolio/${c.slug}/${ns.slug}`, img: ns.cover || list(ns.images)[0]?.src, name: ns.title, label: "Nächste Reportage" }
      : nextCat;
    const chapter = { title: s.title, images: list(s.images).map((im) => im.src) };
    return (
      <div key={`${c.slug}/${s.slug}`}>
        <Hero eyebrow={eyebrow} heading={s.title} intro={s.text} cover={s.cover || chapter.images[0]} back={{ to: `/portfolio/${c.slug}`, label: `Zurück zu ${c.name}` }} go={go} />
        <Masonry c={{ images: s.images }} onOpen={(index) => setLb({ chapter, index })} />
        <NextAndContact n={next} t={t} go={go} />
        <Lightbox state={lb} onClose={close} onStep={step} />
      </div>
    );
  }
  const chapter = { title: c.heading, images: list(c.images).map((im) => im.src) };
  return (
    <div key={c.slug}>
      <Hero eyebrow={eyebrow} heading={c.heading} intro={c.intro} cover={c.cover} back={{ to: "/portfolio", label: "Zurück zum Portfolio" }} go={go} />
      {stories.length ? <StoryCards c={c} stories={stories} go={go} /> : <Masonry c={c} onOpen={(index) => setLb({ chapter, index })} />}
      <NextAndContact n={nextCat} t={t} go={go} />
      <Lightbox state={lb} onClose={close} onStep={step} />
    </div>
  );
}
