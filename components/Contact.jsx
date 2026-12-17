import Image from 'next/image';
import { BUSINESS, CONTACT, ESTIMATE, HOME, MENU, OFFICES } from '@/data/site';
import ContactForm from './ContactForm';
import { Logo, SocialIcon } from './icons';
import Flip from './Flip';

// Contact, as the reference's closing call to action: a full-width photo under a dark shade, the heading ("Interested? Get in touch") with
// the line, the three offices with their own numbers, the hours and the social profiles at the left, and the form on a white card at the right.
export function Contact() {
  return (
    <section className="contact" id="contact">
      <Image className="contact-bg" src={HOME.cta.image} alt="" fill sizes="100vw" quality={70} />
      <div className="contact-inner">
        <div className="container contact-grid">
          <div data-reveal>
            <p className="eyebrow light">{CONTACT.badge}</p>
            <h2 className="h2" data-split>{CONTACT.title}</h2>
            <p className="lead">{CONTACT.text}</p>
            <dl className="details">
              {OFFICES.map((o) => (
                <div key={o.name}>
                  <dt>{o.name}</dt>
                  <dd>
                    {o.street}, {o.city}, {o.region} {o.zip}
                    <br />
                    <a href={o.tel}>{o.phone}</a>
                  </dd>
                </div>
              ))}
              <div>
                <dt>Hours</dt>
                <dd>
                  {BUSINESS.hours.map((h) => (
                    <span key={h.days}>
                      {h.days}: {h.time}
                      <br />
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <p className="follow">Follow us</p>
            <ul className="social light">
              {BUSINESS.social.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.name}>
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// The footer (December 11 2026 design, after formed.framer.media): black, split by hairlines into columns: the logo with a line about the
// company, the social links and the estimate button; the main menu groups as large links; the contact lines and hours; then the pages of each
// group and the small print. "Golden City" runs across the very bottom in huge letters that rise one by one as the footer scrolls in.
export function Footer({ year }) {
  const groups = MENU.filter((g) => g.items);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" aria-label={`${BUSINESS.name}, home`}>
              <Logo className="logo-lg" />
            </a>
            <p>{HOME.footer}</p>
            <ul className="social">
              {BUSINESS.social.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.name}>
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-light" href={ESTIMATE.href}>
              <Flip text="Get a free estimate" />
            </a>
          </div>
          <nav className="footer-big" aria-label="Footer">
            <ul>
              {MENU.map((g) => (
                <li key={g.label}>
                  <a href={g.href}>{g.label}</a>
                </li>
              ))}
              <li>
                <a href="/blogs/">Blog</a>
              </li>
            </ul>
          </nav>
          <div className="footer-side">
            <div>
              <h2>Contact</h2>
              <ul>
                <li>
                  <a href={BUSINESS.tel}>{BUSINESS.phone}</a>
                </li>
                {OFFICES.map((o) => (
                  <li key={o.name}>
                    {o.street}, {o.city}, {o.region} {o.zip}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Hours</h2>
              <ul>
                {BUSINESS.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-cols">
          {groups.map((g) => (
            <nav key={g.label} aria-label={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>
            © {year} {BUSINESS.legalName} All rights reserved.
          </p>
          <p>
            CSLB License #{BUSINESS.license}: {BUSINESS.licenseClasses}
          </p>
          <p>
            <a href="/privacy-policy/">Privacy policy</a> · <a href="/contact-us/">Contact us</a>
          </p>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true" data-word-reveal>
        {'Golden City'.split('').map((c, i) => (
          <span key={i} style={{ '--c': i }}>
            {c === ' ' ? '\u00a0' : c}
          </span>
        ))}
      </p>
    </footer>
  );
}
