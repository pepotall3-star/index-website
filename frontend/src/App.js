import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/site/Header";
import { SideIndex } from "@/site/SideIndex";
import { Hero } from "@/site/Hero";
import { Marquee } from "@/site/Marquee";
import { Intro } from "@/site/Intro";
import { Chapter } from "@/site/Chapter";
import { About } from "@/site/About";
import { Contact } from "@/site/Contact";
import { Footer } from "@/site/Footer";
import { Lightbox } from "@/site/Lightbox";
import { CHAPTERS } from "@/site/content";

const useLenis = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    window.__lenis = lenis;
    let id = 0;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
};

function App() {
  useLenis();
  const [lb, setLb] = useState(null);
  const close = useCallback(() => setLb(null), []);
  const step = useCallback((d) => setLb((s) => s && ({ ...s, index: (s.index + d + s.chapter.images.length) % s.chapter.images.length })), []);
  return (
    <div className="site">
      <Header />
      <SideIndex />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        {CHAPTERS.map((c, i) => (
          <Chapter key={c.id} c={c} index={i} onOpen={(index) => setLb({ chapter: c, index })} />
        ))}
        <About />
        <Contact />
      </main>
      <Footer />
      <Lightbox state={lb} onClose={close} onStep={step} />
      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;
