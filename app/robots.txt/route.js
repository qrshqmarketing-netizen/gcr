import { SITE_URL } from '@/data/site';

// /robots.txt: everything is open except the form endpoint (/api/) and, for crawlers, the tool addresses (/v1/), whose answers repeat the pages.
const CLOSED = ['Disallow: /api/'];

// Bots that index or train, named so the welcome is explicit. To keep one out, take it off this list and give it its own `Disallow: /`.
const CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'cohere-ai', 'YouBot', 'CCBot'];
// Assistants fetching something for the person they are talking to: these may also use the tool addresses in /openapi.json
const ASSISTANTS = ['ChatGPT-User', 'Claude-User', 'Perplexity-User', 'MistralAI-User', 'DuckAssistBot', 'meta-externalfetcher'];
// A named bot follows only its own group, never the * one, so every group carries the full set of rules
const AI_FILES = ['/llms.txt', '/llms-full.txt', '/openapi.json', '/okf/', '/mcp/', '/.well-known/'].map((p) => `Allow: ${p}`);

const group = (names, rules) => [...names.map((n) => `User-agent: ${n}`), ...rules, ''];

export function GET() {
  const body = [
    '# Everyone',
    ...group(['*'], ['Allow: /', ...AI_FILES, ...CLOSED, 'Disallow: /v1/']),
    '# AI crawlers: every page is open to you',
    ...group(CRAWLERS, ['Allow: /', ...AI_FILES, ...CLOSED, 'Disallow: /v1/']),
    '# AI assistants answering a person: every page, and the tools too',
    ...group(ASSISTANTS, ['Allow: /', 'Allow: /v1/', ...AI_FILES, ...CLOSED]),
    '# Start here',
    `# Site summary: ${SITE_URL}/llms.txt (everything in one file: ${SITE_URL}/llms-full.txt)`,
    `# Tools, no key needed: ${SITE_URL}/openapi.json`,
    `# The same tools as an MCP server: ${SITE_URL}/mcp/ (found from ${SITE_URL}/.well-known/ai-catalog.json)`,
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
