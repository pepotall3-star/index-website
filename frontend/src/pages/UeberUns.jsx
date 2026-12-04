import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { MaskLines, Reveal } from "../site/Motion";
import { EASE } from "../site/content";
import { useGo, usePageMeta } from "../site/nav";
import { list, useContent } from "../site/useContent";

const paras = (s) => String(s || "").split(/\n\s*\n/).filter((p) => p.trim());

export default function UeberUns() {
  const go = useGo();
  const t = useContent("about_page");
  usePageMeta(t.meta_title, t.meta_description);
  return (
    <div data-testid="about-page">
      <section className="gal-hero sec-dark" data-testid="about-page-hero">
        <div className="wrap gal-hero-grid">
          <div className="gal-hero-copy">
            <a href="/" className="back-link" data-testid="about-page-back-link" onClick={(e) => { e.preventDefault(); go("/"); }}>
              <ArrowLeft size={16} strokeWidth={1.3} /> Zur Startseite
            </a>
            <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ duration: 1, delay: 0.3 }}>{t.eyebrow}</motion.span>
            <MaskLines as="h1" onLoad className="gal-title" testId="about-page-title" lines={[t.title_1, <em key="e">{t.title_2}</em>]} />
            <motion.p className="gal-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}>{t.intro}</motion.p>
          </div>
          <motion.div className="gal-hero-img" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.15 }}>
            <img src={t.image} alt={t.image_alt} />
          </motion.div>
        </div>
      </section>

      <section className="ab-story sec-ivory" data-testid="about-page-story">
        <div className="wrap ab-cols">
          <Reveal><span className="eyebrow">{t.story_eyebrow}</span></Reveal>
          <div>
            <MaskLines as="h2" className="sec-title" lines={[t.story_title_1, <em key="e">{t.story_title_2}</em>]} />
            <Reveal delay={0.1}>{paras(t.story_text).map((p, i) => <p key={i} className="ab-text">{p}</p>)}</Reveal>
          </div>
        </div>
      </section>

      <section className="sv-proc sec-beige" data-testid="about-page-philosophy">
        <div className="wrap">
          <Reveal><span className="eyebrow">{t.phil_eyebrow}</span></Reveal>
          <MaskLines as="h2" className="sec-title" lines={[t.phil_title_1, <em key="e">{t.phil_title_2}</em>]} />
          <Reveal delay={0.1}>{paras(t.phil_text).map((p, i) => <p key={i} className="ab-text ab-lead">{p}</p>)}</Reveal>
          <ol className="steps">
            {list(t.values).map(({ title, text }, i) => (
              <li key={i} className="step" data-testid={`about-value-${i}`}>
                <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="gal-contact sec-dark" data-testid="about-page-contact">
        <div className="wrap">
          <MaskLines as="h2" className="sec-title" lines={[t.close_title_1, <em key="e">{t.close_title_2}</em>]} />
          <Reveal delay={0.1}>
            <button className="btn btn-light" onClick={() => go("/#kontakt")} data-testid="about-page-contact-button"><span>{t.close_button}</span></button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
