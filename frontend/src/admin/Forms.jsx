import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const tid = (path) => `admin-field-${path.replace(/[^a-z0-9]+/gi, "-")}`;

const blank = (fields) => Object.fromEntries(fields.filter(([, , t]) => t !== "#").map(([f, , t]) => [f, t === "list" ? [] : ""]));

const move = (arr, i, d) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

const ListField = ({ label, opts, value, onChange, path }) => {
  const rows = Array.isArray(value) ? value : [];
  const set = (i, v) => onChange(rows.map((x, j) => (j === i ? v : x)));
  return (
    <fieldset className="adm-list" data-testid={tid(path)}>
      <legend>{label}</legend>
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
          <Fields fields={opts.fields} value={row || {}} onChange={(v) => set(i, v)} path={`${path}-${i}`} />
        </div>
      ))}
      {!opts.fixed && <button type="button" className="text-btn" onClick={() => onChange([...rows, blank(opts.fields)])} data-testid={`${tid(path)}-add`}>+ Eintrag hinzufügen</button>}
    </fieldset>
  );
};

const Field = ({ def, value, onChange, path }) => {
  const [f, label, type, opts = {}] = def;
  if (type === "#") return <h2>{label}</h2>;
  if (type === "list") return <ListField label={label} opts={opts} value={value} onChange={onChange} path={path} />;
  const common = { value: value ?? "", onChange: (e) => onChange(type === "num" ? Number(e.target.value) : e.target.value), "data-testid": tid(path) };
  return (
    <label className="adm-field">
      <span>{label}</span>
      {type === "area" ? <textarea rows={opts.rows || 3} {...common} />
        : type === "img" ? (
          <span className="adm-img">
            {value && <img src={value} alt="" />}
            <input {...common} placeholder="/photos/…" />
          </span>
        ) : <input type={type === "num" ? "number" : "text"} min={0} {...common} />}
      {opts.hint && <small>{opts.hint}</small>}
    </label>
  );
};

export const Fields = ({ fields, value, onChange, path }) => fields.map((def, i) => (
  <Field key={`${def[0]}-${i}`} def={def} value={value[def[0]]} path={`${path}-${def[0]}`}
    onChange={(v) => onChange({ ...value, [def[0]]: v })} />
));

export const ContentForm = ({ fields, value, onSave, name }) => {
  const [v, setV] = useState(value);
  return (
    <div className="adm-form">
      <Fields fields={fields} value={v} onChange={setV} path={name} />
      <button className="btn btn-dark adm-save" onClick={() => onSave(v)} data-testid="admin-save-button"><span>Speichern</span></button>
    </div>
  );
};
