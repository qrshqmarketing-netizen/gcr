'use client';

import Anchor from '@/components/Anchor';
import { useEffect, useState } from 'react';
import { BUSINESS, CONTACT, SERVICES } from '@/data/site';
import { mailRequest } from '@/lib/mailRequest';
import Flip from './Flip';
import MailNext from './MailNext';

// The contact form. It posts to /api/contact, which emails the request to the office when email delivery is set up (see that route). If
// the request can't be delivered, the visitor's email app opens with it filled in (lib/mailRequest.js): it never claims a message was sent when it wasn't.
export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', service: '', message: '', website: '' });
  const [state, setState] = useState({ status: 'idle', error: '' });
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

  // The home hero's finder opens this page with ?service=…&area=…: fill those in (only a listed service, and the area as the start of the message)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const service = q.get('service') || SERVICES.items.find(item => item.href === window.location.pathname)?.title;
    const area = (q.get('area') || '').slice(0, 60);
    if (!service && !area) return;
    setF((v) => ({
      ...v,
      service: CONTACT.services.includes(service) ? service : v.service,
      message: area && !v.message ? `The property is in ${area}. ` : v.message,
    }));
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    if (f.name.trim().length < 2) return setState({ status: 'idle', error: 'Please enter your name.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setState({ status: 'idle', error: 'Please check your email address.' });
    const digits = f.phone.replace(/\D/g, '').length;
    if (digits < 10 || digits > 15) return setState({ status: 'idle', error: 'Please enter your full phone number, including the area code.' });
    if (f.message.trim().length < 5) return setState({ status: 'idle', error: 'Please tell us a little about your project.' });
    setState({ status: 'sending', error: '' });
    try {
      const res = await fetch('/api/contact/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      if (!res.ok) throw new Error(String(res.status));
      setState({ status: 'sent', error: '' });
    } catch {
      const mail = mailRequest(f);
      setState({ status: 'mail', error: '', mail });
      window.location.href = mail.href;
    }
  }

  if (state.status === 'sent')
    return (
      <div className="form form-done" role="status">
        <h3>Thank you. Your message is on its way.</h3>
        <p>We will get back to you about your project. If it is urgent, call us at <Anchor href={BUSINESS.tel}>{BUSINESS.phone}</Anchor>.</p>
      </div>
    );

  if (state.status === 'mail')
    return (
      <div className="form form-done" role="status">
        <h3>One more step: send the email.</h3>
        <MailNext mail={state.mail} />
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        <span>Name<b aria-hidden="true">*</b></span>
        <input name="name" autoComplete="name" placeholder="Jane Smith" required value={f.name} onChange={set('name')} />
      </label>
      <label>
        <span>Email<b aria-hidden="true">*</b></span>
        <input name="email" type="email" inputMode="email" autoComplete="email" placeholder="jane@example.com" required value={f.email} onChange={set('email')} />
      </label>
      <label>
        <span>Phone number<b aria-hidden="true">*</b></span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(650) 555-0123" required value={f.phone} onChange={set('phone')} />
      </label>
      <label>
        <span>Service</span>
        <select name="service" value={f.service} onChange={set('service')}>
          <option value="">Choose a service</option>
          {CONTACT.services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Message<b aria-hidden="true">*</b></span>
        <textarea name="message" rows={5} placeholder="We’re in San Jose and want to…" required value={f.message} onChange={set('message')} />
      </label>
      {/* Spam trap: hidden from people, bots fill it in and the server drops the request */}
      <label className="sr-only" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button type="submit" disabled={state.status === 'sending'}>
        <Flip text={state.status === 'sending' ? 'Sending…' : 'Send message'} />
      </button>
    </form>
  );
}
