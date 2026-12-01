// يسجّل زيارة: يأخذ الدولة من Cloudflare ويحفظها في Supabase (بدون أي بيانات شخصية)
import { SB_URL, SB_KEY } from './_sb.js';
const clip = (s, n) => String(s || '').slice(0, n);
export async function onRequestPost({ request, waitUntil }) {
  let b = {};
  try { b = await request.json(); } catch (e) {}
  const ua = request.headers.get('user-agent') || '';
  if (!ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|phantom|selenium|puppeteer|playwright|python|curl|wget|axios|node-fetch|go-http|java\/|okhttp|monitor|uptime|pingdom|scan/i.test(ua)) return new Response(null, { status: 204 });
  if (!b.v || !b.p) return new Response(null, { status: 204 });
  let ref = '';
  try { const u = new URL(b.r || ''); if (u.hostname && !u.hostname.endsWith('goexpoatlas.com') && !u.hostname.endsWith('pages.dev')) ref = u.hostname.replace(/^www\./, ''); } catch (e) {}
  const rec = { country: clip(request.cf && request.cf.country, 4), path: clip(b.p, 300), ref: clip(ref, 300), vid: clip(b.v, 40) };
  waitUntil(fetch(SB_URL + '/rest/v1/visits', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(rec) }));
  return new Response(null, { status: 204 });
}
