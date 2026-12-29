// Machine-readable copies of the site for AI agents and crawlers (owner, December 18 2026): /llms.txt (llmstxt.org) and an Open Knowledge
// Format bundle under /okf/ (Google's OKF v0.2, github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md). Both are built here
// from the same data as the pages (data/site.js, data/pages.js, data/faqs.js, data/posts.js), so they never say anything the site doesn't.
// Served by app/llms.txt/route.js and app/okf/[...path]/route.js; the sitemap is app/sitemap.js.
import { PAGES } from './pages';
import { POSTS } from './posts';
import { PAGE_FAQS } from './faqs';
import { BUSINESS, FAQS, META, OFFICES, SERVICE_GROUPS, SITE_URL, areaSentence, offered, pageTopic } from './site';

// The date the site's content last changed, for the sitemap and the OKF log (Cache Components: no clock reads while rendering).
export const SITE_UPDATED = '2026-12-29';

const GROUP_LABEL = { roofing: 'Roofing', residential: 'Luxury home remodeling and outdoor living', commercial: 'Commercial roofing' };
const url = (path) => `${SITE_URL}${path}`;
const text = (b) => b.p ?? (b.list ? b.list.map((x) => `- ${x}`).join('\n') : null);

export const SERVICES = Object.values(PAGES).filter((p) => SERVICE_GROUPS.includes(p.group) && offered(p.path));
// "/roofing/roof-repair/" -> "roof-repair"
export const okfSlug = (path) => path.split('/').filter(Boolean).at(-1);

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
    '## Knowledge bundle',
    '',
    `- [Open Knowledge Format bundle](${url('/okf/index.md')}): The company and every service as Markdown concepts with frontmatter, including each page’s FAQs.`,
    `- [Sitemap](${url('/sitemap.xml')}): Every page address.`,
    '',
    '## Optional',
    '',
    ...POSTS.map((p) => `- [${p.title}](${url(p.path)}): ${p.description}`),
    '',
  ].join('\n');
}

// ---------- /okf/ (Open Knowledge Format v0.2) ----------
const yaml = (v) => JSON.stringify(v); // JSON strings are valid YAML scalars
const frontmatter = (fields) =>
  ['---', ...Object.entries(fields).map(([k, v]) => (Array.isArray(v) ? `${k}:\n${v.map((x) => `  - ${yaml(x)}`).join('\n')}` : `${k}: ${yaml(v)}`)), '---', ''].join('\n');
const generated = `generated:\n  by: "process:gcr-site"\n  at: "${SITE_UPDATED}T00:00:00Z"`;

function businessConcept() {
  return [
    frontmatter({ type: 'Organization', title: BUSINESS.legalName, description: META.description, resource: url('/'), tags: ['luxury home remodeling contractor', 'roofing contractor', 'general contractor'] }).replace(/---\n$/, `${generated}\n---\n`),
    `# ${BUSINESS.legalName}`,
    '',
    ...facts().map((f) => `- ${f}`),
    '',
    '# Offices',
    '',
    ...offices().map((o) => `- ${o}`),
    '',
    `Hours: ${hours()}.`,
    '',
    '# Services',
    '',
    ...SERVICES.map((p) => `- [${p.label}](/services/${okfSlug(p.path)}.md)`),
    '',
    '# Common questions',
    '',
    ...FAQS.items.filter((f) => !/guarantee/i.test(f.q)).flatMap((f) => [`## ${f.q}`, '', f.a, '']),
  ].join('\n');
}

function serviceConcept(p) {
  const hub = SERVICES.find((s) => s.group === p.group && s.path.split('/').filter(Boolean).length === 1 && s.path !== p.path && p.path.startsWith(s.path));
  const intro = p.intro.map(text).filter(Boolean).slice(0, 2);
  const faqs = PAGE_FAQS[p.path] ?? [];
  return [
    frontmatter({ type: 'Service', title: p.label, description: p.description, resource: url(p.path), tags: [GROUP_LABEL[p.group].toLowerCase(), pageTopic(p.title).toLowerCase()] }).replace(/---\n$/, `${generated}\n---\n`),
    `# ${p.h1}`,
    '',
    ...intro.flatMap((t) => [t, '']),
    areaSentence(pageTopic(p.title)),
    '',
    '# What the page covers',
    '',
    ...p.sections.map((s) => `- ${s.heading}`),
    '',
    ...(faqs.length ? ['# Frequently asked questions', '', ...faqs.flatMap((f) => [`## ${f.q}`, '', f.a, ''])] : []),
    '# Related',
    '',
    `- Provided by [${BUSINESS.legalName}](/business.md)`,
    ...(hub ? [`- Part of [${hub.label}](/services/${okfSlug(hub.path)}.md)`] : []),
    `- Full page: ${url(p.path)}`,
    '',
  ].join('\n');
}

function rootIndex() {
  return [
    '---',
    'okf_version: "0.2"',
    '---',
    '# Company',
    '',
    `* [${BUSINESS.legalName}](business.md) - ${META.description}`,
    '',
    ...SERVICE_GROUPS.flatMap((g) => [
      `# ${GROUP_LABEL[g]}`,
      '',
      ...SERVICES.filter((p) => p.group === g).map((p) => `* [${p.label}](services/${okfSlug(p.path)}.md) - ${p.description}`),
      '',
    ]),
  ].join('\n');
}

const log = () => ['# Directory Update Log', '', `## ${SITE_UPDATED}`, '', `* **Update**: Published the company and ${SERVICES.length} service concepts, each with its page’s FAQs.`, ''].join('\n');

// Every file in the bundle, by its path inside /okf/
export function okfFiles() {
  const files = { 'index.md': rootIndex(), 'log.md': log(), 'business.md': businessConcept() };
  for (const p of SERVICES) files[`services/${okfSlug(p.path)}.md`] = serviceConcept(p);
  return files;
}
