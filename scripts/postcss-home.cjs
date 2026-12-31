// The home page's own stylesheet (page speed, December 31 2026). app/home.css holds only a marker; when the site is built, this fills it with the rules of
// app/globals.css the home page can use, in the same order, about a third of the whole. So styles are still written in one place, app/globals.css. While
// developing it is simply the whole file, so nothing can look different by surprise. Set in postcss.config.mjs.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { used, prune } = require('./css-used.cjs');

module.exports = () => ({
  postcssPlugin: 'gcr-home-css',
  Once(tree, { result, postcss }) {
    const from = tree.source?.input?.file || result.opts.from || '';
    if (!/app[\\/]home\.css$/.test(from)) return;
    const root = process.cwd(), path = join(root, 'app/globals.css');
    const all = postcss.parse(readFileSync(path, 'utf8'), { from: path });
    result.messages.push({ type: 'dependency', plugin: 'gcr-home-css', file: path, parent: from });
    if (process.env.NODE_ENV === 'production') prune(all, used(root, ['app/page.js', 'app/layout.js']));
    tree.removeAll();
    tree.append(all.nodes);
  },
});
module.exports.postcss = true;
