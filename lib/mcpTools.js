// The tools AI assistants can use on this site (app/mcp/route.js). All but one only read, from the same data as the pages. request_consultation sends a
// real request to the office through the contact form's own code (lib/contact.js), and only says "sent" when the email went out.
import { GALLERY, SHOWN_CHAPTERS } from '@/data/gallery';
import { agentPages, businessFacts, pageMarkdown } from '@/data/knowledge';
import { BUSINESS, ESTIMATE_FLOW, OFFICES, SITE_URL } from '@/data/site';
import { sendRequest } from './contact';

const text = (t, isError = false) => ({ content: [{ type: 'text', text: t }], ...(isError ? { isError: true } : {}) });
const clip = (v, max) => String(v ?? '').trim().slice(0, max);
const PAGES = agentPages(); // [{ path, name, kind, description, body }]
const CALL = `Call ${BUSINESS.phone}.`;

const STOP = new Set('the and for with you your our are can does what how who why when about from into that this have has out get make want need near home house golden city remodeling remodel gcr'.split(' '));
const words = (s) => (String(s).toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2);
const stem = (w) => w.replace(/(ings?|ers?|es|s)$/, '');
const INDEX = PAGES.map((p) => ({ p, name: new Set(words(p.name).map(stem)), count: words(p.body).reduce((m, w) => m.set(stem(w), (m.get(stem(w)) || 0) + 1), new Map()) }));

