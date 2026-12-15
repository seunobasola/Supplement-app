export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <p className="brand">
          <span className="brand__pill" aria-hidden="true" />
          <span className="brand__name">Supplement-app</span>
        </p>
        <p className="brand__tagline">Your routine, the old-school way: simple, clear, and private.</p>
      </div>
      <div className="sunset-stripes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </header>
  );
}
