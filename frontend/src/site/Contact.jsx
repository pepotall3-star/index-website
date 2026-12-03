import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { MaskLines, Reveal } from "./Motion";
import { EASE, EMAIL, INSTAGRAM, SHOOTING_TYPES, CONTACT_FORM_ENABLED } from "./content";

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

const MailCta = () => (
  <div className="mail-cta" data-testid="contact-mail-cta">
    <p>Schreibt uns einfach eine E-Mail mit ein paar Zeilen zu euch: Art des Shootings, Wunschdatum und eure Geschichte.</p>
    <a className="btn btn-dark" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Anfrage über die Website")}`} data-testid="contact-mail-button">
      <span>E-Mail schreiben</span>
    </a>
  </div>
);

export const Contact = () => {
  const [sent, setSent] = useState(false);
  return (
    <section id="kontakt" className="contact sec-beige" data-testid="contact-section">
      <div className="wrap">
        <Reveal><span className="eyebrow">Kontakt</span></Reveal>
        <MaskLines as="h2" className="contact-title" testId="contact-title" lines={["Erzählt uns", <em key="e">eure Geschichte.</em>]} />
        <div className="contact-grid">
          <Reveal className="contact-aside">
            <p className="ch-verse">Jede Geschichte beginnt mit einem ersten Satz.</p>
            <p className="muted">Erzählt uns ein wenig von eurem Tag, eurer Familie oder euren Plänen. Wir antworten persönlich, in der Regel innerhalb von zwei Tagen.</p>
            <a className="contact-mail" href={`mailto:${EMAIL}`} data-testid="contact-email-link">{EMAIL}</a>
            <span className="muted contact-ig" data-testid="contact-instagram">{INSTAGRAM}</span>
          </Reveal>
          <Reveal delay={0.15}>
            {!CONTACT_FORM_ENABLED ? <MailCta /> : (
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
