// Takes rules out of app/globals.css whose classes no page can produce any more (page speed, December 31 2026; the stylesheet holds up the first paint of
// every page). Run: node scripts/css-unused.mjs [--list] [--write]; without --write it only reports. Look at the pages after a --write.
import { readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';
import tools from './css-used.cjs';

const root = new URL('..', import.meta.url).pathname, path = `${root}app/globals.css`;
const css = readFileSync(path, 'utf8'), tree = postcss.parse(css);
const u = tools.used(root, ['app']), gone = tools.prune(tree, u);
const out = tree.toString().replace(/\n{3,}/g, '\n\n');
console.log(u.files.size, 'files used;', gone.length, 'rules nothing uses;', Math.round(css.length / 1024), 'KB ->', Math.round(out.length / 1024), 'KB');
if (process.argv.includes('--list')) console.log(gone.join('\n'));
if (process.argv.includes('--write')) writeFileSync(path, out);
