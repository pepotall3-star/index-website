import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "./Logo";
import { EASE, EMAIL, INSTAGRAM } from "./content";
import { useGo } from "./nav";
import { useContent } from "./useContent";
import { LEGAL_DEFAULTS, parseLegal } from "./defaults";

const Line = ({ text }) => {
  if (Array.isArray(text)) return <ul>{text.map((t) => <li key={t}>{t}</li>)}</ul>;
  const parts = text.split(/(https:\/\/\S+)/);
  return (
    <p>{parts.map((s, i) => (s.startsWith("https://")
      ? <a key={i} href={s} target="_blank" rel="noopener noreferrer">{s}</a>
      : <span key={i}>{s}</span>))}</p>
  );
};

const LegalBody = ({ title }) => {
  const legal = useContent("legal", LEGAL_DEFAULTS);
  const sections = parseLegal(title === "Impressum" ? legal.impressum : legal.datenschutz);
  if (!sections.length) {
    return <p className="muted">[Platzhalter] Hier kommt eure Datenschutzerklärung hin.</p>;
  }
  return (
    <div className="legal-body" data-testid="legal-body">
      {sections.map(([h, lines]) => (
        <div key={h} className="legal-sec">
          <h3>{h}</h3>
          {lines.map((l, i) => <Line key={i} text={l} />)}
        </div>
      ))}
    </div>
  );
};

const Legal = ({ title, onClose }) => {
  useEffect(() => {
    window.__lenis?.stop();
    return () => { window.__lenis?.start(); };
  }, []);
  return (
    <motion.div className="legal" data-testid="legal-overlay" data-lenis-prevent
      initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "100%" }} transition={{ duration: 0.9, ease: EASE }}>
      <div className="wrap legal-in">
        <span className="eyebrow">Rechtliches</span>
        <h2 data-testid="legal-title">{title}</h2>
        <LegalBody title={title} />
        <button className="btn btn-dark" onClick={onClose} data-testid="legal-close-button"><span>Schließen</span></button>
      </div>
    </motion.div>
  );
};

export const Footer = () => {
  const [legal, setLegal] = useState(null);
  const go = useGo();
  const year = new Date().getFullYear();
  return (
    <footer className="footer sec-dark" data-testid="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="ital footer-slogan">The beauty of your story.</p>
          <button className="btn btn-light" onClick={() => go("/#kontakt")} data-testid="footer-inquiry-button"><span>Termin anfragen</span></button>
        </div>
        <div className="footer-word" aria-hidden="true"><LogoMark size={64} /><span>poetryofmoments</span></div>
        <div className="footer-row">
          <span>© {year} poetryofmoments · Dresden</span>
          <a href={`mailto:${EMAIL}`} data-testid="footer-email-link">{EMAIL}</a>
          <span>{INSTAGRAM}</span>
          <div className="footer-legal">
            <button onClick={() => go("/portfolio")} data-testid="footer-portfolio-link">Portfolio</button>
            <button onClick={() => go("/leistungen")} data-testid="footer-services-link">Preise &amp; Leistungen</button>
            <button onClick={() => setLegal("Impressum")} data-testid="footer-impressum-button">Impressum</button>
            <button onClick={() => setLegal("Datenschutz")} data-testid="footer-datenschutz-button">Datenschutz</button>
          </div>
        </div>
      </div>
      <AnimatePresence>{legal && <Legal title={legal} onClose={() => setLegal(null)} />}</AnimatePresence>
    </footer>
  );
};
