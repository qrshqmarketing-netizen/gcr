'use client';

import Anchor from '@/components/Anchor';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESS, ESTIMATE, ESTIMATE_FLOW } from '@/data/site';
import { mailRequest } from '@/lib/mailRequest';
import Flip from './Flip';
import MailNext from './MailNext';

// The free consultation as four short steps (owner, December 21 2026: "click cta to a free consultation as an onboarding stepper form"), in a
// native <dialog> over the page (focus stays inside, Escape closes). Mounted once in app/layout.js; it opens for any click on a link to the
// estimate page or to #contact (plain left clicks only, so a new tab still works), and for the hero finder's 'estimate:open' event. Without
// JavaScript those links simply go to the estimate page and its form. The answers go to /api/contact as one message; like the contact form,
// it only says "sent" when the server says the email went out, and otherwise opens the visitor's email app with the request filled in (lib/mailRequest.js).
const F = ESTIMATE_FLOW;
const STEPS = ['Project', 'Details', 'Location', 'Contact'];
const EMPTY = { service: '', property: '', timing: '', details: '', place: '', callTime: '', reach: '', name: '', phone: '', email: '', website: '' };

// A service name, a ?service= value or a page address -> one of the step's choices
const serviceFor = (key) => (key ? F.services.find((s) => s.value === key || s.match.includes(key))?.value || '' : '');

