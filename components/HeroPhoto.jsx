import Image from '@/components/Img';

// One hero photo, home or sub page, in its own colours and standing still (owner, December 23 2026: a slow zoom was added and then taken off
// again, "remove the ken burns effect"). The film look over it is .hero-film. Styles: "Hero film" block in app/globals.css.
export default function HeroPhoto({ src, ...rest }) {
  return (
    <div className="hero-shot">
      <Image src={src} fill quality={80} {...rest} />
    </div>
  );
}
