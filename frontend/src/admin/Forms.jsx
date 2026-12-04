import { useState } from "react";
import { toast } from "sonner";
import { ChevronDown, ChevronUp, RotateCcw } from "lucide-react";

const tid = (path) => `admin-field-${path.replace(/[^a-z0-9]+/gi, "-")}`;
const isEmpty = (v) => v === undefined || v === null || String(v).trim() === "";

const blank = (fields) => Object.fromEntries(fields.filter(([, , t]) => t !== "#").map(([f, , t]) => [f, t === "list" ? [] : ""]));

const move = (arr, i, d) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

// Returns the paths and labels of empty required fields (all text and image fields unless marked optional).
const missing = (fields, value, path, prefix = "") => fields.flatMap(([f, label, type, opts = {}]) => {
  if (type === "#" || type === "num" || opts.optional) return [];
  const p = `${path}-${f}`;
  if (type === "list") return (Array.isArray(value?.[f]) ? value[f] : []).flatMap((row, i) => missing(opts.fields, row, `${p}-${i}`, `${prefix}${label} ${i + 1} › `));
  return isEmpty(value?.[f]) ? [{ path: p, label: `${prefix}${label}` }] : [];
});

const ResetBtn = ({ onClick, path }) => (
  <button type="button" className="adm-reset" onClick={onClick} data-testid={`${tid(path)}-reset`} title="Auf ursprünglichen Stand zurücksetzen">
    <RotateCcw size={13} /> Original
  </button>
);

const ListField = ({ label, opts, value, onChange, path, errors, onReset }) => {
  const rows = Array.isArray(value) ? value : [];
  const set = (i, v) => onChange(rows.map((x, j) => (j === i ? v : x)));
  return (
    <fieldset className="adm-list" data-testid={tid(path)}>
      <legend>{label}{onReset && <ResetBtn onClick={onReset} path={path} />}</legend>
      {rows.map((row, i) => (
        <div className="adm-item" key={i}>
          <div className="adm-item-head">
            <b>{(opts.title && row?.[opts.title]) || `Eintrag ${i + 1}`}</b>
            <span>
              <button type="button" onClick={() => onChange(move(rows, i, -1))} aria-label="Nach oben" data-testid={`${tid(path)}-${i}-up`}><ChevronUp size={16} /></button>
              <button type="button" onClick={() => onChange(move(rows, i, 1))} aria-label="Nach unten" data-testid={`${tid(path)}-${i}-down`}><ChevronDown size={16} /></button>
              {!opts.fixed && <button type="button" className="adm-x" onClick={() => onChange(rows.filter((_, j) => j !== i))} data-testid={`${tid(path)}-${i}-remove`}>Entfernen</button>}
            </span>
          </div>
          <Fields fields={opts.fields} value={row || {}} onChange={(v) => set(i, v)} path={`${path}-${i}`} errors={errors} />
        </div>
      ))}
      {!opts.fixed && <button type="button" className="text-btn" onClick={() => onChange([...rows, blank(opts.fields)])} data-testid={`${tid(path)}-add`}>+ Eintrag hinzufügen</button>}
    </fieldset>
  );
};

const Field = ({ def, value, onChange, path, errors, onReset }) => {
  const [, label, type, opts = {}] = def;
  if (type === "#") return <h2>{label}</h2>;
  if (type === "list") return <ListField label={label} opts={opts} value={value} onChange={onChange} path={path} errors={errors} onReset={onReset} />;
  const bad = errors.has(path);
  const common = {
    value: value ?? "", "aria-invalid": bad, className: bad ? "adm-bad" : undefined, "data-testid": tid(path),
    onChange: (e) => onChange(type === "num" ? Number(e.target.value) : e.target.value),
  };
  return (
    <label className="adm-field">
      <span>{label}{!opts.optional && type !== "num" && " *"}{onReset && <ResetBtn onClick={onReset} path={path} />}</span>
      {type === "area" ? <textarea rows={opts.rows || 3} {...common} />
        : type === "img" ? (
          <span className="adm-img">
            {value && <img src={value} alt="" />}
            <input {...common} placeholder="/photos/…" />
          </span>
        ) : <input type={type === "num" ? "number" : "text"} min={0} {...common} />}
      {bad && <em className="adm-err" data-testid={`${tid(path)}-error`}>Pflichtfeld – bitte ausfüllen.</em>}
      {opts.hint && <small>{opts.hint}</small>}
    </label>
  );
};

export const Fields = ({ fields, value, onChange, path, errors, defaults }) => fields.map((def, i) => {
  const f = def[0];
  const canReset = defaults && def[2] !== "#" && JSON.stringify(value[f]) !== JSON.stringify(defaults[f]);
  return (
    <Field key={`${f}-${i}`} def={def} value={value[f]} path={`${path}-${f}`} errors={errors}
      onChange={(v) => onChange({ ...value, [f]: v })}
      onReset={canReset ? () => onChange({ ...value, [f]: defaults[f] }) : null} />
  );
});

export const ContentForm = ({ fields, value, defaults, onSave, name }) => {
  const [v, setV] = useState(value);
  const [errors, setErrors] = useState(new Set());
  const save = () => {
    const miss = missing(fields, v, name);
    setErrors(new Set(miss.map((m) => m.path)));
    if (miss.length) {
      const names = miss.slice(0, 3).map((m) => `„${m.label}“`).join(", ");
      toast.error(`Bitte füllt alle Pflichtfelder aus: ${names}${miss.length > 3 ? ` und ${miss.length - 3} weitere` : ""}. Nichts wurde gespeichert.`);
      return;
    }
    onSave(v);
  };
  const resetAll = () => {
    if (window.confirm("Den gesamten Bereich auf den ursprünglichen Stand zurücksetzen? Die Änderung wird erst mit „Speichern“ übernommen.")) setV(defaults);
  };
  return (
    <div className="adm-form">
      <p className="adm-note">Felder mit * sind Pflichtfelder. „Original“ setzt ein Feld auf den ursprünglichen Stand zurück; übernommen wird es erst mit „Speichern“.</p>
      <Fields fields={fields} value={v} onChange={setV} path={name} errors={errors} defaults={defaults} />
      <div className="adm-actions">
        <button className="btn btn-dark adm-save" onClick={save} data-testid="admin-save-button"><span>Speichern</span></button>
        <button type="button" className="text-btn" onClick={resetAll} data-testid="admin-reset-all-button">Ganzen Bereich zurücksetzen</button>
      </div>
    </div>
  );
};
