import Anchor from '@/components/Anchor';
import { PageHero, PageShell } from '@/components/SubPage';

export const metadata = { title: 'Page not found', robots: { index: false } };

// Shown for any address the site doesn't have (proxy.js sends those here with a 404 status)
export default function NotFound() {
  return (
    <PageShell path="">
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Page not found' }]}
        badge="404"
        title="We couldn’t find that page"
        text="The page may have moved. Start from the menu above, see all of our services, or get in touch and we will help you find what you need."
      />
      <div className="container hub">
        <p className="lead">
          <Anchor className="text-link" href="/services/">All services</Anchor> · <Anchor className="text-link" href="/roofing/">Roofing</Anchor> · <Anchor className="text-link" href="/blogs/">Blog</Anchor> · <Anchor className="text-link" href="/contact-us/">Contact us</Anchor>
        </p>
      </div>
    </PageShell>
  );
}
