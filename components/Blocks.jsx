import Image from 'next/image';
import { offered } from '@/data/site';
import RemodelIcon from './RemodelIcon';

// Renders a page's content blocks (data/pages.js, data/posts.js): { p }, { h3 }, { h4 }, { list }, { img, alt }.
// Two small touches on the way: a paragraph or list item that opens with a short label ("Save Money: …") gets that label in bold, and the
// first mention of another service on the page links to that service's page (at most one link per service, never to the page itself).
// The phrases were widened on December 18 2026 (interlinking pass, data/links.js) so the remodeling, ADU, commercial roof and quote pages
// are reachable from the text too; a phrase is a regular expression fragment, matched case-insensitively from a word start.

const LINKS = [
  ['new roof installation', '/roofing/new-roof-installation/'],
  ['emergency roof repair', '/roofing/emergency-roof-repair/'],
  ['roof leak', '/roofing/roof-leak-repair/'],
  ['storm damage', '/roofing/storm-damage-roof-repair/'],
  ['wind damage', '/roofing/wind-damage-roof-repair/'],
  ['roof inspection', '/roofing/roof-inspections/'],
  ['roof replacement', '/roofing/roof-replacement/'],
  ['roof repair', '/roofing/roof-repair/'],
  ['insurance claim', '/roofing/roof-insurance-claim/'],
  ['accurate roof quote', '/roofing/accurate-roof-quote/'],
  ['roof quote', '/roofing/accurate-roof-quote/'],
  ['roofing contractor', '/roofing/'],
  ['commercial roofing', '/commercial-roofing-services/'],
  ['commercial roof\\b', '/commercial-roofing-services/'],
  ['commercial remodeling', '/commercial-remodeling/'],
  ['exterior painting', '/exterior-painting/'],
  ['elastomeric paint', '/lifetime-paint/'],
  ['lifetime paint', '/lifetime-paint/'],
  ['window replacement', '/window-replacement/'],
  ['hardscape', '/landscape-hardscape/'],
  ['swimming pool', '/pools/'],
  ['patio cover', '/patio-covers/'],
  ['pavers and cement', '/pavers-and-cement/'],
  ['solar panel', '/solar-panel/'],
  ['room addition', '/room-additions/'],
  ['home addition', '/room-additions/'],
  ['garage conversion', '/adu-garage-conversions/'],
  ['ADUs?\\b', '/adu-garage-conversions/'],
  ['kitchen remodeling', '/kitchen-remodeling/'],
  ['bathroom remodeling', '/bathroom-remodeling/'],
  ['whole-home remodel', '/residential-remodeling/'],
  ['home remodel', '/residential-remodeling/'],
  ['pavers', '/pavers-and-cement/'],
  ['house siding', '/siding-replacement/'],
  ['foundation repair', '/foundation-repair/'],
  ['earthquake retrofitting', '/earthquake-retrofitting/'],
  ['foundation retrofitting', '/earthquake-retrofitting/'],
  ['retrofit', '/earthquake-retrofitting/'],
  ['siding replacement', '/siding-replacement/'],
  ['free consultation', '/free-estimates/'],
];
const MAX_LINKS = 6;

// One linker per page render: remembers which pages are already linked
export function makeLinker(currentPath) {
  const used = new Set([currentPath]);
  return function link(text, keyBase) {
    if (used.size > MAX_LINKS) return text;
    for (const [phrase, href] of LINKS) {
      if (used.has(href) || !offered(href)) continue;
      const m = new RegExp(`\\b${phrase}`, 'i').exec(text);
      if (!m) continue;
      used.add(href);
      const before = text.slice(0, m.index);
      const after = text.slice(m.index + m[0].length);
      return [
        before,
        <a key={keyBase + href} className="text-link" href={href}>
          {m[0]}
        </a>,
        ...[].concat(link(after, keyBase + 'n')),
      ];
    }
    return text;
  };
}

function Labelled({ text, link, k }) {
  const m = /^([A-Z][^:.!?]{1,48}):\s+(.+)$/.exec(text);
  if (m && m[1].split(' ').length <= 7) {
    return (
      <>
        <strong>{m[1]}:</strong> {link(m[2], k)}
      </>
    );
  }
  return link(text, k);
}

export default function Blocks({ blocks, link }) {
  return blocks.map((b, i) => {
    const k = `b${i}`;
    if (b.p) return <p key={k}>{<Labelled text={b.p} link={link} k={k} />}</p>;
    if (b.h3) return <h3 key={k}>{b.h3}</h3>;
    if (b.h4) return <h4 key={k}>{b.h4}</h4>;
    if (b.list)
      return (
        <ul key={k} className="checks">
          {b.list.map((t, j) => (
            <li key={j}>
              <RemodelIcon name="check" className="check-icon" />
              <Labelled text={t} link={link} k={`${k}-${j}`} />
            </li>
          ))}
        </ul>
      );
    if (b.img)
      return (
        <figure key={k} className="prose-photo">
          <Image src={b.img} alt={b.alt} width={1200} height={800} sizes="(min-width: 1200px) 760px, 100vw" quality={75} />
        </figure>
      );
    return null;
  });
}
