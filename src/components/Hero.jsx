import { ArrowRightIcon, FlameIcon, StarIcon } from './Icons';

export default function Hero({ name, tagline, heroImage, highlights }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <img src={heroImage} alt="Freshly baked sourdough loaves and butter croissants in morning sunlight" />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow-row">
            <span className="status-pill">
              <span className="pulse-dot" aria-hidden="true" />
              Warm batch out daily at 8:00 AM
            </span>
            <span className="rating-pill" aria-label="4.9 out of 5 stars from over 420 local reviews">
              <StarIcon />
              <strong>4.9</strong>
              <span>(420+ reviews)</span>
            </span>
          </div>

          <h1 id="hero-heading">
            Honest bread,
            <br />
            <em>baked slow</em> every morning.
          </h1>
          <p className="hero-tagline">{tagline}</p>

          <div className="hero-cta-row">
            <a href="#menu" className="btn btn-primary btn-lg">
              Explore Daily Menu
              <ArrowRightIcon />
            </a>
            <a href="#contact" className="btn btn-glass btn-lg">
              Custom Cakes &amp; Hours
            </a>
          </div>
        </div>

        <aside className="hero-note-card" aria-label="Today's oven note">
          <div className="note-card-head">
            <FlameIcon />
            <span>From the Deck Oven</span>
          </div>
          <p className="note-card-title">Country Sourdough &amp; Cardamom Rolls</p>
          <p className="note-card-meta">Next hot tray pulls out around 1:00 PM — reserve ahead so you don&apos;t miss out.</p>
          <a href="#daily-bake" className="note-card-link">
            See bake schedule <ArrowRightIcon />
          </a>
        </aside>
      </div>

      <div className="hero-highlights">
        <div className="container hero-highlights-grid">
          {highlights.map((item) => (
            <div key={item.label} className="highlight-item">
              <span className="highlight-value">{item.value}</span>
              <span className="highlight-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
