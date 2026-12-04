import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { EASE, SHOOTING_TYPES, CONTACT_FORM_ENABLED } from "./content";
import { useContent } from "./useContent";

const API = process.env.REACT_APP_BACKEND_URL;

const Field = ({ label, children }) => (
  <label className="field"><span>{label}</span>{children}</label>
);

const ContactForm = ({ onSent }) => {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    try {
      await axios.post(`${API}/api/contact`, { ...d, wish_date: d.wish_date || null });
      toast.success("Danke! Eure Anfrage ist bei uns angekommen.");
      onSent();
    } catch (err) {
      const msg = err?.response?.status === 429 ? "Zu viele Anfragen, bitte versucht es später erneut." : "Senden fehlgeschlagen. Bitte prüft eure Angaben.";
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="contact-form" onSubmit={submit} data-testid="contact-form">
      <div className="form-row">
        <Field label="Name"><input name="name" required maxLength={120} autoComplete="name" data-testid="contact-name-input" /></Field>
        <Field label="E-Mail"><input name="email" type="email" required autoComplete="email" data-testid="contact-email-input" /></Field>
      </div>
      <div className="form-row">
        <Field label="Art des Shootings">
          <select name="shooting_type" required defaultValue="Hochzeit" data-testid="contact-type-select">
            {SHOOTING_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Wunschdatum"><input name="wish_date" type="date" data-testid="contact-date-input" /></Field>
      </div>
      <Field label="Eure Geschichte"><textarea name="message" required maxLength={5000} rows={5} data-testid="contact-message-input" /></Field>
      <button className="btn btn-dark btn-wide" type="submit" disabled={busy} data-testid="contact-submit-button">
        <span>{busy ? "Wird gesendet …" : "Anfrage senden"}</span>
      </button>
    </form>
  );
};

const MailCta = ({ t }) => (
  <div className="mail-cta" data-testid="contact-mail-cta">
    <p>{t.mail_text}</p>
    <a className="btn btn-dark" href={`mailto:${t.email}?subject=${encodeURIComponent("Anfrage über die Website")}`} data-testid="contact-mail-button">
      <span>{t.mail_button}</span>
    </a>
  </div>
);

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const t = useContent("contact");
  return (
    <section id="kontakt" className="contact sec-beige" data-testid="contact-section">
      <div className="wrap">
        <Reveal><span className="eyebrow">{t.eyebrow}</span></Reveal>
        <MaskLines as="h2" className="contact-title" testId="contact-title" lines={[t.title_1, <em key="e">{t.title_2}</em>]} />
        <div className="contact-grid">
          <Reveal className="contact-aside">
            <p className="ch-verse">{t.verse}</p>
            <p className="muted">{t.text}</p>
            <a className="contact-mail" href={`mailto:${t.email}`} data-testid="contact-email-link">{t.email}</a>
            <span className="muted contact-ig" data-testid="contact-instagram">{t.instagram}</span>
          </Reveal>
          <Reveal delay={0.15}>
            {!CONTACT_FORM_ENABLED ? <MailCta t={t} /> : (
            <AnimatePresence initial={false}>
              {sent ? (
                <motion.div key="t" className="thanks" data-testid="contact-success-message"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }}>
                  <p>Danke euch. Eure Nachricht ist unterwegs, wir melden uns ganz bald.</p>
                  <button className="text-btn" onClick={() => setSent(false)} data-testid="contact-new-request-button">Weitere Anfrage senden</button>
                </motion.div>
              ) : (
                <ContactForm key="f" onSent={() => setSent(true)} />
              )}
            </AnimatePresence>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
