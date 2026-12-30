import { BUSINESS } from '@/data/site';

// Until Resend is set up (lib/contact.js), a form that can't be delivered by the server opens the visitor's own email app with the request filled in
// (owner, December 30 2026). Both forms always try /api/contact first, so they go back to sending by themselves once the Resend key is in Vercel.
export const MAIL_TO = 'scheduling@qualityroofingspecialists.com';
export const MAIL_CC = 'qrs.hq.marketing@gmail.com';

export function mailRequest({ name, email, phone, service, message }) {
  const one = (v) => String(v || '').replace(/\s+/g, ' ').trim();
  const subject = `${BUSINESS.name} website request: ${one(name)}${service ? ` (${one(service)})` : ''}`;
  const body = [`Name: ${one(name)}`, `Phone: ${one(phone)}`, `Email: ${one(email)}`, `Service: ${one(service) || 'Not chosen'}`, '', String(message || '').trim()].join('\n');
  const e = encodeURIComponent;
  return { href: `mailto:${MAIL_TO}?cc=${MAIL_CC}&subject=${e(subject)}&body=${e(body.replace(/\n/g, '\r\n'))}`, text: `To: ${MAIL_TO}\nCc: ${MAIL_CC}\nSubject: ${subject}\n\n${body}` };
}
