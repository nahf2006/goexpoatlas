// يستقبل اقتراحات تصحيح معلومات المعارض («أنا المنظّم / صحّح هذه المعلومة») ويحفظها في Supabase للمراجعة.
// Receives "suggest a correction" submissions from fair pages and stores them in Supabase (table: fair_corrections).
// الإيميل اختياري ولا يُعرض أبداً في /api/corrections.
import { SB_URL, SB_KEY } from './_sb.js';
const FIELDS = ['dates', 'venue', 'name', 'website', 'figures', 'status', 'other'];
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
export async function onRequestPost({ request }) {
  let b = {};
  try { b = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  if (b.hp) return json({ ok: true }); // honeypot: bots fill the hidden field
  const slug = String(b.slug || ''), field = String(b.field || ''), value = String(b.value || '').trim(), src = String(b.src || '').trim(), email = String(b.email || '').trim();
  if (!/^[a-z0-9-]{1,120}$/.test(slug) || !FIELDS.includes(field) || value.length < 3 || value.length > 1000 || !/^https:\/\/\S{4,490}$/.test(src) || (email && !/^[^\s@]{1,100}@[^\s@]{1,90}\.[^\s@]{2,}$/.test(email)))
    return json({ ok: false, error: 'invalid' }, 400);
  const rec = { fair_slug: slug, field, value, source_url: src, is_organizer: b.org === true, contact_email: email || null, country: String((request.cf && request.cf.country) || '').slice(0, 4) };
  const r = await fetch(SB_URL + '/rest/v1/fair_corrections', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(rec) });
  return r.ok ? json({ ok: true }) : json({ ok: false, error: 'store_unavailable' }, 503);
}
