import { feedXml } from '@/data/knowledge';

// /feed.xml: the blog as RSS 2.0.
export function GET() {
  return new Response(feedXml(), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
