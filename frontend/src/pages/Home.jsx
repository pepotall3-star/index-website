import { Hero } from "../site/Hero";
import { Marquee } from "../site/Marquee";
import { Intro } from "../site/Intro";
import { PortfolioTeaser, ServicesTeaser } from "../site/Teasers";
import { About } from "../site/About";
import { Contact } from "../site/Contact";
import { SideIndex } from "../site/SideIndex";
import { usePageMeta } from "../site/nav";

export default function Home() {
  usePageMeta(
    "poetryofmoments – Hochzeits- & Familienfotografie aus Dresden",
    "poetryofmoments: Fine-Art-Fotografie f\u00fcr Hochzeiten, Paare, Familien und Schwangerschaft aus Dresden. The beauty of your story."
  );
  return (
    <>
      <SideIndex />
      <Hero />
      <Marquee />
      <Intro />
      <PortfolioTeaser />
      <ServicesTeaser />
      <About />
      <Contact />
    </>
  );
}
