// Swirl symbol from the original logo (transparent PNG used as mask, so CSS sets the colour).
export const LogoMark = () => <span className="logo-mark" aria-hidden="true" />;

export const Logo = ({ onClick, className = "", testId = "header-logo" }) => (
  <a href="/" className={`logo ${className}`} data-testid={testId} aria-label="poetryofmoments – zur Startseite"
    onClick={(e) => { e.preventDefault(); onClick?.(); }}>
    <LogoMark />
    <span className="logo-word">poetryofmoments</span>
  </a>
);
