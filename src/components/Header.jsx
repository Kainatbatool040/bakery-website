import { useState, useEffect } from 'react';
import { BagIcon, CloseIcon, MenuIcon, WheatMark } from './Icons';

const NAV_ITEMS = [
  { href: '#menu', label: 'Menu' },
  { href: '#daily-bake', label: 'Daily Bake' },
  { href: '#story', label: 'Our Story' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Visit' },
];

export default function Header({ brandName, announcement, cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {announcement && (
        <div className="announcement-bar" role="region" aria-label="Bakery announcement">
          <p>{announcement}</p>
        </div>
      )}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand" onClick={() => setMobileOpen(false)}>
            <WheatMark className="brand-mark" />
            <span className="brand-text">
              <span className="brand-name">{brandName}</span>
              <span className="brand-sub">Bakery &amp; Cafe · Est. 2018</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-btn"
              onClick={onOpenCart}
              aria-label={`Open order bag (${cartCount} items)`}
            >
              <BagIcon />
              <span className="bag-label">Bag</span>
              <span className={`bag-badge ${cartCount > 0 ? 'has-items' : ''}`}>
                {cartCount}
              </span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-nav ${mobileOpen ? 'open' : ''}`}
          aria-label="Mobile navigation"
        >
          <ul className="mobile-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
