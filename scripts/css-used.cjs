// Which styles can a page use? Shared by scripts/css-unused.mjs (takes dead rules out of app/globals.css) and scripts/postcss-home.cjs (cuts the home page's
// own stylesheet). It follows the imports from the given files to every file that is really used, collects every word in them, and keeps a selector only when
// each of its classes is among them. Class names built from pieces (`x-${n}`) count by their beginning.
const { existsSync, readFileSync, readdirSync, statSync } = require('node:fs');
const { dirname, join, resolve } = require('node:path');

const split = (s) => { const out = []; let d = 0, at = 0; for (let i = 0; i < s.length; i++) { if ('(['.includes(s[i])) d++; else if (')]'.includes(s[i])) d--; else if (s[i] === ',' && !d) { out.push(s.slice(at, i)); at = i + 1; } } return [...out, s.slice(at)]; };

function used(root, entries) {
  const files = new Set();
  const find = (p) => [p, `${p}.js`, `${p}.jsx`, `${p}/index.js`].find((f) => existsSync(f) && statSync(f).isFile());
  const visit = (f) => {
    if (!f || files.has(f) || !/\.jsx?$/.test(f)) return;
    files.add(f);
    for (const m of readFileSync(f, 'utf8').matchAll(/(?:from\s+|import\s*\(?\s*)['"]([^'"]+)['"]/g)) {
      if (m[1].startsWith('@/')) visit(find(join(root, m[1].slice(2))));
      else if (m[1].startsWith('.')) visit(find(resolve(dirname(f), m[1])));
    }
  };
  const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(join(d, e.name)) : visit(join(d, e.name))));
  entries.forEach((e) => (statSync(join(root, e)).isDirectory() ? walk(join(root, e)) : visit(join(root, e))));
  const words = new Set(), starts = new Set();
  for (const f of files) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/[A-Za-z_][\w-]*/g)) words.add(m[0]);
    for (const m of s.matchAll(/([A-Za-z_][\w-]*-)\$\{/g)) starts.add(m[1]);
    for (const m of s.matchAll(/['"]([A-Za-z_][\w-]*-)['"]\s*\+/g)) starts.add(m[1]);
  }
  const known = (c) => words.has(c) || [...starts].some((p) => c.startsWith(p) && c !== p);
  const alive = (sel) => {
    let s = sel, m;
    while ((m = /:(not|is|where|has)\(/.exec(s))) {
      let d = 1, i = m.index + m[0].length; const from = i;
      for (; d && i < s.length; i++) d += s[i] === '(' ? 1 : s[i] === ')' ? -1 : 0;
      if (m[1] !== 'not' && !split(s.slice(from, i - 1)).some(alive)) return false;
      s = s.slice(0, m.index) + s.slice(i);
    }
    return [...s.replace(/\[[^\]]*\]/g, '').matchAll(/\.([A-Za-z_][\w-]*)/g)].every((x) => known(x[1]));
  };
  return { files, words, alive };
}

// Takes the rules no used file can show out of `tree` (a postcss Root), with the animations and comments that belong only to them
function prune(tree, { words, alive }) {
  const gone = [], notes = [];
  const mark = (box) => { let run = null; box.each((n) => { if (n.type === 'comment') { run = { c: n, nodes: [] }; notes.push(run); } else run?.nodes.push(n); }); };
  mark(tree); tree.walkAtRules('media', mark);
  tree.walkRules((r) => {
    if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
    const all = split(r.selector), keep = all.filter((s) => alive(s.trim()));
    if (!keep.length) {
      gone.push(r.selector.slice(0, 90)); let p = r.parent; r.remove();
      while (p && p.type === 'atrule' && !p.nodes.some((x) => x.type !== 'comment')) { const q = p.parent; p.remove(); p = q; }
    } else if (keep.length !== all.length) r.selector = keep.map((s) => s.trim()).join(', ');
  });
  for (let again = true; again;) {
    again = false; const rest = tree.toString().replace(/@keyframes\s+[\w-]+/g, '');
    tree.walkAtRules('keyframes', (k) => { if (!new RegExp(`(^|[^\\w-])${k.params}([^\\w-]|$)`).test(rest) && !words.has(k.params)) { k.remove(); again = true; } });
  }
  for (const n of notes) if (n.nodes.length && n.nodes.every((x) => !x.parent)) n.c.remove();
  return gone;
}
module.exports = { used, prune };
