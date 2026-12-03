import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { NAV_LINKS, EASE, EMAIL, INSTAGRAM } from "./content";
import { useGo } from "./nav";

const Menu = ({ onClose }) => {
  const nav = useGo();
  const go = (to) => { onClose(); setTimeout(() => nav(to), 350); };
  return (
    <motion.nav
      className="menu" data-testid="menu-overlay" data-lenis-prevent
      initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(100% 0 0 0)" }} transition={{ duration: 0.9, ease: EASE }}
    >
      <button className="menu-close" onClick={onClose} data-testid="menu-close-button">Schließen</button>
      <ul className="menu-list">
        {NAV_LINKS.map(([to, label, slug], i) => (
          <li key={slug} className="mask-line">
            <motion.button
              className="menu-link" onClick={() => go(to)} data-testid={`menu-link-${slug}`}
              initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.06 }}
            >
              <span className="menu-num">0{i + 1}</span>{label}
            </motion.button>
          </li>
        ))}
      </ul>
      <div className="menu-foot"><span>{EMAIL}</span><span>{INSTAGRAM}</span><span>Dresden</span></div>
    </motion.nav>
  );
};

export const Header = () => {
  const [open, setOpen] = useState(false);
  const go = useGo();
  useEffect(() => {
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);
  return (
    <>
      <header className="site-header" data-testid="header">
        <Logo onClick={() => go("/")} />
        <div className="header-right">
          <button className="header-link hide-sm" onClick={() => go("/portfolio")} data-testid="header-portfolio-link">Portfolio</button>
          <button className="header-link hide-sm" onClick={() => go("/leistungen")} data-testid="header-services-link">Preise &amp; Leistungen</button>
          <button className="header-link hide-sm" onClick={() => go("/#kontakt")} data-testid="header-inquiry-link">Anfragen</button>
          <button className="header-link menu-btn" onClick={() => setOpen(true)} data-testid="menu-open-button" aria-label="Menü öffnen">
            <span className="menu-lines"><i /><i /></span>Menü
          </button>
        </div>
      </header>
      <AnimatePresence>{open && <Menu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
};
