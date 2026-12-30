import { useState } from 'react';
import { ArrowRightIcon, InstagramIcon, WheatMark } from './Icons';

export default function Footer({ brandName, year, note, contact }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#top" className="footer-brand">
            <WheatMark />
            <span>{brandName}</span>
          </a>
          <p className="footer-about">
            Neighborhood artisan bakery milling heritage grains and baking naturally leavened bread, laminated pastries, and seasonal sweets each morning.
          </p>
          <a
            href="#contact"
            className="footer-social"
            aria-label="Follow Golden Crumb Bakery on Instagram"
          >
            <InstagramIcon />
            <span>@goldencrumbbakery</span>
          </a>
        </div>

        <div className="footer-links-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#menu">Daily Menu</a></li>
            <li><a href="#daily-bake">Oven Schedule</a></li>
            <li><a href="#story">Our Craft</a></li>
            <li><a href="#reviews">Neighborhood Reviews</a></li>
            <li><a href="#contact">Custom Cakes</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Find Us</h4>
          <p>{contact.addressLines[0]}<br />{contact.addressLines[1]}</p>
          <p className="footer-hours">
            Tue–Fri · 7 AM – 5 PM<br />
            Sat–Sun · 8 AM – 3 PM
          </p>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        </div>

        <div className="footer-newsletter-col">
          <h4>Weekend Bake Drop</h4>
          <p>Get a short Thursday note with seasonal loaves, tart flavors, and holiday pre-order windows.</p>
          {subscribed ? (
            <p className="newsletter-done">You&apos;re on the list — see you Thursday morning!</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                aria-label="Email address for weekly bake newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" aria-label="Subscribe to newsletter">
                <ArrowRightIcon />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {year} {brandName}. {note}</p>
          <p className="footer-micro">Small-batch · Naturally leavened · Baked on Maple Street</p>
        </div>
      </div>
    </footer>
  );
}
