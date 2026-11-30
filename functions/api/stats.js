// إحصائيات الزوار (أرقام مجمّعة فقط)
// GET /api/stats            → أمس واليوم اللي قبله بتوقيت الرياض
// GET /api/stats?day=YYYY-MM-DD → يوم محدد
import { SB_URL, SB_KEY } from './_sb.js';
const riyadhDay = offsetDays => new Date(Date.now() + 3 * 3600e3 + offsetDays * 864e5).toISOString().slice(0, 10);
async function stats(day) {
  const r = await fetch(SB_URL + '/rest/v1/rpc/visit_stats', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ d: day }) });
  const body = await r.text();
  return r.ok ? JSON.parse(body) : { error: 'stats_unavailable', status: r.status, detail: body.slice(0, 300) };
}
export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams.get('day');
  const out = /^\d{4}-\d{2}-\d{2}$/.test(q || '') ? await stats(q) : { yesterday: await stats(riyadhDay(-1)), day_before: await stats(riyadhDay(-2)), today_so_far: await stats(riyadhDay(0)) };
  return new Response(JSON.stringify(out), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
