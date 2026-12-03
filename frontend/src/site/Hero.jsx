import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { MaskLines } from "./Motion";
import { EASE } from "./content";
import { useGo } from "./nav";

const SLIDES = [
  { src: "/photos/hero.jpg", label: "I · Hochzeiten", alt: "Brautpaar im weichen Abendlicht" },
  { src: "/photos/couple-1.jpg", label: "II · Paare", alt: "Paar in inniger Umarmung" },
  { src: "/photos/family-1.jpg", label: "III · Familien", alt: "Mama hebt ihre kleine Tochter in die Luft" },
  { src: "/photos/maternity-1.jpg", label: "IV · Schwangerschaft", alt: "Schwangere Frau im Abendlicht auf einer Wiese" },
];

const useSlideIndex = (n, ms) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return i;
};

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
  const slide = useSlideIndex(SLIDES.length, 5500);

  return (
    <section id="start" ref={ref} className="hero" onMouseMove={onMove} onMouseLeave={onLeave} data-testid="hero-section">
      <div className="hero-grain" aria-hidden="true" />
      <motion.div className="hero-stage" style={{ y: archY }}>
        <motion.div
          className="hero-arch" style={{ rotateX, rotateY }} data-testid="hero-image"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.15 }}
        >
          <motion.div className="hero-slides" style={{ y: imgY }}
            initial={{ scale: 1.4 }} animate={{ scale: 1.08 }} transition={{ duration: 2.8, ease: EASE, delay: 0.15 }}>
            <AnimatePresence initial={false}>
              <motion.img key={SLIDES[slide].src} src={SLIDES[slide].src} alt={SLIDES[slide].alt} data-testid="hero-slide-image"
                initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 1.8, ease: "easeInOut" }, scale: { duration: 6, ease: "easeOut" } }} />
            </AnimatePresence>
          </motion.div>
          <div className="hero-arch-shade" />
          <div className="hero-slide-label" aria-live="polite">
            <AnimatePresence initial={false}>
              <motion.span key={slide} data-testid="hero-slide-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.9, ease: EASE }}>
                {SLIDES[slide].label}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="hero-slide-dots" aria-hidden="true">
            {SLIDES.map((s, i) => <i key={s.src} className={i === slide ? "on" : ""} />)}
          </div>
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
