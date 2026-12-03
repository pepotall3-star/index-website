import { useEffect, useState } from "react";
import { NAV, goTo } from "./content";

export const SideIndex = () => {
  const [on, setOn] = useState("start");
  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (es) => { es.forEach((e) => { if (e.isIntersecting) setOn(e.target.id); }); },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="side-index" aria-label="Seitenindex" data-testid="side-index">
      {NAV.map(([id, label]) => (
        <button key={id} className={on === id ? "on" : ""} onClick={() => goTo(id)} data-testid={`side-index-${id}`}>
          <span>{label}</span><i />
        </button>
      ))}
    </nav>
  );
};
