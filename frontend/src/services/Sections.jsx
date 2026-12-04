import { motion } from "framer-motion";
import { MaskLines, Reveal } from "../site/Motion";
import { EASE } from "../site/content";
import { useGo } from "../site/nav";
import { CLOSING_IMGS, GALLERY_BG, STEPS, WEDDING_IMGS } from "./data";
import { useContent } from "../site/useContent";
import { PRICES_DEFAULTS } from "../site/defaults";

export const Experience = () => {
  const { packages } = useContent("prices", PRICES_DEFAULTS);
  return (
  <section id="experience" className="sv-exp sec-ivory" data-testid="services-experience">
    <div className="wrap">
      <div className="exp-head">
        <MaskLines as="h2" className="caps-title" lines={["The Experience"]} testId="experience-title" />
        <Reveal delay={0.1}><p className="ch-verse">Findet das Shooting, das zu euch und euren Momenten passt.</p></Reveal>
      </div>
      <div className="pkg-grid">
        {(Array.isArray(packages) ? packages : []).map(({ dur, price, images: n }, i) => (
          <motion.div key={`${dur}-${i}`} className="pkg" data-testid={`package-${i}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.08 }}>
            <span className="pkg-num">0{i + 1}</span>
            <span className="pkg-dur">{dur}</span>
            <span className="pkg-price" data-testid={`package-${i}-price`}>{price}</span>
            <span className="pkg-imgs"><b>{n}</b> professionell bearbeitete Bilder</span>
          </motion.div>
        ))}
      </div>
      <Reveal><p className="pkg-note">Gilt für Paar-, Familien- und Schwangerschaftsshootings. Inklusive persönlicher Vorbereitung, Bildbearbeitung, privater Online-Galerie und 15 km Anfahrt.</p></Reveal>
    </div>
  </section>
  );
};

export const CompleteGallery = () => {
  const { extras } = useContent("prices", PRICES_DEFAULTS);
  return (
  <section className="sv-gal" data-testid="services-gallery">
    <div className="sv-gal-bg" style={{ backgroundImage: `url(${GALLERY_BG})` }} aria-hidden="true" />
    <div className="wrap sv-gal-in">
      <div>
        <MaskLines as="h2" className="caps-title" lines={["Your Complete", "Gallery"]} testId="gallery-title" />
        <Reveal delay={0.1}>
          <p className="ch-verse">Weil manche Erinnerungen einfach alle bleiben sollen.</p>
          <p className="sv-gal-text">Ihr möchtet noch mehr eurer besonderen Momente behalten? Dann könnt ihr eure persönliche Galerie ganz einfach erweitern.</p>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="extras">
        {(Array.isArray(extras) ? extras : []).map(({ count: n, price }, i) => (
          <div key={`${n}-${i}`} className="extra" data-testid={`extra-${i}`}>
            <span className="extra-n">+{n}</span>
            <span className="extra-label">zusätzliche professionell bearbeitete Bilder</span>
            <span className="extra-price">{price}</span>
          </div>
        ))}
        <p className="extra-note">Zusätzlich zu den Bildern, die in eurem gebuchten Shootingpaket enthalten sind.</p>
      </Reveal>
    </div>
  </section>
  );
};

export const Wedding = () => {
  const go = useGo();
  const prices = useContent("prices", PRICES_DEFAULTS);
  return (
    <section className="offer-sec tone-hochzeit" data-testid="services-wedding">
      <span className="offer-numeral" aria-hidden="true">I</span>
      <div className="wrap wed-layout">
        <div className="offer-copy">
          <Reveal><span className="eyebrow">Nr. I · Hochzeitsfotografie</span></Reveal>
          <MaskLines as="h3" className="offer-title" lines={["Your Wedding Story"]} testId="wedding-title" />
          <Reveal delay={0.1}>
            <p className="ch-verse">Einer der schönsten Tage eures Lebens. Für immer in Bildern.</p>
            <p className="offer-text">Euer Hochzeitstag ist voller einzigartiger Augenblicke. Das nervöse Lächeln vor dem Ja-Wort, die Freudentränen, die Umarmungen und das gemeinsame Lachen. Wir möchten nicht nur zeigen, wie euer Tag aussah, sondern auch, wie er sich angefühlt hat.</p>
            <p className="offer-text">Als Fotografenpaar begleiten wir Hochzeiten mit viel Herz, einem Blick für echte Emotionen und Liebe zum Detail.</p>
          </Reveal>
          <Reveal delay={0.15} className="wed-price-box">
            <div className="wed-price-row">
              <div>
                <span className="wed-from">Hochzeitsbegleitungen</span>
                <span className="wed-price" data-testid="wedding-price">{prices.wedding_price}</span>
              </div>
              <button className="btn btn-dark" onClick={() => go("/#kontakt")} data-testid="wedding-inquiry-button"><span>Hochzeit anfragen</span></button>
            </div>
            <p className="wed-note">{prices.wedding_note}</p>
          </Reveal>
        </div>
        <div className="wed-strip">
          {WEDDING_IMGS.slice(0, 2).map((src, i) => (
            <motion.div key={src} className="wed-img" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
              <motion.div variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.4, ease: EASE, delay: i * 0.1 } } }}>
                <img src={src} alt={`Hochzeitsreportage von poetryofmoments, Bild ${i + 1}`} loading="lazy" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Process = () => (
  <section className="sv-proc sec-ivory" data-testid="services-process">
    <div className="wrap">
      <Reveal><span className="eyebrow">Ablauf</span></Reveal>
      <MaskLines as="h2" className="sec-title" lines={["So läuft", <em key="e">euer Shooting ab.</em>]} />
      <ol className="steps">
        {STEPS.map(([n, t, d], i) => (
          <motion.li key={n} className="step" data-testid={`step-${n}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}>
            <span className="step-n">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

export const Closing = () => {
  const go = useGo();
  return (
    <section className="sv-close sec-beige" data-testid="services-closing">
      <div className="close-imgs">
        {CLOSING_IMGS.map((src, i) => (
          <Reveal key={src} delay={i * 0.1} y={50} className={`close-img c${i}`}>
            <img src={src} alt="" loading="lazy" />
          </Reveal>
        ))}
      </div>
      <div className="wrap close-copy">
        <MaskLines as="h2" className="sec-title close-title" lines={["Lasst uns eure", <em key="e">Geschichte erzählen.</em>]} testId="closing-title" />
        <Reveal delay={0.1}>
          <p className="muted">Ihr habt eine Idee, einen besonderen Anlass oder möchtet einfach Erinnerungen schaffen, die bleiben? Wir freuen uns darauf, euch kennenzulernen.</p>
          <button className="btn btn-dark" onClick={() => go("/#kontakt")} data-testid="closing-inquiry-button"><span>Jetzt unverbindlich anfragen</span></button>
        </Reveal>
      </div>
    </section>
  );
};
