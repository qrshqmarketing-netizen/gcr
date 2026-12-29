import { okfFiles } from '@/data/knowledge';
import { SITE_URL } from '@/data/site';

// /okf/…: the site as an Open Knowledge Format v0.2 bundle (index.md, log.md, business.md, offices/, services/, articles/), built in data/knowledge.js.
export function generateStaticParams() {
  return Object.keys(okfFiles()).map((f) => ({ path: f.split('/') }));
}

export async function GET(_request, { params }) {
  const { path } = await params;
  const file = okfFiles()[path.join('/')];
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(file[0], { headers: { 'Content-Type': 'text/markdown; charset=utf-8', Link: `<${SITE_URL}${file[1]}>; rel="canonical"` } });
}
