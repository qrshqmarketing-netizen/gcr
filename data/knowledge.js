// Machine-readable copies of the site for AI agents and crawlers (owner, December 18 2026): /llms.txt (llmstxt.org) and an Open Knowledge
// Format bundle under /okf/ (Google's OKF v0.2, github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md), plus /llms-full.txt (every
// service and article in one file) and the blog's /feed.xml. All are built here from the same data as the pages, so they never say anything the
// site doesn't. Pages with their own layout keep their words in their own data file: LAYOUT_WORDS lists them, wordsOf() turns them into Markdown.
import { ADDITIONS } from './additions';
import { ADU } from './adu';
import { BATHROOM } from './bathroom';
import { KITCHEN } from './kitchen';
import { OUTDOOR } from './outdoor';
import { PAGES } from './pages';
import { REMODEL } from './remodel';
import { ROOFING } from './roofing';
import { POSTS } from './posts';
import { PAGE_FAQS } from './faqs';
import { POST_SERVICES, RELATED } from './links';
import { BUSINESS, FAQS, META, OFFICES, SERVICE_GROUPS, SITE_URL, areaSentence, pageTopic } from './site';

// The date the site's content last changed, for the sitemap and the OKF log (Cache Components: no clock reads while rendering).
export const SITE_UPDATED = '2026-12-30';

const GROUP_LABEL = { roofing: 'Roofing', residential: 'Luxury home remodeling and outdoor living' };
const url = (path) => `${SITE_URL}${path}`;
const text = (b) => b.p ?? (b.list ? b.list.map((x) => `- ${x}`).join('\n') : b.h3 ? `### ${b.h3}` : b.h4 ? `#### ${b.h4}` : null);
const dayOf = (iso) => `${iso}T00:00:00Z`;

const LAYOUT_WORDS = {
  '/roofing/': ROOFING, '/residential-remodeling/': REMODEL, '/room-additions/': ADDITIONS, '/adu-garage-conversions/': ADU, '/kitchen-remodeling/': KITCHEN,
  '/bathroom-remodeling/': BATHROOM, ...OUTDOOR,
};
// Left out: the interactive planners' labels, headings that only introduce other parts of the page, and the reviews (they belong to the people who wrote them)
const SKIP = new Set(['planner', 'finder', 'lot', 'layout', 'rooms', 'areas', 'faq', 'next', 'drawn', 'strip', 'review', 'labels']);
const CONTROL = /^(Pick|Drag|Move the|Slide|Tap|Touch|Press|Click|Watch|Try it here|Lift the door|Then see what|Follow one|The dashed line)\b/; // "Pick a line and watch both roofs." means nothing in a text file
const plain = (t) => (typeof t === 'string' ? t.split(/(?<=[.?!]) /).filter((x) => !CONTROL.test(x)).join(' ').replace(' across it.', ' where the old house meets the new room.') : '');
const end = (t) => (/[.?!]$/.test(t) ? t : `${t}.`);
const ICON = /^[a-z]+(-[a-z]+)*$/; // the checklists open with an icon's name
const pointOf = (x, s) => {
  if (typeof x === 'string') return `- ${x}`;
  if (Array.isArray(x)) return `- ${x.filter((v) => typeof v === 'string' && !(x.length > 2 && ICON.test(v))).join(': ')}`;
  const name = x.title ?? x.name ?? x.q ?? (x.a && x.b ? `${x.a} or ${x.b[0].toLowerCase()}${x.b.slice(1)}` : ''), [h1, h2] = s.heads ?? ['One', 'Two'];
  if (x.whole) return `- **${name}**: Whole home: ${end(x.whole)} Room by room: ${end(x.single)}`;
  if (x.sun) return `- **${name}**: Sun: ${end(x.sun)} Rain: ${end(x.rain)} Night: ${end(x.night)}`;
  if (x.keep) return `- **${name}**: If it stays: ${x.keep} If it moves: ${x.move}`;
  if (x.q) return `- **${x.q}** ${x.a}`;
  if (x.name && x.a) return `- **${name}**: ${h1}: ${end(x.a)} ${h2}: ${end(x.b)}`;
  const more = [x.text, ...(x.points ?? [])].map(plain).filter(Boolean).map(end).join(' ');
  return more ? `- **${name}**: ${more}` : `- ${name}`;
};
function wordsOf(path) {
  const out = [];
  for (const [key, s] of Object.entries(LAYOUT_WORDS[path] ?? {})) {
    if (SKIP.has(key) || !s?.title) continue;
    const body = [];
    if (plain(s.text)) body.push(plain(s.text), '');
    for (const t of s.paras ?? []) body.push(t, '');
    for (const list of [s.items, s.rows, s.steps, s.parts, s.pairs, s.covers, s.photos, s.notes]) if (Array.isArray(list)) body.push(...list.map((x) => (s.options && Array.isArray(x) ? `- **${x[0]}**: ${s.options[0]}: ${end(x[1])} ${s.options[1]}: ${end(x[2])}` : pointOf(x, s))), '');
    for (const g of [...(s.lists ?? []), ...(s.phases ?? []), ...(s.sheets ? [{ items: s.sheets }] : []), ...(s.camp ? [s.camp] : [])]) body.push(...(g.title || g.name ? [`### ${g.title ?? g.name}`, ''] : []), ...g.items.map((x) => pointOf(x, s)), '');
    if (s.cta) body.push(s.cta, '');
    if (body.length) out.push(`## ${s.title.replace(/\.$/, '')}`, '', ...body);
  }
  return out;
}
// A page's or post's whole text as Markdown lines, from its sections or from its own data file
const bodyOf = (p) => (LAYOUT_WORDS[p.path] ? wordsOf(p.path) : p.sections.flatMap((s) => [`## ${s.heading}`, '', ...s.blocks.map(text).filter(Boolean).flatMap((t) => [t, ''])]));
const introOf = (p) => p.intro.map(text).filter(Boolean).flatMap((t) => [t, '']);
const faqsOf = (p) => (PAGE_FAQS[p.path] ?? []).flatMap((f) => [`### ${f.q}`, '', f.a, '']);

