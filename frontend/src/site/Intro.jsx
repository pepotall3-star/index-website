import { MaskLines, Reveal } from "./Motion";
import { CHAPTERS } from "./content";
import { useGo } from "./nav";

export const Intro = () => {
  const go = useGo();
  return (
  <section className="intro sec-ivory" data-testid="intro-section">
    <div className="wrap intro-grid">
      <Reveal className="intro-side">
        <span className="eyebrow">Prolog</span>
        <ul className="intro-index">
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <button onClick={() => go(`/portfolio/${c.slug}`)} data-testid={`intro-chapter-${c.id}`}>
                <span>{c.roman}</span>{c.de}
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      <div className="intro-main">
        <MaskLines as="p" className="intro-verse" testId="intro-verse"
          lines={["Zwischen zwei Atemzügen", "liegt oft das Schönste.", <em key="e">Wir sind da, um es zu finden.</em>]} />
        <Reveal delay={0.2}>
          <p className="intro-sub">Fotografie für Liebe, Familie und Erinnerungen, die ihr euer Leben lang wieder anschauen werdet.</p>
        </Reveal>
      </div>
    </div>
  </section>
  );
};