export default function EstimateStepper({ icons = {} }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const [step, setStep] = useState(0);
  const [f, setF] = useState(EMPTY);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mail
  const [mail, setMail] = useState(null);
  const [dir, setDir] = useState(1);
  const set = (k, v) => {
    setF((x) => ({ ...x, [k]: v }));
    setError('');
  };

  const open = useCallback((service, note) => {
    const d = dialog.current;
    if (!d || d.open) return;
    const pick = serviceFor(service) || serviceFor(window.location.pathname);
    setF((x) => (status === 'sent' ? { ...EMPTY, service: pick } : { ...x, service: x.service || pick }));
    // A choice made on a service page's planner (the remodel floor plan, the addition's lot, the ADU finder, the kitchen and bathroom planners, the two paint pages, the window planner, the house check, the sign finder, the patio planner, the pattern planner, the roof planner, the siding check, the roof planner, the building planner) starts the notes; a newer one replaces it, typed notes stay
    if (note) {
      const line = note.slice(0, 130);
      setF((x) => ({ ...x, details: /^(Rooms|Addition|ADU|Kitchen|Bathroom|Walls|Paint|Windows|Retrofit|Foundation|Patio|Pavers|Solar|Siding|Roof|Building|Yard): .*/.test(x.details) ? x.details.replace(/^(Rooms|Addition|ADU|Kitchen|Bathroom|Walls|Paint|Windows|Retrofit|Foundation|Patio|Pavers|Solar|Siding|Roof|Building|Yard): .*/, () => line) : [line, x.details].filter(Boolean).join('\n') }));
    }
    if (status === 'sent' || status === 'mail') setStatus('idle');
    setError('');
    // A service already known skips the first question
    setStep((s) => (status === 'sent' ? (pick ? 1 : 0) : s === 0 && pick ? 1 : s));
    d.showModal();
    document.documentElement.classList.add('est-locked');
    setTimeout(() => heading.current?.focus({ preventScroll: true }), 0); // after showModal has focused the first control
  }, [status]);

  // Open from estimate links and #contact links, and from the hero finder
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.closest('.est')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const toEstimate = url.pathname === ESTIMATE.href;
      const toContact = url.hash === '#contact' && url.pathname === window.location.pathname;
      if (!toEstimate && !toContact) return;
      e.preventDefault();
      const q = url.searchParams;
      open(q.get('service'), [['rooms', 'Rooms'], ['addition', 'Addition'], ['adu', 'ADU'], ['kitchen', 'Kitchen'], ['bathroom', 'Bathroom'], ['walls', 'Walls'], ['paint', 'Paint'], ['windows', 'Windows'], ['retrofit', 'Retrofit'], ['foundation', 'Foundation'], ['patio', 'Patio'], ['pavers', 'Pavers'], ['solar', 'Solar'], ['siding', 'Siding'], ['roof', 'Roof'], ['building', 'Building'], ['yard', 'Yard'], ['pool', 'Pool']].filter(([k]) => q.get(k)).map(([k, name]) => `${name}: ${q.get(k)}`)[0]);
    };
    const onEvent = (e) => open(e.detail?.service);
    document.addEventListener('click', onClick);
    window.addEventListener('estimate:open', onEvent);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('estimate:open', onEvent);
    };
  }, [open]);

  // Move focus to the new step's heading, so screen readers announce it
  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus({ preventScroll: true });
  }, [step, status]);

  const close = () => dialog.current?.close();
  const onClose = () => document.documentElement.classList.remove('est-locked');

  function check(s) {
    if (s === 0 && !f.service) return 'Choose the kind of project.';
    if (s === 1 && !f.property) return 'Tell us what kind of property it is.';
    if (s === 1 && !f.timing) return 'Tell us when you would like to start.';
    if (s === 2 && f.place.trim().length < 3) return 'Enter the city or ZIP code of the property.';
    if (s === 3) {
      if (f.name.trim().length < 2) return 'Please enter your name.';
      const digits = f.phone.replace(/\D/g, '').length;
      if (digits < 10 || digits > 15) return 'Please enter your full phone number, including the area code.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return 'Please check your email address.';
    }
    return '';
  }

  const go = (to) => {
    setError('');
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  async function next(e) {
    e?.preventDefault();
    const problem = check(step);
    if (problem) return setError(problem);
    if (step < STEPS.length - 1) return go(step + 1);
    if (status === 'sending') return;
    setStatus('sending');
    const message = [
      `Project: ${f.service}`,
      `Property: ${f.property}`,
      `Timing: ${f.timing}`,
      `Where: ${f.place.trim()}`,
      f.callTime && `Best time to call: ${f.callTime}`,
      f.reach && `Preferred contact: ${f.reach}`,
      f.details.trim() && `Details: ${f.details.trim()}`,
      `Sent from the free consultation steps on ${window.location.pathname}`,
    ].filter(Boolean).join('\n');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.name, email: f.email, phone: f.phone, service: f.service, message, website: f.website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
    } catch {
      const m = mailRequest({ ...f, message });
      setMail(m);
      setStatus('mail');
      window.location.href = m.href;
    }
  }

  // Picking a project moves straight on
  const choose = (value) => {
    set('service', value);
    setError('');
    setDir(1);
    setStep(1);
  };

  const Pills = ({ name, options, label, required }) => (
    <fieldset className="est-pills">
      <legend>
        {label}
        {!required && <small> (optional)</small>}
      </legend>
      <div>
        {options.map((o) => (
          <label key={o} className={f[name] === o ? 'is-on' : ''}>
            <input type="radio" name={`est-${name}`} value={o} checked={f[name] === o} onChange={() => set(name, o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const done = status === 'sent';
  const titles = ['What can we help you with?', 'Tell us about the project', 'Where is the property?', 'How can we reach you?'];
  const leads = [
    'Choose the project that comes closest. You can add details next.',
    'A few answers help us send the right person and plan the visit.',
    'We visit every property before we price a job.',
    'We’ll call to arrange a time for your free consultation.',
  ];

  return (
    <dialog className="est" ref={dialog} aria-labelledby="est-title" onClose={onClose} onClick={(e) => e.target === dialog.current && close()}>
      <div className="est-panel">
        <aside className="est-side">
          <p className="est-kicker">Free consultation</p>
          <p className="est-side-title">
            Your project, <em>step by step.</em>
          </p>
          <ol className="est-steps">
            {STEPS.map((s, i) => (
              <li key={s} className={done || i < step ? 'is-done' : i === step ? 'is-now' : ''} aria-current={!done && i === step ? 'step' : undefined}>
                <span className="est-n" aria-hidden="true">{done || i < step ? '✓' : i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <ul className="est-promise">
            <li>Free, in-person consultation</li>
            <li>One project manager from start to finish</li>
            <li>Licensed, bonded and insured · CSLB #{BUSINESS.license}</li>
          </ul>
        </aside>

        <div className="est-main">
          <div className="est-top">
            <p className="est-count" aria-hidden={done}>{done ? 'All done' : `Step ${step + 1} of ${STEPS.length}`}</p>
            <button type="button" className="est-close" onClick={close} aria-label="Close the free consultation form">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="est-bar" aria-hidden="true">
            <i style={{ width: `${done ? 100 : ((step + 1) / STEPS.length) * 100}%` }} />
          </div>

          {done ? (
            <div className="est-body est-done" role="status">
              <h2 id="est-title" ref={heading} tabIndex={-1}>
                Thank you, {f.name.trim().split(' ')[0]}. <em>Your request is on its way.</em>
              </h2>
              <p>We’ll call you to arrange a time to visit and look at your {f.service.toLowerCase()} project. If it’s urgent, call us at <Anchor href={BUSINESS.tel}>{BUSINESS.phone}</Anchor>.</p>
              <button type="button" className="btn btn-dark" onClick={close}><Flip text="Close" /></button>
            </div>
          ) : status === 'mail' ? (
            <div className="est-body est-done" role="status">
              <h2 id="est-title" ref={heading} tabIndex={-1}>
                One more step: <em>send the email.</em>
              </h2>
              <MailNext mail={mail} />
            </div>
          ) : (
            <form className="est-body" onSubmit={next} noValidate key={step} data-dir={dir}>
              <h2 id="est-title" ref={heading} tabIndex={-1}>{titles[step]}</h2>
              <p className="est-lead">{leads[step]}</p>

              {step === 0 && (
                <div className="est-cards" role="group" aria-label="Project">
                  {F.services.map((s) => (
                    <button type="button" key={s.value} className={f.service === s.value ? 'is-on' : ''} aria-pressed={f.service === s.value} onClick={() => choose(s.value)}>
                      {icons[s.icon]}
                      <span>{s.value}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <>
                  <p className="est-picked">
                    {icons[F.services.find((s) => s.value === f.service)?.icon]}
                    <span>{f.service}</span>
                    <button type="button" onClick={() => go(0)}>Change</button>
                  </p>
                  <Pills name="property" label="What kind of property is it?" options={F.property} required />
                  <Pills name="timing" label="When would you like to start?" options={F.timing} required />
                  <label className="est-field">
                    <span>Anything we should know? <small>(optional)</small></span>
                    <textarea rows={3} maxLength={1500} placeholder="The rooms involved, what you’d like to change, anything that worries you…" value={f.details} onChange={(e) => set('details', e.target.value)} />
                  </label>
                </>
              )}

              {step === 2 && (
                <>
                  <label className="est-field">
                    <span>City or ZIP code</span>
                    <input autoComplete="postal-code" placeholder="For example 94063" value={f.place} maxLength={80} onChange={(e) => set('place', e.target.value)} />
                  </label>
                  <Pills name="callTime" label="When is the best time to call?" options={F.callTime} />
                  <Pills name="reach" label="How would you like us to reach you?" options={F.reach} />
                </>
              )}

              {step === 3 && (
                <>
                  <label className="est-field">
                    <span>Name</span>
                    <input autoComplete="name" placeholder="Jane Smith" value={f.name} maxLength={120} onChange={(e) => set('name', e.target.value)} />
                  </label>
                  <label className="est-field">
                    <span>Phone number</span>
                    <input type="tel" inputMode="tel" autoComplete="tel" placeholder="(650) 555-0123" value={f.phone} maxLength={40} onChange={(e) => set('phone', e.target.value)} />
                  </label>
                  <label className="est-field">
                    <span>Email</span>
                    <input type="email" inputMode="email" autoComplete="email" placeholder="jane@example.com" value={f.email} maxLength={200} onChange={(e) => set('email', e.target.value)} />
                  </label>
                  {/* Spam trap: hidden from people, bots fill it in and the server drops the request */}
                  <label className="sr-only" aria-hidden="true">
                    Leave this field empty
                    <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website', e.target.value)} />
                  </label>
                  <p className="est-note">
                    We use these details only to arrange your estimate. See our <Anchor href="/privacy-policy/">privacy policy</Anchor>.
                  </p>
                </>
              )}

              {error && <p className="est-error" role="alert">{error}</p>}

              {step > 0 && (
                <div className="est-nav">
                  <button type="button" className="est-back" onClick={() => go(step - 1)}><Flip text="Back" /></button>
                  <button type="submit" className="btn btn-dark" disabled={status === 'sending'}>
                    <Flip text={step < STEPS.length - 1 ? 'Continue' : status === 'sending' ? 'Sending…' : 'Request my free consultation'} />
                  </button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
