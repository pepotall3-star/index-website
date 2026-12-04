import { useEffect, useState } from "react";

const API = process.env.REACT_APP_BACKEND_URL;

// Returns saved content merged over built-in defaults; defaults on any failure.
export const useContent = (key, defaults) => {
  const [data, setData] = useState(defaults);
  useEffect(() => {
    let off = false;
    fetch(`${API}/api/content/${key}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (!off && j?.data && typeof j.data === "object") setData({ ...defaults, ...j.data }); })
      .catch(() => {});
    return () => { off = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return data;
};
