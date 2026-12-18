import { llmsTxt } from '@/data/knowledge';

// /llms.txt (llmstxt.org): the company, its facts and every service with a link, built from the site's data in data/knowledge.js.
export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
