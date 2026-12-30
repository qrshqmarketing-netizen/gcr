import { sendRequest } from '@/lib/contact';

// POST /api/contact: the contact form's request (lib/contact.js checks and emails it). The form only says "sent" when this answers ok.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'bad-request' }, { status: 400 });
  }
  if (String(body?.website ?? '').trim()) return Response.json({ ok: true }); // the spam trap was filled in: drop it quietly
  const { status, ...answer } = await sendRequest(body ?? {}, (request.headers.get('x-forwarded-for') || '').split(',')[0].trim());
  return Response.json(answer, { status });
}
