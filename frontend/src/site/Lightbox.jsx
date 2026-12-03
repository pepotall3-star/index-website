import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { EASE } from "./content";

export const Lightbox = ({ state, onClose, onStep }) => {
  useEffect(() => {
    if (!state) return undefined;
    window.__lenis?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); window.__lenis?.start(); };
  }, [state, onClose, onStep]);

  return (
    <AnimatePresence>
      {state && (
        <motion.div className="lightbox" data-testid="lightbox" data-lenis-prevent
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} onClick={onClose}>
          <div className="lb-top">
            <span>{state.chapter.title} — {String(state.index + 1).padStart(2, "0")} / {String(state.chapter.images.length).padStart(2, "0")}</span>
            <button onClick={onClose} aria-label="Schließen" data-testid="lightbox-close-button"><X size={22} strokeWidth={1.2} /></button>
          </div>
          <div className="lb-stage">
            <AnimatePresence initial={false}>
              <motion.img key={state.chapter.images[state.index]} src={state.chapter.images[state.index]}
                alt={`${state.chapter.title} Foto ${state.index + 1}`} onClick={(e) => e.stopPropagation()} data-testid="lightbox-image"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }} />
            </AnimatePresence>
          </div>
          <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Vorheriges Foto" data-testid="lightbox-prev-button"><ArrowLeft strokeWidth={1.2} /></button>
          <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Nächstes Foto" data-testid="lightbox-next-button"><ArrowRight strokeWidth={1.2} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
