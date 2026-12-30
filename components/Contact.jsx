import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import { BUSINESS, CONTACT, ESTIMATE, HOME, MENU, OFFICES, REVIEWS } from '@/data/site';
import ContactForm from './ContactForm';
import { Logo, SocialIcon } from './icons';
import Flip from './Flip';
import RemodelIcon from './RemodelIcon';
import Accent from './Accent';

// The review beside the form (owner, December 29 2026: "a testimonial instead of the addresses"): the one closest to the page, word for word from REVIEWS
const QUOTE = [[/kitchen|bathroom/, 'Aubrie Beasley'], [/roof/, 'Gray Brooks']];
const quoteFor = (path = '/') => REVIEWS.items.find((r) => r.name === (QUOTE.find(([re]) => re.test(path))?.[1] ?? 'Violet Vivao'));

// Contact, as the reference's closing call to action: a full-width photo under a dark shade, the heading with a client's review at the left and the form on a
// white card at the right. The offices, hours and social profiles are in the footer right below.
export function Contact({ path }) {
  const r = quoteFor(path);
  return (
    <section className="contact" id="contact">
      <Image className="contact-bg" src={HOME.cta.image} alt={altOf(HOME.cta.image)} fill sizes="100vw" quality={70} />
      <div className="contact-inner">
        <div className="container contact-grid">
          <div data-reveal>
            <p className="eyebrow light">{CONTACT.badge}</p>
            <h2 className="h2" data-ghost="Contact" data-split><Accent text={CONTACT.title} accent={CONTACT.accent} /></h2>
            <p className="lead">{CONTACT.text}</p>
            <figure className="ct-quote">
              <RemodelIcon name="quotes" />
              <blockquote><p>{r.text}</p></blockquote>
              <figcaption><b>{r.name}</b>Google review</figcaption>
            </figure>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// The three offices as cards: the city, the address on its own lines, the office's own number and directions
export function Offices() {
  return (
    <ul className="ft-offices">
      {OFFICES.map((o) => {
        const where = `${o.street}, ${o.city}, ${o.region} ${o.zip}`;
        return (
          <li key={o.name}>
            <h3>{o.city}</h3>
            <address>{o.street}<br />{o.city}, {o.region} {o.zip}</address>
            <p>
              <Anchor href={o.tel}>{o.phone}</Anchor>
              <Anchor href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(where)}`} target="_blank" rel="noopener" aria-label={`Directions to our ${o.city} office`}>Directions</Anchor>
            </p>
          </li>
        );
      })}
    </ul>
  );
}

// The footer (December 11 2026 design, after formed.framer.media): black, split by hairlines into columns: the logo with a line about the
// company, the social links and the estimate button; the main menu groups as large links; the contact lines and hours; then the pages of each
// group, the small print and, last, the full name in large letters that rise one by one (owner, December 29 2026: "below the copyright").
const NAME = BUSINESS.name.split(' ').map((text, i, all) => ({ text, at: all.slice(0, i).join('').length }));
export function Footer({ year }) {
  const groups = MENU.filter((g) => g.items);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Anchor href="/" aria-label={`${BUSINESS.name}, home`}>
              <Logo className="logo-lg" />
            </Anchor>
            <p>{HOME.footer}</p>
            <ul className="social">
              {BUSINESS.social.map((s) => (
                <li key={s.name}>
                  <Anchor href={s.href} target="_blank" rel="noopener" aria-label={s.name}>
                    <SocialIcon name={s.name} />
                  </Anchor>
                </li>
              ))}
            </ul>
            <Anchor className="btn btn-light" href={ESTIMATE.href}>
              <Flip text="Free Consultation" />
            </Anchor>
          </div>
          <nav className="footer-big" aria-label="Footer">
            <ul>
              {MENU.map((g) => (
                <li key={g.label}>
                  <Anchor href={g.href}>{g.label}</Anchor>
                </li>
              ))}
              <li>
                <Anchor href="/gallery/">Gallery</Anchor>
              </li>
              <li>
                <Anchor href="/blogs/">Blog</Anchor>
              </li>
            </ul>
          </nav>
          <div className="footer-side">
            <div>
              <h2>Call us</h2>
              <ul><li><Anchor href={BUSINESS.tel}>{BUSINESS.phone}</Anchor></li></ul>
            </div>
            <div>
              <h2>Hours</h2>
              <ul>
                {BUSINESS.hours.map((h) => <li key={h.days} className="ft-hours"><span>{h.days}</span><span>{h.time}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-where">
          <h2>Our offices</h2>
          <Offices />
        </div>
        <div className="footer-cols">
          {groups.map((g) => (
            <nav key={g.label} aria-label={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.items.map((item) => (
                  <li key={item.href}>
                    <Anchor href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}>
                      {item.label}
                    </Anchor>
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
            <Anchor href="/privacy-policy/">Privacy policy</Anchor> · <Anchor href="/contact-us/">Contact us</Anchor> · <Anchor href="/mcp/">Connect your AI assistant</Anchor>
          </p>
        </div>
      </div>
      <p className="footer-name" aria-hidden="true" data-word-reveal>
        {NAME.map((w) => (
          <span key={w.text}>{[...w.text].map((c, i) => <span key={i} style={{ '--c': w.at + i }}>{c}</span>)}</span>
        ))}
      </p>
    </footer>
  );
}
