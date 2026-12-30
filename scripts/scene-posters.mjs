// Draws the still pictures of a page's 3D scenes with Chrome and saves them as WebP: `<name>.webp` for desktop, `<name>-s.webp` in the phone shape.
// Used by scripts/pavers-and-cement/posters.mjs and scripts/residential-remodeling/posters.mjs. A scene is { from, sizes: [desktop, phone], states:
// [[picture name, state]…], quality, fresh }: `from` is its folder in components/, `fresh` builds it again for every picture.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

export const ROOT = resolve(import.meta.dirname, '..');
export const count = (k) => Array.from({ length: k }, (_, i) => i);
export function draw(OUT, scenes, want = process.argv.slice(2)) {
mkdirSync(OUT, { recursive: true });
const jobs = (want.length ? want : Object.keys(scenes)).map((name) => ({ name, ...scenes[name] }));

const page = `<!doctype html><style>canvas{position:absolute;left:0;top:0}</style><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script><script type="module">
const { stage } = await import('/components/pavers/stage.js'); const jobs = ${JSON.stringify(jobs)};
const send = async (c, name, q = 0.8) => { const b = await new Promise((r) => c.toBlob(r, 'image/webp', q)); await fetch('/save/' + name, { method: 'POST', body: b }); };
try { for (const j of jobs) { const make = (await import('/components/' + j.from + '/' + j.name + '.js')).default;
  for (const [k, [w, h]] of j.sizes.entries()) { let c, s, drawn; const open = async (state) => { c = document.createElement('canvas'); c.style.width = w + 'px'; c.style.height = h + 'px'; document.body.append(c); s = await stage().add(c, make, { still: true, state, after: () => drawn?.() }); };
    for (const [name, state] of j.states) { if (!s || j.fresh) { s?.remove(); c?.remove(); await open(state); s.show(true); } const once = new Promise((r) => { drawn = r; }); s.set(state); await once; await send(c, name + (k ? '-s' : ''), j.quality); }
    await fetch('/log/' + j.name + (k ? ' phone' : ' desktop')); const keep = s; s = null; setTimeout(() => keep.remove(), 0); c.remove(); } } } catch (e) { await fetch('/log/' + encodeURIComponent(e.stack)); }
await fetch('/done');</script>`;
const TYPE = { '.js': 'text/javascript', '.webp': 'image/webp' }; let chrome;
const server = http.createServer((q, s) => {
  const path = decodeURIComponent(q.url.split('?')[0]);
  if (path === '/') { s.setHeader('content-type', 'text/html'); s.end(page); return; }
  if (path.startsWith('/log/')) { console.log(path.slice(5)); s.end(); return; }
  if (path === '/done') { s.end(); chrome.kill(); server.close(); return; }
  if (path.startsWith('/save/') && /^[a-zA-Z0-9-]+$/.test(path.slice(6))) { const b = []; q.on('data', (d) => b.push(d)); q.on('end', () => { writeFileSync(join(OUT, `${path.slice(6)}.webp`), Buffer.concat(b)); s.end(); }); return; }
  const base = join(ROOT, path); const f = [base, `${base}.js`].find((x) => existsSync(x) && statSync(x).isFile());
  if (!f || !/^\/((components\/(pavers|remodel|siding|building|business|roof|garden|water)|data)|node_modules\/three)\//.test(path)) { s.writeHead(404); s.end(); return; }
  s.setHeader('content-type', TYPE[extname(f)] ?? 'application/octet-stream'); s.end(readFileSync(f));
}).listen(0, '127.0.0.1', () => {
  const dir = mkdtempSync(join(tmpdir(), 'posters-'));
  chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--user-data-dir=${dir}`, '--window-size=1500,900', '--no-first-run', '--ignore-gpu-blocklist', `http://127.0.0.1:${server.address().port}/`], { stdio: 'ignore' });
  chrome.on('exit', () => { server.close(); setTimeout(() => rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }), 300); });
});
}
