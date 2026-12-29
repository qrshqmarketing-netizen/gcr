import { SITE_URL } from '@/data/site';

// /.well-known/security.txt (RFC 9116): where to report a security problem. Expires must stay in the future: renew it each December.
export function GET() {
  return new Response([`Contact: ${SITE_URL}/contact-us/`, 'Expires: 2027-12-28T00:00:00Z', 'Preferred-Languages: en', `Canonical: ${SITE_URL}/.well-known/security.txt`, ''].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
