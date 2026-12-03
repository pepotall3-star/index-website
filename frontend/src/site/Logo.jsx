export const LogoMark = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-mark">
    <path d="M14 54V30a18 18 0 0 1 36 0v24" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M23 54V31a9 9 0 0 1 18 0v23" fill="none" stroke="currentColor" strokeWidth="2.2" opacity=".6" />
    <circle cx="32" cy="7" r="2.8" fill="currentColor" />
  </svg>
);

export const Logo = ({ onClick }) => (
  <button type="button" className="logo" onClick={onClick} data-testid="header-logo" aria-label="poetryofmoments – zum Start">
    <LogoMark />
    <span className="logo-word">poetryofmoments</span>
  </button>
);
