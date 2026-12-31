'use client';

import { useEffect, useRef, useState } from 'react';
import { awake } from '@/lib/wake';

const PATH = '/free-estimates/'; // ESTIMATE.href in data/site.js, written here so this small file doesn't carry the site's words

// Stands in for the consultation steps (components/EstimateStepper.jsx) until they are wanted (page speed, December 31 2026): it watches for clicks on links to
// the estimate page or to #contact (plain left clicks only, so a new tab still works) and the hero finder's 'estimate:open' event. The steps themselves are
// fetched when such a link is reached for, or quietly once the visitor is using the page. If they can't be fetched, the link goes to the estimate page.
export default function EstimateLauncher() {
  const [Stepper, setStepper] = useState(null);
  const [request, setRequest] = useState(null);
  const loading = useRef(null);

  useEffect(() => {
    let gone = false;
    const load = () => (loading.current ??= import('./EstimateStepper').then((m) => { if (!gone) setStepper(() => m.default); }).catch((e) => { loading.current = null; throw e; }));
    const ask = (r, href) => { load().then(() => { if (!gone) setRequest({ ...r }); }).catch(() => { window.location.href = href; }); };
    const wanted = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.closest('.est')) return null;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return null;
      return url.pathname === PATH || (url.hash === '#contact' && url.pathname === window.location.pathname) ? url : null;
    };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = wanted(e);
      if (!url) return;
      e.preventDefault();
      const q = url.searchParams;
      ask({ service: q.get('service'), note: [['rooms', 'Rooms'], ['addition', 'Addition'], ['adu', 'ADU'], ['kitchen', 'Kitchen'], ['bathroom', 'Bathroom'], ['walls', 'Walls'], ['paint', 'Paint'], ['windows', 'Windows'], ['retrofit', 'Retrofit'], ['foundation', 'Foundation'], ['patio', 'Patio'], ['pavers', 'Pavers'], ['solar', 'Solar'], ['siding', 'Siding'], ['roof', 'Roof'], ['building', 'Building'], ['yard', 'Yard'], ['pool', 'Pool']].filter(([k]) => q.get(k)).map(([k, name]) => `${name}: ${q.get(k)}`)[0] }, url.href);
    };
    const onNear = (e) => { if (wanted(e)) load().catch(() => {}); };
    const onEvent = (e) => ask({ service: e.detail?.service }, `${PATH}#contact`);
    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onNear, { passive: true });
    document.addEventListener('focusin', onNear);
    window.addEventListener('estimate:open', onEvent);
    document.documentElement.dataset.est = '1'; // the hero finder looks for this
    awake(9000).then(() => { if (!gone) setTimeout(() => load().catch(() => {}), 1200); });
    return () => {
      gone = true;
      delete document.documentElement.dataset.est;
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onNear);
      document.removeEventListener('focusin', onNear);
      window.removeEventListener('estimate:open', onEvent);
    };
  }, []);

  return Stepper ? <Stepper request={request} /> : null;
}
