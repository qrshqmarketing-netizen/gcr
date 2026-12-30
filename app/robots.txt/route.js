import { SITE_URL } from '@/data/site';

// /robots.txt: everything is open except the form endpoint. AI crawlers are named so the welcome is explicit (owner, December 29 2026). A named bot
// ignores the * group, so both groups carry the same rules: change them together.
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'Meta-ExternalAgent', 'CCBot'];
const RULES = ['Allow: /', 'Disallow: /api/'];

export function GET() {
  const body = ['User-agent: *', ...RULES, '', '# AI assistants and crawlers', ...AI.map((a) => `User-agent: ${a}`), ...RULES, '', `# For AI: ${SITE_URL}/llms.txt, ${SITE_URL}/llms-full.txt, ${SITE_URL}/okf/index.md`, `# MCP server for AI assistants: ${SITE_URL}/mcp/ (${SITE_URL}/.well-known/ai-catalog.json)`, `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
