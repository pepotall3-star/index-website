import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { ABOUT_IMG, EASE } from "./content";
import { useGo } from "./nav";

const FACTS = [["Zuhause", "Dresden"], ["Wir", "Ein Ehepaar"], ["Familie", "Eltern von zwei Kindern"]];

export const About = () => {
  const ref = useRef(null);
  const go = useGo();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" className="about sec-ivory" data-testid="about-section">
      <div className="wrap about-grid">
        <motion.div ref={ref} className="about-media" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          <motion.div className="about-frame"
            variants={{ hidden: { clipPath: "inset(0% 100% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.6, ease: EASE } } }}>
            <motion.img src={ABOUT_IMG} alt="Das Fotografenpaar von poetryofmoments mit Kamera" style={{ y }} loading="lazy" />
          </motion.div>
          <span className="about-stamp" aria-hidden="true">Est. Dresden</span>
        </motion.div>
        <div className="about-copy">
          <Reveal><span className="eyebrow">Über uns</span></Reveal>
          <MaskLines as="h2" className="about-title" testId="about-title" lines={["Zwei Blicke,", <em key="e">eine Leidenschaft.</em>]} />
          <Reveal delay={0.1}>
            <p className="about-lead">Wir sind ein Ehepaar aus Dresden, teilen die Leidenschaft für die Fotografie und halten gemeinsam die schönsten Momente im Leben fest. Als Eltern von zwei Kindern wissen wir, wie wertvoll echte Emotionen und unvergessliche Augenblicke sind.</p>
            <p className="about-text">Mit viel Herz, Liebe zum Detail und einem Blick für das Besondere begleiten wir Hochzeiten und erzählen eure ganz persönliche Geschichte in authentischen Bildern.</p>
            <p className="about-soon">Weitere Einblicke in uns und unsere Arbeit folgen bald.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="about-facts">
              {FACTS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            <button className="btn btn-dark" onClick={() => go("/#kontakt")} data-testid="about-contact-button"><span>Lasst uns sprechen</span></button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
