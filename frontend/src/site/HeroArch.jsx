import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGo } from "./nav";
import { list, useContent } from "./useContent";
import { HOME_DEFAULTS } from "./defaults";

const INTERVAL = 5500;

// Saved slides from before label/link/focus existed get the values of the matching default photo.
const complete = (t) => {
  const d = HOME_DEFAULTS.tiles.find((x) => x.src === t.src) || {};
  return { ...t, label: t.label ?? d.label, link: t.link || d.link, focus: t.focus || d.focus || "center 35%" };
};

const fade = (delay) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, ease: "easeOut", delay } });

// Wide rounded window with the four areas cross-fading; wordmark below. Click opens the matching gallery.
export const HeroArch = () => {
  const go = useGo();
  const home = useContent("home");
  const tiles = list(home.tiles).filter((t) => t?.src).map(complete);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (tiles.length < 2) return undefined;
    const id = setInterval(() => setCur((c) => (c + 1) % tiles.length), INTERVAL);
    return () => clearInterval(id);
  }, [tiles.length]);
  const active = tiles[cur] || tiles[0];
  return (
    <section id="start" className="ha" data-testid="hero-section">
      <motion.button type="button" className="ha-win" data-testid="hero-image" {...fade(0.1)}
        onClick={() => go(active?.link || "/portfolio")} aria-label={`${active?.label || "Portfolio"} ansehen`}>
        {tiles.map((t, i) => (
          <img key={i} src={t.src} alt={t.alt} className={i === cur ? "on" : ""} style={{ objectPosition: t.focus }}
            loading={i === 0 ? "eager" : "lazy"} decoding="async" data-testid={`hero-slide-${i}`} />
        ))}
        <span className="hero-slide-label ha-label" aria-live="polite">
          {tiles.map((t, i) => t.label && (
            <span key={i} className={i === cur ? "on" : ""} data-testid={i === cur ? "hero-slide-label" : undefined}>{t.label}</span>
          ))}
        </span>
      </motion.button>
      <motion.div className="ha-copy" {...fade(0.4)}>
        <h1 className="ha-title" data-testid="hero-title">Poetry <em>of</em> Moments</h1>
        <p className="ha-slogan" data-testid="hero-slogan">{home.slogan}</p>
        <button className="btn btn-light ha-cta" onClick={() => go("/portfolio")} data-testid="hero-explore-button">
          <span>{home.button}</span>
        </button>
      </motion.div>
    </section>
  );
};
