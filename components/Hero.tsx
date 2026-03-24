import Link from 'next/link';

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Property, stays, events, and immersive media</p>
          <h1>Commercial-grade visuals that lift first impressions.</h1>
          <p>
            Pro Pixel Imagery helps real estate agents, Airbnb hosts, event brands, and
            property marketers present every space with clarity, polish, and premium impact.
          </p>
          <div className="button-row">
            <Link href="/contact" className="button button-primary">
              Request a quote
            </Link>
            <Link href="/services" className="button button-secondary">
              Explore services
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-frame">
            <div className="visual-block" />
            <div className="visual-grid">
              <div className="visual-block" />
              <div className="visual-block" />
            </div>
            <div className="visual-grid">
              <span className="visual-chip">Real Estate</span>
              <span className="visual-chip">Airbnb</span>
              <span className="visual-chip">Events</span>
              <span className="visual-chip">3D Tours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
