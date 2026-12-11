// قائمة اقتراحات التصحيح المعلّقة (بدون أي إيميل) — يقرأها workflow ليلي ويحفظها في agents/corrections/pending.json للرحّالين.
// Pending correction suggestions WITHOUT emails, for the nightly workflow that hands them to the data agents.
import { SB_URL, SB_KEY } from './_sb.js';
export async function onRequestGet() {
  const r = await fetch(SB_URL + '/rest/v1/rpc/pending_corrections', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: '{}' });
  const body = await r.text();
  return new Response(r.ok ? body : JSON.stringify({ error: 'corrections_unavailable', status: r.status }), { status: r.ok ? 200 : 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
