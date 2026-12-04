import { MaskLines, Reveal } from "./Motion";
import { CHAPTERS } from "./content";
import { useGo } from "./nav";
import { useContent } from "./useContent";

export const Intro = () => {
  const go = useGo();
  const t = useContent("home");
  return (
  <section className="intro sec-ivory" data-testid="intro-section">
    <div className="wrap intro-grid">
      <Reveal className="intro-side">
        <span className="eyebrow">{t.intro_eyebrow}</span>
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
          lines={[t.intro_verse_1, t.intro_verse_2, <em key="e">{t.intro_verse_3}</em>]} />
        <Reveal delay={0.2}>
          <p className="intro-sub">{t.intro_sub}</p>
        </Reveal>
      </div>
    </div>
  </section>
  );
};
