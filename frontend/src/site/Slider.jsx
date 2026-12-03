import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EASE } from "./content";

const Slide = ({ c, src, i, total, onOpen }) => (
  <motion.div
    className="slide" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
    custom={i}
  >
    <motion.button
      className="slide-frame" onClick={() => onOpen(i)} data-testid={`${c.id}-slide-${i}`} aria-label={`${c.title} Foto ${i + 1} vergrößern`}
      variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: (k) => ({ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease: EASE, delay: (k % 4) * 0.08 } }) }}
    >
      <img src={src} alt={`${c.title} Foto ${i + 1}`} loading="lazy" />
      <span className="slide-view">Ansehen</span>
    </motion.button>
    <div className="slide-cap"><span>{String(i + 1).padStart(2, "0")}</span><span>/ {String(total).padStart(2, "0")}</span></div>
  </motion.div>
);

export const Slider = ({ c, onOpen }) => {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const slides = c.images.slice(1);
  useEffect(() => {
    const el = ref.current;
    const onScroll = () => { const max = el.scrollWidth - el.clientWidth; setProgress(max > 0 ? el.scrollLeft / max : 0); };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  const move = (d) => {
    const el = ref.current;
    const max = el.scrollWidth - el.clientWidth;
    if (d > 0 && el.scrollLeft >= max - 4) return el.scrollTo({ left: 0, behavior: "smooth" });
    if (d < 0 && el.scrollLeft <= 4) return el.scrollTo({ left: max, behavior: "smooth" });
    el.scrollBy({ left: d * el.clientWidth * 0.6, behavior: "smooth" });
  };
  return (
    <div className="slider-wrap">
      <div className="slider" ref={ref} data-testid={`${c.id}-slider`}>
        {slides.map((src, j) => (
          <Slide key={src} c={c} src={src} i={j + 1} total={c.images.length} onOpen={onOpen} />
        ))}
        <div className="slider-end" aria-hidden="true" />
      </div>
      <div className="wrap slider-ctrl">
        <div className="slider-bar"><motion.i style={{ scaleX: Math.max(progress, 0.08) }} /></div>
        <span className="slider-hint">Wischt durch das Kapitel</span>
        <div className="slider-btns">
          <button onClick={() => move(-1)} aria-label="Zurück" data-testid={`${c.id}-slider-prev`}><ArrowLeft size={18} strokeWidth={1.2} /></button>
          <button onClick={() => move(1)} aria-label="Weiter" data-testid={`${c.id}-slider-next`}><ArrowRight size={18} strokeWidth={1.2} /></button>
        </div>
      </div>
    </div>
  );
};
