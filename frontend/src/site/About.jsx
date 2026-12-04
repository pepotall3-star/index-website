import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { EASE } from "./content";
import { useGo } from "./nav";
import { list, useContent } from "./useContent";

export const About = () => {
  const ref = useRef(null);
  const go = useGo();
  const t = useContent("about");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" className="about sec-ivory" data-testid="about-section">
      <div className="wrap about-grid">
        <motion.div ref={ref} className="about-media" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          <motion.div className="about-frame"
            variants={{ hidden: { clipPath: "inset(0% 100% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.6, ease: EASE } } }}>
            <motion.img src={t.image} alt={t.image_alt} style={{ y }} loading="lazy" />
          </motion.div>
          <span className="about-stamp" aria-hidden="true">Est. Dresden</span>
        </motion.div>
        <div className="about-copy">
          <Reveal><span className="eyebrow">{t.eyebrow}</span></Reveal>
          <MaskLines as="h2" className="about-title" testId="about-title" lines={[t.title_1, <em key="e">{t.title_2}</em>]} />
          <Reveal delay={0.1}>
            <p className="about-lead">{t.lead}</p>
            <p className="about-text">{t.text}</p>
            {t.soon && <p className="about-soon">{t.soon}</p>}
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="about-facts">
              {list(t.facts).map(({ label: k, value: v }, i) => (<div key={i}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            <button className="btn btn-dark" onClick={() => go("/ueber-uns")} data-testid="about-contact-button"><span>{t.button}</span></button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