function searchSite({ query }) {
  const all = [...new Set(words(clip(query, 300)).map(stem))];
  const q = all.filter((w) => !STOP.has(w) && ![...STOP].some((s) => stem(s) === w));
  const use = q.length ? q : all;
  if (!use.length) return text('Please give a few words to look for, for example "garage conversion permits".', true);
  const best = INDEX.map(({ p, name, count }) => ({ p, score: use.reduce((n, w) => n + (name.has(w) ? 6 : 0) + Math.min(count.get(w) || 0, 4), 0) })).filter((x) => x.score > 1).sort((a, b) => b.score - a.score).slice(0, 3);
  if (!best.length) return text(`Nothing on the site matches "${clip(query, 100)}". ${CALL}`);
  // From each page, the passages that mention the words
  return text(best.map(({ p }) => {
    const parts = p.body.split(/\n(?=#{2,3} )/).map((t) => ({ t: t.trim(), n: words(t).filter((w) => use.includes(stem(w))).length })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3);
    return [`# ${p.name}`, `${SITE_URL}${p.path}`, '', p.description, '', ...parts.map((x) => clip(x.t, 900))].join('\n');
  }).join('\n\n---\n\n') + '\n\nUse get_page for the full text of a page.');
}

function getPage({ page }) {
  const key = clip(page, 200).replace(SITE_URL, '').replace(/^\/|\/$/g, '').toLowerCase();
  const hit = PAGES.find((p) => p.path.replace(/^\/|\/$/g, '') === key) || PAGES.find((p) => p.name.toLowerCase() === key);
  return hit ? text(pageMarkdown(hit)) : text(`There is no page "${key}". The pages are: ${PAGES.map((p) => p.path).join(', ')}`, true);
}

const listServices = () => text(PAGES.filter((p) => p.kind === 'service').map((p) => `- ${p.name}: ${p.description}\n  ${SITE_URL}${p.path}`).join('\n') + `\n\nPrices depend on the property: the first visit and written quote are free. ${CALL}`);

function checkServiceArea({ city }) {
  const c = clip(city, 80).replace(/,?\s*(ca|california)\.?$/i, '');
  if (!c) return text('Please give a city name, for example "Pasadena".', true);
  const o = OFFICES.find((x) => x.nearby.some((n) => n.toLowerCase() === c.toLowerCase()));
  if (o) return text(`Yes, we work in ${o.nearby.find((n) => n.toLowerCase() === c.toLowerCase())}. The closest office is at ${o.street}, ${o.city}, ${o.region} ${o.zip}: ${o.phone}.`);
  return text(`${c} isn't one of the cities listed on the site, which doesn't mean we can't come. Please call ${BUSINESS.phone} and ask. Listed cities:\n${OFFICES.map((x) => `- ${x.city} office (${x.phone}): ${x.nearby.join(', ')}`).join('\n')}`);
}

function findPhotos({ topic }) {
  const t = clip(topic, 60).toLowerCase();
  const chapter = SHOWN_CHAPTERS.find((c) => c.id === t || c.label.toLowerCase() === t || words(t).some((w) => stem(w).length > 2 && (stem(c.id).startsWith(stem(w)) || words(c.label).some((l) => stem(l) === stem(w)))));
  const all = (chapter ? [chapter] : SHOWN_CHAPTERS).flatMap((c) => c.rows.flat());
  const shown = chapter ? all : all.filter((x) => words(t).some((w) => `${x.title} ${x.alt}`.toLowerCase().includes(stem(w))));
  if (!shown.length) return text(`No photos match "${t}". Topics: ${SHOWN_CHAPTERS.map((c) => c.label).join(', ')}.`, true);
  return text([GALLERY.note, '', ...shown.slice(0, 8).map((x) => `- ${x.title ?? 'Photo'}: ${x.alt}\n  ${SITE_URL}${x.src}`), '', `All photos: ${SITE_URL}/gallery/`].join('\n'));
}

const SERVICES = ESTIMATE_FLOW.services.map((s) => s.value);
async function requestConsultation(a, { ip } = {}) {
  if (a.person_agreed !== true) return text('Not sent. Ask the person first: they need to agree that Golden City Remodeling may contact them about this request. Then call again with person_agreed set to true.', true);
  const service = SERVICES.includes(a.service) ? a.service : '';
  const message = [
    service && `Project: ${service}`,
    clip(a.city_or_zip, 80) && `Where: ${clip(a.city_or_zip, 80)}`,
    ESTIMATE_FLOW.timing.includes(a.timing) && `Timing: ${a.timing}`,
    clip(a.details, 2000) && `Details: ${clip(a.details, 2000)}`,
    'Sent by an AI assistant for this person (the site’s MCP server)',
  ].filter(Boolean).join('\n');
  const sent = await sendRequest({ name: a.name, email: a.email, phone: a.phone, service, message }, ip, 'AI assistant request');
  if (sent.ok) return text(`Sent. Golden City Remodeling will contact ${clip(a.name, 120)} to set up the free consultation. Privacy policy: ${SITE_URL}/privacy-policy/`);
  const why = { invalid: 'It needs a full name, a valid email address and a phone number with the area code.', 'too-many': 'Too many requests came from here in the last few minutes.' }[sent.error] || 'The request could not be delivered.';
  return text(`Not sent. ${why} The person can call ${BUSINESS.phone} or use the form at ${SITE_URL}/free-estimates/.`, true);
}

const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const none = { type: 'object', properties: {}, additionalProperties: false };
const one = (key, description, more) => ({ type: 'object', properties: { [key]: { type: 'string', description, ...more } }, required: [key], additionalProperties: false });

export const TOOLS = [
  { name: 'get_business_info', title: 'Business information', description: 'Golden City Remodeling’s phone numbers, three offices, hours, contractor license, consultation policy and discounts.', inputSchema: none, annotations: READ, run: () => text(businessFacts()) },
  { name: 'list_services', title: 'List services', description: 'Every service Golden City Remodeling offers (full home remodels, room additions, ADUs, kitchens, bathrooms, landscape and hardscape, pools, roofing), each with a summary and its page.', inputSchema: none, annotations: READ, run: listServices },
  { name: 'search_site', title: 'Search the site', description: 'Search Golden City Remodeling’s service pages, FAQs and articles, and get the matching passages with their page addresses. Use it for questions about remodeling, permits, steps, materials or choosing a contractor.', inputSchema: one('query', 'What to look for, e.g. "garage conversion permits" or "shower or tub"'), annotations: READ, run: searchSite },
  { name: 'get_page', title: 'Read a page', description: 'The full text of one page of the site as Markdown, with its FAQs.', inputSchema: one('page', 'The page address, e.g. "/kitchen-remodeling/"', { examples: PAGES.slice(0, 4).map((p) => p.path) }), annotations: READ, run: getPage },
  { name: 'check_service_area', title: 'Check the service area', description: 'Check whether Golden City Remodeling lists a California city in its service area, and which office is closest.', inputSchema: one('city', 'City name, e.g. "Pasadena" or "Palo Alto"'), annotations: READ, run: checkServiceArea },
  { name: 'find_photos', title: 'Find design photos', description: 'Design idea photos from the gallery by topic (whole homes, kitchens, living spaces, bathrooms, ADUs, outdoors). They are ideas, not confirmed Golden City Remodeling projects: say so when you show them.', inputSchema: one('topic', 'e.g. "kitchens", "pool", "marble"'), annotations: READ, run: findPhotos },
  {
    name: 'request_consultation',
    title: 'Request a free consultation',
    description:
      'Send a real request for a free in-home consultation to Golden City Remodeling. The office will call, text or email the person. Only use it after the person has given their own real name, phone and email and has clearly agreed to be contacted: read the details back to them first. Never use it with guessed or placeholder details. It gives no price and books no time.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The person’s full name' },
        phone: { type: 'string', description: 'Their US phone number with area code' },
        email: { type: 'string', description: 'Their email address' },
        service: { type: 'string', enum: SERVICES, description: 'What the project is' },
        city_or_zip: { type: 'string', description: 'Where the property is' },
        timing: { type: 'string', enum: ESTIMATE_FLOW.timing, description: 'When they would like to start' },
        details: { type: 'string', description: 'The project in the person’s own words' },
        person_agreed: { type: 'boolean', description: 'True only if the person said yes to being contacted by Golden City Remodeling about this request' },
      },
      required: ['name', 'phone', 'email', 'person_agreed'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    run: requestConsultation,
  },
];
