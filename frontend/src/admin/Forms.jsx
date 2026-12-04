import { useState } from "react";

const F = ({ label, children, hint }) => (
  <label className="adm-field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
);

const SaveBar = ({ onClick }) => (
  <button className="btn btn-dark adm-save" onClick={onClick} data-testid="admin-save-button"><span>Speichern</span></button>
);

export const HomeForm = ({ value, onSave }) => {
  const [v, setV] = useState(value);
  return (
    <div className="adm-form">
      <F label="Slogan unter dem Schriftzug"><input value={v.slogan} onChange={(e) => setV({ ...v, slogan: e.target.value })} data-testid="admin-home-slogan" /></F>
      <F label="Button-Text"><input value={v.button} onChange={(e) => setV({ ...v, button: e.target.value })} data-testid="admin-home-button" /></F>
      <SaveBar onClick={() => onSave(v)} />
    </div>
  );
};

const Rows = ({ rows, cols, onChange, addRow, testId }) => (
  <div className="adm-rows" data-testid={testId}>
    {rows.map((r, i) => (
      <div className="adm-row" key={i}>
        {cols.map(([k, l]) => (
          <input key={k} aria-label={l} placeholder={l} value={r[k]} data-testid={`${testId}-${i}-${k}`}
            onChange={(e) => onChange(rows.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />
        ))}
        <button className="adm-x" onClick={() => onChange(rows.filter((_, j) => j !== i))} aria-label="Zeile entfernen">Entfernen</button>
      </div>
    ))}
    <button className="text-btn" onClick={() => onChange([...rows, addRow])}>+ Zeile hinzufügen</button>
  </div>
);

export const PricesForm = ({ value, onSave }) => {
  const [v, setV] = useState(value);
  const set = (k) => (x) => setV({ ...v, [k]: x });
  return (
    <div className="adm-form">
      <h2>The Experience – Pakete</h2>
      <Rows rows={v.packages} cols={[["dur", "Dauer"], ["price", "Preis"], ["images", "Anzahl Bilder"]]} onChange={set("packages")} addRow={{ dur: "", price: "", images: "" }} testId="admin-packages" />
      <h2>Your Complete Gallery – Zusatzoptionen</h2>
      <Rows rows={v.extras} cols={[["count", "Zusätzliche Bilder"], ["price", "Preis"]]} onChange={set("extras")} addRow={{ count: "", price: "" }} testId="admin-extras" />
      <h2>Hochzeit</h2>
      <F label="Preis"><input value={v.wedding_price} onChange={(e) => set("wedding_price")(e.target.value)} data-testid="admin-wedding-price" /></F>
      <F label="Hinweis"><textarea rows={3} value={v.wedding_note} onChange={(e) => set("wedding_note")(e.target.value)} /></F>
      <h2>Anfahrt</h2>
      <F label="Text bei „Anfahrt“"><textarea rows={3} value={v.travel} onChange={(e) => set("travel")(e.target.value)} /></F>
      <SaveBar onClick={() => onSave(v)} />
    </div>
  );
};

const HINT = "Absätze durch eine Leerzeile trennen. Erste Zeile eines Absatzes = Überschrift. Zeilen mit „- “ werden zu Aufzählungspunkten.";

export const LegalForm = ({ value, onSave }) => {
  const [v, setV] = useState(value);
  return (
    <div className="adm-form">
      <F label="Impressum" hint={HINT}><textarea rows={14} value={v.impressum} onChange={(e) => setV({ ...v, impressum: e.target.value })} data-testid="admin-impressum" /></F>
      <F label="Datenschutzerklärung" hint={HINT}><textarea rows={22} value={v.datenschutz} onChange={(e) => setV({ ...v, datenschutz: e.target.value })} data-testid="admin-datenschutz" /></F>
      <SaveBar onClick={() => onSave(v)} />
    </div>
  );
};
