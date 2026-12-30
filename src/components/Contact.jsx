import { useState } from 'react';
import { CheckCircleIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons';

function getOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 Sun, 1 Mon, 2 Tue ... 6 Sat
  const hour = now.getHours() + now.getMinutes() / 60;

  if (day === 1) {
    return { isOpen: false, label: 'Closed today · Opens Tue 7:00 AM' };
  }
  if (day === 0 || day === 6) {
    if (hour >= 8 && hour < 15) return { isOpen: true, label: 'Open now · Closes at 3:00 PM' };
    return { isOpen: false, label: hour < 8 ? 'Opens today at 8:00 AM' : 'Closed · Opens tomorrow' };
  }
  if (hour >= 7 && hour < 17) return { isOpen: true, label: 'Open now · Closes at 5:00 PM' };
  return { isOpen: false, label: hour < 7 ? 'Opens today at 7:00 AM' : 'Closed · Opens tomorrow 7:00 AM' };
}

export default function Contact({ contact, interiorImage }) {
  const status = getOpenStatus();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    date: '',
    occasion: 'Celebration Cake (8")',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      email: '',
      date: '',
      occasion: 'Celebration Cake (8")',
      message: '',
    });
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header-centered">
          <span className="kicker">Maple Street Storefront</span>
          <h2 id="contact-heading">Visit &amp; <em>Pre-Order</em></h2>
          <p className="section-intro">
            Drop by for morning coffee and warm loaves, or request a custom cake or catering box 48 hours ahead.
          </p>
        </div>

        <div className="contact-layout">
          <div className="visit-card">
            <div className="visit-photo-wrap">
              <img
                src={interiorImage}
                alt="Golden Crumb Bakery sunlit storefront counter with bread shelves and pastry display"
              />
              <span className={`store-status-badge ${status.isOpen ? 'open' : 'closed'}`}>
                <span className="status-dot" aria-hidden="true" />
                {status.label}
              </span>
            </div>

            <div className="visit-details">
              <div className="visit-row">
                <span className="visit-icon"><MapPinIcon /></span>
                <div>
                  <h3>Bakery Address</h3>
                  <p>
                    {contact.addressLines.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < contact.addressLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="visit-row">
                <span className="visit-icon"><ClockIcon /></span>
                <div>
                  <h3>Opening Hours</h3>
                  <ul className="hours-list">
                    {contact.hoursStructured.map((row) => (
                      <li key={row.days}>
                        <span>{row.days}</span>
                        <strong>{row.time}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="visit-row">
                <span className="visit-icon"><PhoneIcon /></span>
                <div>
                  <h3>Call or Email</h3>
                  <p>
                    <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                    <br />
                    <a href={`mailto:${contact.email}`} className="inline-icon-link">
                      <MailIcon /> {contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="inquiry-card">
            {submitted ? (
              <div className="inquiry-success">
                <div className="confirm-icon">
                  <CheckCircleIcon />
                </div>
                <span className="kicker">Request Received</span>
                <h3>We&apos;ll be in touch soon, {formState.name || 'friend'}.</h3>
                <p>
                  Our head pastry chef has received your inquiry for <strong>{formState.occasion}</strong>
                  {formState.date ? ` for ${formState.date}` : ''}. Expect a reply at{' '}
                  <strong>{formState.email}</strong> within one business day.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <span className="kicker">Special Orders</span>
                <h3>Custom Cakes &amp; Catering</h3>
                <p className="inquiry-intro">
                  Planning a birthday, brunch gathering, or office morning box? Tell us what you have in mind.
                </p>

                <form className="inquiry-form" onSubmit={handleSubmit}>
                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="inq-name">Your Name</label>
                      <input
                        id="inq-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Clara Bennett"
                        value={formState.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="inq-email">Email Address</label>
                      <input
                        id="inq-email"
                        name="email"
                        type="email"
                        required
                        placeholder="clara@example.com"
                        value={formState.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="inq-occasion">Order Type</label>
                      <select
                        id="inq-occasion"
                        name="occasion"
                        value={formState.occasion}
                        onChange={handleChange}
                      >
                        <option>Celebration Cake (8&quot;)</option>
                        <option>Morning Pastry Box (12 pcs)</option>
                        <option>Wholesale / Cafe Order</option>
                        <option>Wedding Dessert Table</option>
                      </select>
                    </div>
                    <div className="field-group">
                      <label htmlFor="inq-date">Preferred Pickup Date</label>
                      <input
                        id="inq-date"
                        name="date"
                        type="date"
                        value={formState.date}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="inq-message">Flavors &amp; Notes</label>
                    <textarea
                      id="inq-message"
                      name="message"
                      rows="4"
                      placeholder="Vanilla bean sponge with lemon curd, inscription idea, allergies, or guest count..."
                      value={formState.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Send Pre-Order Inquiry
                  </button>
                  <p className="form-hint">We typically respond within 24 hours, Tuesday–Sunday.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
