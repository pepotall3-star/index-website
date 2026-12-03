const WORDS = ["Weddings", "Couples", "Family", "Maternity", "The beauty of your story"];

const Row = () => (
  <div className="marq-row">
    {WORDS.map((w, i) => (
      <span key={i} className={i % 2 ? "marq-ital" : "marq-word"}>{w}<b aria-hidden="true">✦</b></span>
    ))}
  </div>
);

export const Marquee = () => (
  <div className="marq" aria-hidden="true" data-testid="marquee">
    <div className="marq-track"><Row /><Row /><Row /><Row /></div>
  </div>
);
