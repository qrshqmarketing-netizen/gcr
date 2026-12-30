import { BUSINESS, SITE_URL } from '@/data/site';
import { connectSteps } from './mcp';
import { TOOLS } from './mcpTools';

// Who the site's MCP server says it is (app/mcp/route.js, the server card and the files in /.well-known/)
export const SERVER = {
  name: 'com.goldencityremodeling/site',
  slug: 'golden-city-remodeling',
  title: BUSINESS.legalName,
  description: 'Look up remodeling services, cities and photos, and request a free consultation in California.', // at most 100 characters
  version: '1.0.0',
  siteUrl: SITE_URL,
  icon: '/apple-icon.png',
  fallback: `Call ${BUSINESS.phone}.`,
  instructions:
    `Tools for ${SITE_URL}, the site of Golden City Remodeling, a luxury home remodeling contractor in California. Answer from the tools and link the page an answer comes from. ` +
    'Don’t quote prices or timelines: the site gives none, and the consultation is free. request_consultation is the only tool that sends anything: use it only with the person’s own details and their clear yes.',
  tools: TOOLS,
  page: () => page(),
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// What a person sees at /mcp/ (linked from the footer)
function page() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Connect your AI assistant to Golden City Remodeling</title>
<meta name="description" content="Connect Claude, ChatGPT or another AI assistant to Golden City Remodeling to look up services, cities and photos and request a free consultation.">
<link rel="canonical" href="${SITE_URL}/mcp/"><link rel="icon" href="/favicon.ico">
<link rel="alternate" type="application/ai-catalog+json" href="/.well-known/ai-catalog.json">
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#4f4f4e;font:17px/1.65 Jost,"Century Gothic",ui-sans-serif,system-ui,sans-serif}
main{max-width:860px;margin:0 auto;padding:36px 20px 80px}img{display:block;height:64px;width:auto}
h1,h2{color:#3c5164;font-family:"Open Sans",ui-sans-serif,system-ui,sans-serif;font-weight:300;line-height:1.2;text-wrap:balance}h1{margin:52px 0 16px;font-size:clamp(31px,5vw,48px)}h2{margin:56px 0 8px;font-size:clamp(24px,3vw,32px)}
h3{margin:0;color:#3c5164;font-size:18px;font-weight:600}p{margin:0 0 12px;max-width:64ch}a{color:#7a5c0b}
.row{padding:22px 0;border-top:1px solid #e6dfd2}.row p{margin:4px 0 12px}
.copy{display:flex;gap:10px;align-items:flex-start;background:#fbf7ee;border:1px solid #e6dfd2;padding:10px 10px 10px 16px}
.copy code{flex:1;min-width:0;padding:7px 0;font:14px/1.55 ui-monospace,Menlo,monospace;color:#3c3c3b;white-space:pre-wrap;overflow-wrap:anywhere}
button{flex:none;min-height:44px;padding:0 18px;border:0;background:#916e0e;color:#fff;font:600 14px/1 inherit;font-family:inherit;cursor:pointer}button:hover{background:#735708}:focus-visible{outline:3px solid #c9961a;outline-offset:3px}
ul{margin:16px 0 0;padding:0;list-style:none}li{padding:14px 0;border-top:1px solid #e6dfd2}li b{color:#3c5164}li span{display:block}
</style></head><body><main>
<a href="/" title="Golden City Remodeling home"><img src="/images/gcr-logo-full-small.webp" alt="Golden City Remodeling" title="Golden City Remodeling" width="154" height="64"></a>
<h1>Connect your AI assistant to Golden City Remodeling</h1>
<p>Your assistant can look up our services, cities and design photos, and send us a request for a free consultation once you say yes. It’s free and needs no account.</p>
${connectSteps(SERVER).map((s, i) => `<section class="row"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="copy"><code id="c${i}">${esc(s.copy)}</code><button type="button" data-copy="c${i}" aria-label="Copy for ${esc(s.title)}">Copy</button></div></section>`).join('\n')}
<h2>What it can do</h2>
<ul>${TOOLS.map((t) => `<li><b>${esc(t.title)}</b><span>${esc(t.description.split(/(?<=\.) /)[0])}</span></li>`).join('')}</ul>
<h2>Rather talk to a person?</h2>
<p>Call <a href="${BUSINESS.tel}" title="Call Golden City Remodeling">${BUSINESS.phone}</a> or <a href="/free-estimates/" title="Book a free luxury remodeling consultation">book a free consultation</a>. How we handle your details is in our <a href="/privacy-policy/" title="Golden City Remodeling privacy policy">privacy policy</a>.</p>
</main><script>
addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const c=document.getElementById(b.dataset.copy);try{await navigator.clipboard.writeText(c.textContent);b.textContent='Copied'}catch{getSelection().selectAllChildren(c);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1600)})
</script></body></html>`;
}
