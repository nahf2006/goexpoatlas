// إحصائيات يوم (أرقام مجمّعة فقط) — GET /api/stats?day=YYYY-MM-DD
import { SB_URL, SB_KEY } from './_sb.js';
export async function onRequestGet({ request }) {
  const u = new URL(request.url);
  let day = u.searchParams.get('day');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || '')) {
    const d = new Date(Date.now() + 3 * 3600e3 - 864e5); // yesterday, Riyadh time
    day = d.toISOString().slice(0, 10);
  }
  const r = await fetch(SB_URL + '/rest/v1/rpc/visit_stats', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ d: day }) });
  const body = await r.text();
  return new Response(r.ok ? body : JSON.stringify({ error: 'stats_unavailable', status: r.status, detail: body.slice(0, 300) }), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
