import { Included, Offers, ServicesHero } from "../services/Intro";
import { Closing, CompleteGallery, Experience, Process, Wedding } from "../services/Sections";
import { usePageMeta } from "../site/nav";

export default function Leistungen() {
  usePageMeta(
    "Preise & Leistungen – poetryofmoments Fotografie Dresden",
    "Preise und Pakete f\u00fcr Paar-, Familien- und Schwangerschaftsshootings ab 230 \u20ac sowie Hochzeitsbegleitungen ab 1.090 \u20ac. Fotografenpaar aus Dresden."
  );
  return (
    <>
      <ServicesHero />
      <Included />
      <Offers />
      <Experience />
      <CompleteGallery />
      <Wedding />
      <Process />
      <Closing />
    </>
  );
}
