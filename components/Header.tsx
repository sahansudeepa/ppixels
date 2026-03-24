import Link from 'next/link';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/areas-we-service', label: 'Locations' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">PP</span>
          <span>Pro Pixel Imagery</span>
        </Link>

        <nav className="nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="button button-secondary">
          Book now
        </Link>
      </div>
    </header>
  );
}
