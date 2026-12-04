import { motion } from "framer-motion";
import { useGo } from "./nav";
import { useContent } from "./useContent";
import { HOME_DEFAULTS } from "./defaults";

const TILES = [
  { src: "/photos/hero.jpg", alt: "Hochzeit: Brautpaar im weichen Abendlicht", cls: "ha-center" },
  { src: "/photos/couple-1.jpg", alt: "Paarshooting: Paar in inniger Umarmung", cls: "ha-lt" },
  { src: "/photos/family-1.jpg", alt: "Familienshooting: Mama mit ihrer kleinen Tochter", cls: "ha-lb" },
  { src: "/photos/maternity-1.jpg", alt: "Schwangerschaftsshooting im Abendlicht", cls: "ha-rt" },
  { src: "/photos/wedding-1.jpg", alt: "Hochzeit: Brautpaar beim Auszug", cls: "ha-rb" },
];

const fade = (delay) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, ease: "easeOut", delay } });

export const HeroArch = () => {
  const go = useGo();
  const home = useContent("home", HOME_DEFAULTS);
  return (
    <section id="start" className="ha" data-testid="hero-section">
      <motion.div className="ha-frame" {...fade(0.1)}>
        <div className="ha-arch" data-testid="hero-image">
          {TILES.map((t) => (
            <div key={t.src} className={`ha-tile ${t.cls}`}>
              <img src={t.src} alt={t.alt} />
            </div>
          ))}
        </div>
        <span className="ha-line" aria-hidden="true" />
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
