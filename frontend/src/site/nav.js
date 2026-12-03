import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { goTo } from "./content";

const toTop = () => {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
};

export const useGo = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (target) => {
    const [path, hash] = target.split("#");
    const p = path || "/";
    if (p === pathname) {
      if (hash) goTo(hash);
      else if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate(target);
  };
};

export const RouteScroll = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const id = hash.slice(1);
    if (!id) { toTop(); return undefined; }
    const t = setTimeout(() => goTo(id), 250);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
};

export const usePageMeta = (title, description) => {
  useEffect(() => {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m && description) m.setAttribute("content", description);
  }, [title, description]);
};
