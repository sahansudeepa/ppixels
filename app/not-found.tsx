import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <section className="section">
        <div className="container narrow-stack center-text">
          <p className="eyebrow">404</p>
          <h1>This page could not be found</h1>
          <p className="muted-text">
            The link may be outdated, or the page has not been created yet.
          </p>
          <div className="button-row center-actions">
            <Link href="/" className="button button-primary">
              Go home
            </Link>
            <Link href="/services" className="button button-secondary">
              View services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