export const SERVICES = Object.values(PAGES).filter((p) => SERVICE_GROUPS.includes(p.group));
// "/pools/" -> "pools"
export const okfSlug = (path) => path.split('/').filter(Boolean).at(-1);

// ---------- For the MCP tools (lib/mcpTools.js) ----------
export const businessFacts = () => [BUSINESS.legalName, META.description, '', ...facts().map((f) => `- ${f}`), ...offices().map((o) => `- ${o}`), `- Hours: ${hours()}.`, `- Website: ${url('/')}`].join('\n');
// Every page an assistant can read: services, articles and the company pages with text of their own
export function agentPages() {
  const service = SERVICES.map((p) => ({ path: p.path, name: p.label, kind: 'service', description: p.description, body: [...introOf(p), ...bodyOf(p), ...(PAGE_FAQS[p.path]?.length ? ['## Frequently asked questions', '', ...faqsOf(p)] : [])].join('\n') }));
  const post = POSTS.map((p) => ({ path: p.path, name: p.title, kind: 'article', description: p.description, body: [...introOf(p), ...bodyOf(p)].join('\n') }));
  const company = ['/about-us/', '/careers/', '/privacy-policy/'].map((k) => PAGES[k]).map((p) => ({ path: p.path, name: p.label, kind: 'company', description: p.description, body: [...introOf(p), ...bodyOf(p)].join('\n') }));
  return [...service, ...post, ...company];
}
export const pageMarkdown = (p) => [`# ${p.name}`, '', url(p.path), '', p.description, '', p.body].join('\n');

