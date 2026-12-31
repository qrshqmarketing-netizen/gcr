// "The visitor is here": page speed (December 31 2026). The heavy extras (the 3D scenes, Analytics, Clarity, the glass panes) wait for the first scroll,
// tap, mouse move or key, or for `ms` after the page has loaded, so they never compete with the first paint. Browser only; every caller shares one watch.
const EVENTS = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown', 'scroll'];
let touched;
const interaction = () => (touched ??= new Promise((done) => {
  if (window.scrollY > 0) return void done(); // opened part way down, or came back to it
  const go = () => { EVENTS.forEach((e) => window.removeEventListener(e, go)); done(); };
  EVENTS.forEach((e) => window.addEventListener(e, go, { passive: true }));
}));
const loaded = () => new Promise((done) => (document.readyState === 'complete' ? done() : window.addEventListener('load', () => done(), { once: true })));
export const idle = () => new Promise((done) => (window.requestIdleCallback ? window.requestIdleCallback(() => done(), { timeout: 1500 }) : setTimeout(done, 60)));
export const awake = (ms = 5000) => Promise.race([interaction(), loaded().then(() => new Promise((done) => setTimeout(done, ms)))]).then(idle);
export const afterLoad = () => loaded().then(idle);
