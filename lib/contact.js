import { BUSINESS } from '@/data/site';

// Checks a request and emails it to the office through Resend (https://resend.com): used by the contact form (app/api/contact/route.js) and by AI
// assistants (request_consultation in lib/mcpTools.js). Needs two environment variables (in Vercel, never in the code):
//   RESEND_API_KEY     the Resend API key
//   CONTACT_TO_EMAIL   where requests go (one address, or several separated by commas)
//   CONTACT_FROM_EMAIL optional: the sender, an address on a domain verified in Resend (default: onboarding@resend.dev, Resend's test sender)
// Until they are set it answers 'not-configured': never tell anyone a message was delivered unless `ok` is true.

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// A small in-memory limit per server instance: 5 requests per 10 minutes from one address
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const STATUS = { invalid: 400, 'too-many': 429, 'not-configured': 503, delivery: 502 };
const no = (error) => ({ ok: false, error, status: STATUS[error] });

export async function sendRequest(body, ip, from = 'Website request') {
  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    service: clean(body.service, 80),
    message: String(body.message ?? '').trim().slice(0, 4000),
  };
  const digits = lead.phone.replace(/\D/g, '').length;
  if (lead.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email) || digits < 10 || digits > 15 || lead.message.length < 5) return no('invalid');
  if (limited(ip || 'unknown')) return no('too-many');

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!key || !to.length) return no('not-configured');

  const rows = [['Name', lead.name], ['Email', lead.email], ['Phone', lead.phone], ['Service', lead.service || 'Not chosen'], ['Message', lead.message]];
  const html = `<table cellpadding="6" style="font:15px/1.5 sans-serif">${rows.map(([k, v]) => `<tr><td valign="top"><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `${BUSINESS.name} <${process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'}>`,
        to,
        reply_to: lead.email,
        subject: `${from}: ${lead.name}${lead.service ? ` (${lead.service})` : ''}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error('[contact] Resend answered', res.status, (await res.text()).slice(0, 300));
      return no('delivery');
    }
  } catch (error) {
    console.error('[contact]', error);
    return no('delivery');
  }
  return { ok: true, status: 200 };
}