const facts = () => [
  `Founded in ${BUSINESS.founded}, family-owned.`,
  `California contractor licenses General B, C-39 Roofing and C-33 Painting under CSLB #${BUSINESS.license}; licensed, bonded and insured.`,
  'Free consultations, in person: we look at the job before we price it, and the quote lists materials, installation and cleanup up front.',
  'Plans, renderings, permits and inspections are handled as part of the job.',
  'Financing is available.',
  'Discounts for seniors, veterans, active duty military, police and front-line medical workers.',
];
const offices = () =>
  OFFICES.map((o) => `${o.name}: ${o.street}, ${o.city}, ${o.region} ${o.zip}. Phone ${o.phone}. Serves ${o.nearby.join(', ')}.`);
const hours = () => BUSINESS.hours.map((h) => `${h.days}: ${h.time}`).join('; ');

// ---------- /llms.txt ----------
export function llmsTxt() {
  const groups = SERVICE_GROUPS.map((g) => [
    `## ${GROUP_LABEL[g]}`,
    '',
    ...SERVICES.filter((p) => p.group === g).map((p) => `- [${p.label}](${url(p.path)}): ${p.description}`),
    '',
  ]);
  return [
    `# ${BUSINESS.legalName}`,
    '',
    `> ${META.description}`,
    '',
    ...facts().map((f) => `- ${f}`),
    ...offices().map((o) => `- ${o}`),
    `- Hours: ${hours()}.`,
    '',
    ...groups.flat(),
    '## Company',
    '',
    `- [About us](${url('/about-us/')}): ${PAGES['/about-us/'].description}`,
    `- [Free consultations](${url('/free-estimates/')}): Book a free in-person consultation.`,
    `- [Contact](${url('/contact-us/')}): Phone numbers, office addresses and hours.`,
    `- [All services](${url('/services/')}): Every service on one page.`,
    `- [Photo gallery](${url('/gallery/')}): Design ideas for homes, kitchens, living spaces, bathrooms, ADUs, patios and pools.`,
    `- [Careers](${url('/careers/')}): ${PAGES['/careers/'].description}`,
    '',
    '## For AI agents',
    '',
    `- [MCP server](${url('/mcp/')}): Connect here (streamable HTTP, no sign-in) for tools: business information, services, site search, page text, service area, design photos, and a free consultation request sent with the person’s consent. Found from ${url('/.well-known/ai-catalog.json')}.`,
    `- [OpenAPI file](${url('/openapi.json')}): The same tools as plain web addresses, no key: GET to look things up, one POST to request a consultation with the person’s consent.`,
    `- [Open Knowledge Format bundle](${url('/okf/index.md')}): The company and every service as Markdown concepts with frontmatter, including each page’s FAQs.`,
    `- [Everything in one file](${url('/llms-full.txt')}): The full text of every service page and article.`,
    `- [Blog feed](${url('/feed.xml')}): RSS, newest first.`,
    `- [Sitemap](${url('/sitemap.xml')}): Every page address.`,
    '',
    '## Optional',
    '',
    ...POSTS.map((p) => `- [${p.title}](${url(p.path)}): ${p.description}`),
    '',
  ].join('\n');
}

// ---------- /llms-full.txt ----------
export function llmsFullTxt() {
  return [
    `# ${BUSINESS.legalName}: full text`, '', `> ${META.description}`, '',
    ...facts().map((f) => `- ${f}`), ...offices().map((o) => `- ${o}`), `- Hours: ${hours()}.`, '',
    ...SERVICES.flatMap((p) => [`# ${p.label}`, '', `Source: ${url(p.path)}`, '', ...introOf(p), ...bodyOf(p), ...(PAGE_FAQS[p.path] ? ['## Questions', '', ...faqsOf(p)] : [])]),
    ...POSTS.flatMap((p) => [`# ${p.title}`, '', `Source: ${url(p.path)} (published ${p.date})`, '', ...introOf(p), ...bodyOf(p)]),
  ].join('\n');
}

