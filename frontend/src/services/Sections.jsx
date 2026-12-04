import { motion } from "framer-motion";
import { MaskLines, Reveal } from "../site/Motion";
import { EASE } from "../site/content";
import { useGo } from "../site/nav";
import { CLOSING_IMGS, GALLERY_BG, WEDDING_IMGS } from "./data";
import { list, useContent } from "../site/useContent";

export const Experience = () => {
  const { packages } = useContent("prices");
  const t = useContent("services");
  return (
  <section id="experience" className="sv-exp sec-ivory" data-testid="services-experience">
    <div className="wrap">
      <div className="exp-head">
        <MaskLines as="h2" className="caps-title" lines={[t.exp_title]} testId="experience-title" />
        <Reveal delay={0.1}><p className="ch-verse">{t.exp_sub}</p></Reveal>
      </div>
      <div className="pkg-grid">
        {list(packages).map(({ dur, price, images: n }, i) => (
          <motion.div key={`${dur}-${i}`} className="pkg" data-testid={`package-${i}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.08 }}>
            <span className="pkg-num">0{i + 1}</span>
            <span className="pkg-dur">{dur}</span>
            <span className="pkg-price" data-testid={`package-${i}-price`}>{price}</span>
            <span className="pkg-imgs"><b>{n}</b> {t.pkg_label}</span>
          </motion.div>
        ))}
      </div>
      <Reveal><p className="pkg-note">{t.pkg_note}</p></Reveal>
    </div>
  </section>
  );
};

export const CompleteGallery = () => {
  const { extras } = useContent("prices");
  const t = useContent("services");
  return (
  <section className="sv-gal" data-testid="services-gallery">
    <div className="sv-gal-bg" style={{ backgroundImage: `url(${GALLERY_BG})` }} aria-hidden="true" />
    <div className="wrap sv-gal-in">
      <div>
        <MaskLines as="h2" className="caps-title" lines={[t.gal_title_1, t.gal_title_2]} testId="gallery-title" />
        <Reveal delay={0.1}>
          <p className="ch-verse">{t.gal_sub}</p>
          <p className="sv-gal-text">{t.gal_text}</p>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="extras">
        {list(extras).map(({ count: n, price }, i) => (
          <div key={`${n}-${i}`} className="extra" data-testid={`extra-${i}`}>
            <span className="extra-n">+{n}</span>
            <span className="extra-label">{t.extra_label}</span>
            <span className="extra-price">{price}</span>
          </div>
        ))}
        <p className="extra-note">{t.extra_note}</p>
      </Reveal>
    </div>
  </section>
  );
};

export const Wedding = () => {
  const go = useGo();
  const prices = useContent("prices");
  const t = useContent("services");
  return (
    <section className="offer-sec tone-hochzeit" data-testid="services-wedding">
      <span className="offer-numeral" aria-hidden="true">I</span>
      <div className="wrap wed-layout">
        <div className="offer-copy">
          <Reveal><span className="eyebrow">{t.wed_eyebrow}</span></Reveal>
          <MaskLines as="h3" className="offer-title" lines={[t.wed_heading]} testId="wedding-title" />
          <Reveal delay={0.1}>
            <p className="ch-verse">{t.wed_sub}</p>
            <p className="offer-text">{t.wed_text_1}</p>
            {t.wed_text_2 && <p className="offer-text">{t.wed_text_2}</p>}
          </Reveal>
          <Reveal delay={0.15} className="wed-price-box">
            <div className="wed-price-row">
              <div>
                <span className="wed-from">{t.wed_label}</span>
                <span className="wed-price" data-testid="wedding-price">{prices.wedding_price}</span>
              </div>
              <button className="btn btn-dark" onClick={() => go("/#kontakt")} data-testid="wedding-inquiry-button"><span>{t.wed_button}</span></button>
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

export const Process = () => {
  const t = useContent("services");
  return (
  <section className="sv-proc sec-ivory" data-testid="services-process">
    <div className="wrap">
      <Reveal><span className="eyebrow">{t.proc_eyebrow}</span></Reveal>
      <MaskLines as="h2" className="sec-title" lines={[t.proc_title_1, <em key="e">{t.proc_title_2}</em>]} />
      <ol className="steps">
        {list(t.steps).map(({ title, text }, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
          <motion.li key={n} className="step" data-testid={`step-${n}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}>
            <span className="step-n">{n}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.li>
          );
        })}
      </ol>
    </div>
  </section>
  );
};

export const Closing = () => {
  const go = useGo();
  const t = useContent("services");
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
        <MaskLines as="h2" className="sec-title close-title" lines={[t.close_title_1, <em key="e">{t.close_title_2}</em>]} testId="closing-title" />
        <Reveal delay={0.1}>
          <p className="muted">{t.close_text}</p>
          <button className="btn btn-dark" onClick={() => go("/#kontakt")} data-testid="closing-inquiry-button"><span>{t.close_button}</span></button>
        </Reveal>
      </div>
    </section>
  );
};
