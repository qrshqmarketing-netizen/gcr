import { okfFiles } from '@/data/knowledge';

// /okf/…: the site as an Open Knowledge Format v0.2 bundle (index.md, log.md, business.md, services/*.md), built in data/knowledge.js.
export function generateStaticParams() {
  return Object.keys(okfFiles()).map((f) => ({ path: f.split('/') }));
}

export async function GET(_request, { params }) {
  const { path } = await params;
  const body = okfFiles()[path.join('/')];
  if (!body) return new Response('Not found', { status: 404 });
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
