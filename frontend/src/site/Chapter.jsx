import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { Slider } from "./Slider";
import { EASE } from "./content";
import { useGo } from "./nav";

const Cover = ({ c, onOpen }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <motion.div ref={ref} className="ch-media" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
      <motion.button
        className="ch-frame" onClick={() => onOpen(0)} data-testid={`${c.id}-cover-image`} aria-label={`${c.title} Titelbild öffnen`}
        variants={{ hidden: { clipPath: "inset(12% 12% 12% 12%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.6, ease: EASE } } }}
      >
        <motion.img src={c.images[0]} alt={`${c.title} Fotografie`} style={{ y }} loading="lazy" />
      </motion.button>
      <span className="ch-caption">Kapitel {c.roman} · {c.de}</span>
    </motion.div>
  );
};

export const Chapter = ({ c, index, onOpen, shift = 0 }) => {
  const dark = (index + shift) % 2 === 0;
  const go = useGo();
  return (
    <section id={c.id} className={`chapter ${dark ? "sec-dark" : "sec-beige"} ${(index + shift) % 2 ? "flip" : ""}`} data-testid={`chapter-${c.id}`}>
      <span className="ch-numeral" aria-hidden="true">{c.roman}</span>
      <div className="wrap ch-grid">
        <div className="ch-copy">
          <Reveal><span className="eyebrow">Kapitel {c.roman} <i className="eyebrow-rule" /> 0{index + 1} / 04</span></Reveal>
          <MaskLines as="h2" className="ch-title" lines={[c.title]} testId={`${c.id}-title`} />
          <Reveal delay={0.1}><p className="ch-verse">{c.verse}</p></Reveal>
          <Reveal delay={0.2}>
            <p className="ch-text">{c.text}</p>
            <button className={`btn ${dark ? "btn-light" : "btn-dark"}`} onClick={() => go("/#kontakt")} data-testid={`${c.id}-inquiry-button`}>
              <span>{c.de} anfragen</span>
            </button>
          </Reveal>
        </div>
        <Cover c={c} onOpen={onOpen} />
      </div>
      <Slider c={c} onOpen={onOpen} />
    </section>
  );
};
