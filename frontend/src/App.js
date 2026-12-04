import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/site/Header";
import { Footer } from "@/site/Footer";
import { RouteScroll } from "@/site/nav";
import Home from "@/pages/Home";
import Portfolio from "@/pages/Portfolio";
import PortfolioCategory from "@/pages/PortfolioCategory";
import Leistungen from "@/pages/Leistungen";
import Admin from "@/pages/Admin";
import UeberUns from "@/pages/UeberUns";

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
  return (
    <BrowserRouter>
      <div className="site">
        <RouteScroll />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<PortfolioCategory />} />
            <Route path="/portfolio/:slug/:story" element={<PortfolioCategory />} />
            <Route path="/leistungen" element={<Leistungen />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/sign-up/*" element={<Admin mode="signup" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="bottom-center" />
      </div>
    </BrowserRouter>
  );
}

export default App;
