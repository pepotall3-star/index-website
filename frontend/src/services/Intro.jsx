import { motion } from "framer-motion";
import { Car, Images, MessagesSquare, Sparkles } from "lucide-react";
import { MaskLines, Reveal } from "../site/Motion";
import { EASE } from "../site/content";
import { HERO_IMGS, INCLUDED, OFFERS } from "./data";
import { useContent } from "../site/useContent";
import { PRICES_DEFAULTS } from "../site/defaults";

const ICONS = { Car, Images, MessagesSquare, Sparkles };

export const ServicesHero = () => (
  <section className="sv-hero" data-testid="services-hero">
    <div className="sv-hero-imgs" aria-hidden="true">
      {HERO_IMGS.map((src, i) => (
        <motion.div key={src} className="sv-hero-img"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 + i * 0.12 }}>
          <motion.img src={src} alt="" initial={{ scale: 1.25 }} animate={{ scale: 1.04 }} transition={{ duration: 2.6, ease: EASE, delay: 0.1 + i * 0.12 }} />
        </motion.div>
      ))}
    </div>
    <div className="sv-hero-shade" />
    <div className="wrap sv-hero-copy">
      <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 1, delay: 0.5 }}>Preise &amp; Leistungen</motion.span>
      <MaskLines as="h1" onLoad delay={0.05} className="sv-title" testId="services-title"
        lines={["Eure Geschichten.", <em key="a">Eure Momente.</em>, "Eure Erinnerungen."]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}>
        <p className="sv-lead">Manche Momente sind viel zu wertvoll, um sie nur in Erinnerung zu behalten. Wir halten für euch echte Emotionen, kleine Gesten und die besonderen Augenblicke fest, die eure Geschichte einzigartig machen.</p>
        <p className="sv-hint">Ob Hochzeit, Paarshooting, Familienzeit oder Schwangerschaft – wir finden gemeinsam das passende Shooting für euch.</p>
      </motion.div>
    </div>
  </section>
);

export const Included = () => {
  const { travel } = useContent("prices", PRICES_DEFAULTS);
  return (
  <section className="sv-incl sec-ivory" data-testid="services-included">
    <div className="wrap">
      <Reveal><span className="eyebrow">In jedem Shooting enthalten</span></Reveal>
      <MaskLines as="h2" className="sec-title" lines={["Damit ihr euch um", <em key="e">nichts sorgen müsst.</em>]} />
      <div className="incl-grid">
        {INCLUDED.map(([icon, t, d], i) => {
          const Icon = ICONS[icon];
          return (
            <Reveal key={t} delay={i * 0.08} className="incl-item" data-testid={`included-${i}`}>
              <span className="incl-icon"><Icon size={22} strokeWidth={1.1} /></span>
              <h3>{t}</h3>
              <p>{icon === "Car" ? travel : d}</p>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
  );
};

const clipIn = (from) => ({ hidden: { clipPath: from }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.5, ease: EASE } } });
const InView = ({ className, children }) => (
  <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>{children}</motion.div>
);

const OfferCopy = ({ o, n }) => (
  <div className="offer-copy">
    <Reveal><span className="eyebrow">Nr. {n} · {o.title}</span></Reveal>
    <MaskLines as="h3" className="offer-title" lines={[o.heading]} testId={`offer-${o.id}-title`} />
    <Reveal delay={0.1}>
      <p className="ch-verse">{o.sub}</p>
      <p className="offer-text">{o.text}</p>
      <a href="#experience" className="text-btn" data-testid={`offer-${o.id}-prices-link`}
        onClick={(e) => { e.preventDefault(); if (window.__lenis) window.__lenis.scrollTo("#experience"); else document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }); }}>
        Zu den Paketen ab 230 €
      </a>
    </Reveal>
  </div>
);

const CouplesLayout = ({ o }) => (
  <div className="offer">
    <InView className="offer-media">
      <motion.div className="offer-main" variants={clipIn("inset(10% 10% 10% 10%)")}>
        <img src={o.img} alt={`${o.title} von poetryofmoments`} loading="lazy" />
      </motion.div>
      <motion.div className="offer-sub" variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 1.3, ease: EASE, delay: 0.3 } } }}>
        <img src={o.img2} alt="" loading="lazy" />
      </motion.div>
    </InView>
    <OfferCopy o={o} n="II" />
  </div>
);

const FamilyLayout = ({ o }) => (
  <div className="offer-band">
    <InView className="band-media">
      <motion.div className="band-img" variants={clipIn("inset(0% 0% 0% 100%)")}>
        <img src={o.img} alt={`${o.title} von poetryofmoments`} loading="lazy" />
      </motion.div>
    </InView>
    <Reveal className="band-card" y={50}><OfferCopy o={o} n="III" /></Reveal>
  </div>
);

const MaternityLayout = ({ o }) => (
  <div className="offer-arch">
    <InView className="arch-media">
      <motion.div className="arch-img" variants={clipIn("inset(100% 0% 0% 0%)")}>
        <img src={o.img} alt={`${o.title} von poetryofmoments`} loading="lazy" />
      </motion.div>
      <span className="arch-line" aria-hidden="true" />
    </InView>
    <OfferCopy o={o} n="IV" />
  </div>
);

const LAYOUTS = { paare: CouplesLayout, familien: FamilyLayout, schwangerschaft: MaternityLayout };

export const Offers = () => (
  <div data-testid="services-offers">
    {OFFERS.map((o, i) => {
      const Layout = LAYOUTS[o.id];
      return (
        <section key={o.id} className={`offer-sec tone-${o.id}`} data-testid={`offer-${o.id}`}>
          <span className="offer-numeral" aria-hidden="true">{["II", "III", "IV"][i]}</span>
          <div className="wrap">
            <Layout o={o} />
            {i === OFFERS.length - 1 && (
              <Reveal className="offers-note"><p>Für Paar-, Familien- und Schwangerschaftsshootings gilt dieselbe Preisstruktur.</p></Reveal>
            )}
          </div>
        </section>
      );
    })}
  </div>
);