// ---------- /feed.xml (RSS 2.0) ----------
const xml = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function feedXml() {
  const items = POSTS.map((p) => `<item><title>${xml(p.title)}</title><link>${url(p.path)}</link><guid isPermaLink="true">${url(p.path)}</guid><pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate><category>${xml(p.category)}</category><description>${xml(p.description)}</description></item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(BUSINESS.name)} blog</title><link>${url('/blogs/')}</link><description>${xml(META.description)}</description><language>en-us</language><atom:link href="${url('/feed.xml')}" rel="self" type="application/rss+xml"/>\n${items.join('\n')}\n</channel></rss>\n`;
}

// ---------- /okf/ (Open Knowledge Format v0.2) ----------
// Links between files are relative ("../business.md"): the spec allows both forms, and only these also work when an agent follows them on the website.
const yaml = (v) => JSON.stringify(v); // JSON strings are valid YAML scalars
const frontmatter = ({ tags, ...fields }) =>
  ['---', ...Object.entries(fields).map(([k, v]) => `${k}: ${yaml(v)}`), 'tags:', ...tags.map((t) => `  - ${yaml(t)}`), 'sources:', `  - resource: ${yaml(fields.resource)}`, `    title: ${yaml(fields.title)}`, 'generated:', '  by: "process:gcr-site"', `  at: ${yaml(dayOf(SITE_UPDATED))}`, 'status: "stable"', '---', ''].join('\n');
const officeSlug = (o) => o.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const postSlug = (p) => p.path.split('/').filter(Boolean).at(-1);

function businessConcept() {
  return [
    frontmatter({ type: 'Organization', title: BUSINESS.legalName, description: META.description, resource: url('/'), tags: ['luxury home remodeling contractor', 'roofing contractor', 'general contractor'] }),
    `# ${BUSINESS.legalName}`, '',
    ...facts().map((f) => `- ${f}`), '',
    '# Offices', '', ...OFFICES.map((o) => `- [${o.name}](offices/${officeSlug(o)}.md), ${o.phone}: ${o.nearby.join(', ')}`), '',
    `Hours: ${hours()}.`, '',
    '# Services', '', ...SERVICES.map((p) => `- [${p.label}](services/${okfSlug(p.path)}.md)`), '',
    '# Common questions', '', ...FAQS.items.filter((f) => !/guarantee/i.test(f.q)).flatMap((f) => [`## ${f.q}`, '', f.a, '']),
  ].join('\n');
}

function officeConcept(o) {
  return [
    frontmatter({ type: 'Office', title: o.name, description: officeLine(o), resource: url('/contact-us/'), tags: ['office', 'service area'] }),
    `# ${o.name}`, '',
    `- Address: ${o.street}, ${o.city}, ${o.region} ${o.zip}`, `- Phone: ${o.phone}`, `- Hours: ${hours()}`, '',
    '# Cities we work in from here', '', ...o.nearby.map((c) => `- ${c}`), '',
    '# Related', '', `- An office of [${BUSINESS.legalName}](../business.md)`, '',
  ].join('\n');
}
const officeLine = (o) => `Office at ${o.street}, ${o.city}, ${o.region} ${o.zip}, for ${o.nearby.join(', ')}.`;

function serviceConcept(p) {
  const hub = SERVICES.find((s) => s.group === p.group && s.path.split('/').filter(Boolean).length === 1 && s.path !== p.path && p.path.startsWith(s.path));
  const near = (RELATED[p.path] ?? []).map((path) => SERVICES.find((s) => s.path === path)).filter(Boolean);
  const posts = POSTS.filter((x) => (POST_SERVICES[postSlug(x)] ?? []).includes(p.path));
  return [
    frontmatter({ type: 'Service', title: p.label, description: p.description, resource: url(p.path), tags: [GROUP_LABEL[p.group].toLowerCase(), pageTopic(p.title).toLowerCase()] }),
    `# ${p.h1}`, '',
    ...introOf(p), areaSentence(pageTopic(p.title)), '',
    ...bodyOf(p),
    ...(PAGE_FAQS[p.path] ? ['## Frequently asked questions', '', ...faqsOf(p)] : []),
    '# Related', '',
    `- Provided by [${BUSINESS.legalName}](../business.md)`,
    ...(hub ? [`- Part of [${hub.label}](${okfSlug(hub.path)}.md)`] : []),
    ...near.map((s) => `- Often planned with [${s.label}](${okfSlug(s.path)}.md)`),
    ...posts.map((x) => `- Read more: [${x.title}](../articles/${postSlug(x)}.md)`),
    '',
  ].join('\n');
}

function articleConcept(p) {
  const about = (POST_SERVICES[postSlug(p)] ?? []).map((path) => SERVICES.find((s) => s.path === path)).filter(Boolean);
  return [
    frontmatter({ type: 'Article', title: p.title, description: p.description, resource: url(p.path), tags: [p.category.toLowerCase(), 'blog'] }),
    `# ${p.title}`, '', `Published ${p.date} by ${BUSINESS.name}.`, '',
    ...introOf(p), ...bodyOf(p),
    '# Related', '', `- Written by [${BUSINESS.legalName}](../business.md)`, ...about.map((s) => `- About our service: [${s.label}](../services/${okfSlug(s.path)}.md)`), '',
  ].join('\n');
}

const serviceList = (dir) => SERVICE_GROUPS.flatMap((g) => [`# ${GROUP_LABEL[g]}`, '', ...SERVICES.filter((p) => p.group === g).map((p) => `* [${p.label}](${dir}${okfSlug(p.path)}.md) - ${p.description}`), '']);
const articleList = () => ['# Articles', '', ...POSTS.map((p) => `* [${p.title}](${postSlug(p)}.md) - ${p.description}`), ''].join('\n');
const officeList = () => ['# Offices', '', ...OFFICES.map((o) => `* [${o.name}](${officeSlug(o)}.md) - ${officeLine(o)}`), ''].join('\n');

const rootIndex = () => [
  '---', 'okf_version: "0.2"', '---',
  '# Company', '', `* [${BUSINESS.legalName}](business.md) - ${META.description}`, `* [Offices](offices/index.md) - The ${OFFICES.length} offices, with phone numbers and the cities each one serves.`, '',
  ...serviceList('services/'),
  '# Articles', '', `* [All articles](articles/index.md) - ${POSTS.length} articles on roof tiles, patio covers and paving stones, in full.`, '',
].join('\n');

const log = () => [
  '# Directory Update Log', '',
  `## ${SITE_UPDATED}`, '',
  '* **Removal**: Took out the roofing sub pages, services we no longer list and all but three articles; their addresses redirect to the closest page.',
  `* **Update**: The ${SERVICES.length} service files now hold each page’s full text; links between files are relative.`, `* **Creation**: Added ${OFFICES.length} offices, ${POSTS.length} articles and an index in every folder.`, '',
  '## 2026-12-18', '', '* **Initialization**: Published the company and its services.', '',
].join('\n');

// Every file in the bundle, by its path inside /okf/: its text and the page it comes from (sent as the canonical address, so search engines keep the page)
export function okfFiles() {
  const files = {
    'index.md': [rootIndex(), '/'], 'log.md': [log(), '/'], 'business.md': [businessConcept(), '/'],
    'services/index.md': [serviceList('').join('\n'), '/services/'], 'articles/index.md': [articleList(), '/blogs/'], 'offices/index.md': [officeList(), '/contact-us/'],
  };
  for (const o of OFFICES) files[`offices/${officeSlug(o)}.md`] = [officeConcept(o), '/contact-us/'];
  for (const p of SERVICES) files[`services/${okfSlug(p.path)}.md`] = [serviceConcept(p), p.path];
  for (const p of POSTS) files[`articles/${postSlug(p)}.md`] = [articleConcept(p), p.path];
  return files;
}
// The Markdown copy of a page, for its <link rel="alternate" type="text/markdown">
const MD = new Map([...SERVICES.map((p) => [p.path, `/okf/services/${okfSlug(p.path)}.md`]), ...POSTS.map((p) => [p.path, `/okf/articles/${postSlug(p)}.md`])]);
export const markdownFor = (path) => MD.get(path);
