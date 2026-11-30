/**
 * Home hero background: a grey wall with soft window-light shadows and overlay grain.
 * Styles live in strata.css (.hero-bg*).
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="hero-bg">
      <div className="hero-bg__wall" />
      <div className="hero-bg__shades">
        <div className="hero-bg__shade-a absolute inset-[-4%]" />
        <div className="hero-bg__shade-b absolute inset-[-4%]" />
        <div className="hero-bg__shade-c absolute inset-0" />
      </div>
      <div className="hero-bg__grain" />
    </div>
  );
}
