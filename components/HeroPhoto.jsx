import { getImageProps } from 'next/image';
import { PHONE_CUTS } from '@/data/phoneCuts';

// One hero photo, home or sub page, in its own colours and standing still (owner, December 23 2026: a slow zoom was added and then taken off
// again, "remove the ken burns effect"). The film look over it is .hero-film. Styles: "Hero film" block in app/globals.css.
// Page speed (December 31 2026): an upright phone or tablet gets the photo's phone cut (public/images/phone/, scripts/hero-phone.mjs), the part it shows and
// nothing else; wider screens get the whole photo.
export default function HeroPhoto({ src, alt = '', sizes, priority, loading }) {
  const shared = { alt, fill: true, quality: 65, title: alt || undefined, ...(priority ? { loading: 'eager', fetchPriority: 'high' } : { loading: loading || 'lazy' }) };
  const { props } = getImageProps({ ...shared, src, sizes });
  const name = src.match(/^\/images\/([\w-]+)\.webp$/)?.[1];
  const phone = name && PHONE_CUTS.has(name) ? getImageProps({ ...shared, src: `/images/phone/${name}.webp`, sizes: '(max-aspect-ratio: 3/5) 150vw, 110vw' }).props : null;
  return (
    <picture className="hero-shot">
      {phone ? <source media="(max-width: 1023px) and (max-aspect-ratio: 3/4)" srcSet={phone.srcSet} sizes={phone.sizes} /> : null}
      <img {...props} />
    </picture>
  );
}
