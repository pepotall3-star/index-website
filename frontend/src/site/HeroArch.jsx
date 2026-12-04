import { motion } from "framer-motion";
import { useGo } from "./nav";
import { list, useContent } from "./useContent";

const CLS = ["ha-center", "ha-lt", "ha-lb", "ha-rt", "ha-rb"];

const fade = (delay) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.2, ease: "easeOut", delay } });

export const HeroArch = () => {
  const go = useGo();
  const home = useContent("home");
  return (
    <section id="start" className="ha" data-testid="hero-section">
      <motion.div className="ha-frame" {...fade(0.1)}>
        <div className="ha-arch" data-testid="hero-image">
          {list(home.tiles).slice(0, 5).map((t, i) => (
            <div key={i} className={`ha-tile ${CLS[i]}`}>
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
