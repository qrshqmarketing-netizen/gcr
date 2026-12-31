import { NextResponse } from 'next/server';
import { PATHS } from './data/paths';

// Unknown addresses get a real 404. Without this, a page address that isn't in the list is rendered by app/[...slug]/page.js after its
// shell has started streaming, which keeps a 200 status (a "soft 404" to search engines). The rewrite shows the site's not-found page.
const KNOWN = new Set(PATHS);

export function proxy(request) {
  let path = request.nextUrl.pathname;
  if (!path.endsWith('/')) path += '/';
  if (path === '/' || path === '/mcp/' || path === '/mcp/server-card/' || path.startsWith('/v1/') || KNOWN.has(path)) return NextResponse.next();
  return NextResponse.rewrite(new URL('/_missing/', request.url), { status: 404 });
}

// Pages only: not the API, Next's own files, images or files with an extension
export const config = { matcher: ['/((?!api/|_next/|_vercel|.*\\..*).*)'] };
