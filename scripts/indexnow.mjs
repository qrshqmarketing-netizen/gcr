// Tells Bing and the other IndexNow search engines (ChatGPT search and Copilot draw on Bing) that pages changed. Run it after a deploy:
//   node scripts/indexnow.mjs            every address in the live sitemap
//   node scripts/indexnow.mjs /roofing/  only these
// The key is public by design: public/<key>.txt proves the site is ours. Google doesn't use IndexNow; it reads the sitemap.
const HOST = 'goldencityremodeling.com', KEY = '354108890deec74d157099c3ee1ff940';
const only = process.argv.slice(2);
const map = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = only.length ? only.map((p) => `https://${HOST}${p}`) : [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }) });
console.log(`${urlList.length} addresses sent, answer ${res.status} ${res.statusText}`);
