import { useEffect, useState } from "react";
import { ALL_DEFAULTS } from "./defaults";

const API = process.env.REACT_APP_BACKEND_URL;
let cache = null;

// One request for all saved content, shared by every section.
const loadAll = () => {
  if (!cache) {
    cache = fetch(`${API}/api/content`)
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}));
  }
  return cache;
};

export const invalidateContent = () => { cache = null; };

const merge = (defaults, saved) => (saved && typeof saved === "object" ? { ...defaults, ...saved } : defaults);

// Returns saved content merged over built-in defaults; defaults on any failure.
export const useContent = (key) => {
  const defaults = ALL_DEFAULTS[key];
  const [data, setData] = useState(defaults);
  useEffect(() => {
    let off = false;
    loadAll().then((all) => { if (!off) setData(merge(defaults, all?.[key])); });
    return () => { off = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return data;
};

export const list = (v) => (Array.isArray(v) ? v : []);

// True once saved content has been fetched (or the fetch failed).
export const useContentReady = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let off = false;
    loadAll().then(() => { if (!off) setReady(true); });
    return () => { off = true; };
  }, []);
  return ready;
};
