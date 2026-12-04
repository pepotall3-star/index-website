import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGo } from "./nav";
import { list, useContent } from "./useContent";
import { HOME_DEFAULTS } from "./defaults";

// Saved slides from before labels existed get the label of the matching default photo.
const withLabel = (t) => ({ ...t, label: t.label ?? HOME_DEFAULTS.tiles.find((d) => d.src === t.src)?.label });

const INTERVAL = 6500;

const fade = (delay) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, ease: "easeOut", delay } });

// Full-width images of the four areas, slowly cross-fading; wordmark below.
export const HeroArch = () => {
  const go = useGo();
  const home = useContent("home");
  const tiles = list(home.tiles).filter((t) => t?.src).map(withLabel);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (tiles.length < 2) return undefined;
    const id = setInterval(() => setCur((c) => (c + 1) % tiles.length), INTERVAL);
    return () => clearInterval(id);
  }, [tiles.length]);
  return (
    <section id="start" className="ha" data-testid="hero-section">
      <motion.div className="ha-full" data-testid="hero-image" {...fade(0.1)}>
        {tiles.map((t, i) => (
          <img key={i} src={t.src} alt={t.alt} className={i === cur ? "on" : ""} loading={i === 0 ? "eager" : "lazy"} data-testid={`hero-slide-${i}`} />
        ))}
        <div className="hero-slide-label ha-label" aria-live="polite">
          {tiles.map((t, i) => t.label && (
            <span key={i} className={i === cur ? "on" : ""} data-testid={i === cur ? "hero-slide-label" : undefined}>{t.label}</span>
          ))}
        </div>
      </motion.div>
      <motion.div className="ha-copy" {...fade(0.4)}>
        <h1 className="ha-title" data-testid="hero-title">Poetry <em>of</em> Moments</h1>
        <p className="ha-slogan" data-testid="hero-slogan">{home.slogan}</p>
        <button className="btn btn-light" onClick={() => go("/portfolio")} data-testid="hero-explore-button">
          <span>{home.button}</span>
        </button>
      </motion.div>
    </section>
  );
};
