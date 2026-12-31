import { join } from 'node:path';

// app/home.css is cut from app/globals.css when the site is built: see scripts/postcss-home.cjs
export default { plugins: { [join(process.cwd(), 'scripts/postcss-home.cjs')]: {} } };
