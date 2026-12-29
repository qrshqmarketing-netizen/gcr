import { llmsFullTxt } from '@/data/knowledge';

// /llms-full.txt: the full text of every service page and article in one file, for assistants that read a site in one go.
export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
