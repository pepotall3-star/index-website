import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { MaskLines } from "./Motion";
import { EASE, HERO_IMG } from "./content";
import { useGo } from "./nav";

const useTilt = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cfg = { stiffness: 60, damping: 18 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), cfg);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), cfg);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  return { rotateX, rotateY, onMove, onLeave };
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const { rotateX, rotateY, onMove, onLeave } = useTilt();
  const go = useGo();

  return (
    <section id="start" ref={ref} className="hero" onMouseMove={onMove} onMouseLeave={onLeave} data-testid="hero-section">
      <div className="hero-grain" aria-hidden="true" />
      <motion.div className="hero-stage" style={{ y: archY }}>
        <motion.div
          className="hero-arch" style={{ rotateX, rotateY }} data-testid="hero-image"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.15 }}
        >
          <motion.img
            src={HERO_IMG} alt="Brautpaar im weichen Abendlicht" style={{ y: imgY }}
            initial={{ scale: 1.4 }} animate={{ scale: 1.08 }} transition={{ duration: 2.8, ease: EASE, delay: 0.15 }}
          />
          <div className="hero-arch-shade" />
        </motion.div>
        <motion.span className="hero-arch-line" aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: EASE, delay: 1.1 }} />
      </motion.div>

      <motion.div className="hero-copy" style={{ y: textY, opacity: fade }}>
        <MaskLines as="h1" onLoad delay={0.06} className="hero-title" testId="hero-title"
          lines={["Poetry", <em key="of">of</em>, "Moments"]} />
      </motion.div>

      <motion.div className="hero-foot" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 1.3 }}>
        <div className="hero-tag">
          <p className="ital" data-testid="hero-slogan">The beauty of your story.</p>
          <button className="btn btn-light" onClick={() => go("/portfolio")} data-testid="hero-explore-button">
            <span>Explore our work</span>
          </button>
        </div>
        <div className="hero-meta">
          <span>Fotografie aus Dresden</span>
          <span>Hochzeiten · Paare · Familien · Schwangerschaft</span>
        </div>
        <div className="cue" aria-hidden="true" />
      </motion.div>
    </section>
  );
};
