import Anchor from '@/components/Anchor';
import { GALLERY } from '@/data/gallery';
import { SERVICE_GALLERY, serviceGallery } from '@/data/serviceGallery';
import Accent from './Accent';
import GalleryRail from './GalleryRail';
import { ArrowRight } from './icons';

// The photo gallery near the end of every service page (owner, December 23 2026). Photos and captions in data/serviceGallery.js; styles in
// the "Service page galleries" block of app/globals.css. Rendered on the server, so a page only carries its own photos.
export default function ServiceGallery({ path }) {
  const g = serviceGallery(path);
  if (!g) return null;
  return (
    <section className="rm rm-wall sg" aria-labelledby="sg-title">
      <GalleryRail photos={g.photos} labels={GALLERY.labels}>
        <div>
          <p className="eyebrow light">{SERVICE_GALLERY.badge}</p>
          <h2 className="h2" id="sg-title"><Accent text={g.title} accent={g.accent} /></h2>
        </div>
      </GalleryRail>
      <div className="container sg-end"><p>{SERVICE_GALLERY.note}</p><Anchor href="/gallery/">{SERVICE_GALLERY.link}<ArrowRight /></Anchor></div>
    </section>
  );
}
