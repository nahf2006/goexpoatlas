// يولّد صفحات ثابتة لكل معرض ومدينة ودولة + sitemap.xml عشان Google يفهرسها.
// Generates static SEO pages for every exhibition, city and country, plus sitemap.xml.
// Run: node build/gen.mjs   (GitHub Action runs it automatically on every data update)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://goexpoatlas.com';
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const data = fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8');

// Pull CITY / TYPE / W definitions out of index.html (lines that start with them) and run them with data.js.
const grab = name => {
  const m = html.match(new RegExp('^const ' + name + '=.*$', 'm'));
  if (!m) throw new Error('missing ' + name + ' in index.html');
  return m[0];
};
const geoLine = html.match(/^GEO\.forEach\(.*$/m)[0];
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  data.replace(/^const /gm, 'var ') + '\n' +
  [grab('CITY'), grab('TYPE'), grab('W')].join('\n').replace(/^const /gm, 'var ') + '\n' +
  geoLine,
  ctx
);
const { REAL, VEN, CITY, TYPE, W, ADDR } = ctx;

const now = new Date(); now.setHours(0, 0, 0, 0);
const dt = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const ar = v => String(v || '').split('|')[0];
const en = v => { const p = String(v || '').split('|'); return p[1] || p[0]; };
const DNar = new Intl.DisplayNames(['ar'], { type: 'region' }), DNen = new Intl.DisplayNames(['en'], { type: 'region' });
const ctryAr = k => { try { return DNar.of(k.toUpperCase()); } catch { return k; } };
const ctryEn = k => { try { return DNen.of(k.toUpperCase()); } catch { return k; } };
const cityOf = ci => W.find(w => w.c.includes(ci));
const fmtAr = d => d.toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
const fmtEn = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const slugify = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'expo';

// Same id scheme as the app: e-{year}-{cc}-{city}-{index within that city's rows for that year, in data order}
const fairs = [];
const counters = {};
REAL.forEach(r => {
  const [ci, name, ti, s0, e0, ven, h, src, x] = r;
  const w = cityOf(ci); if (!w) return;
  const y = +s0.slice(0, 4), key = `${y}-${w.k}-${ci}`;
  const i = counters[key] = (counters[key] ?? -1) + 1;
  const s = dt(s0), e = dt(e0);
  fairs.push({ ci, cc: w.k, name, ti, s, e, ven: VEN[ven] ? ven : '', h, src, x: x || {}, id: `e-${key}-${i}`, past: e < now });
});

// Unique slugs
const used = new Set();
fairs.forEach(f => {
  let b = slugify(f.name + '-' + en(CITY[f.ci] || f.ci)), s = b, n = 2;
  while (used.has(s)) s = `${b}-${n++}`;
  used.add(s); f.slug = s;
});

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.7;color:#13262b;background:#f6fafa}
a{color:#0e5560}header{background:#0b3d45;color:#fff;padding:14px 18px}header a{color:#fff;text-decoration:none;font-weight:700}
main{max-width:860px;margin:0 auto;padding:18px}.card{background:#fff;border:1px solid #d7e5e7;border-radius:16px;padding:18px;margin:14px 0}
h1{font-size:26px;line-height:1.3;margin:6px 0 8px}h2{font-size:20px;margin:18px 0 8px}dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}
dt{color:#5b7378}dd{margin:0;font-weight:600}.cta{display:inline-block;background:#ff6b3d;color:#fff;font-weight:700;border-radius:12px;padding:12px 18px;text-decoration:none;margin:6px 0}
.tag{display:inline-block;font-size:13px;font-weight:700;border-radius:20px;padding:3px 12px;background:#2e9e6b;color:#fff}.tag.g{background:#ddd;color:#444}.tag.r{background:#d64545}.tag.y{background:#f6b73c;color:#3a2600}
.en{direction:ltr;text-align:left}ul.l{list-style:none;padding:0;margin:0}ul.l li{padding:10px 0;border-bottom:1px solid #e6eff0}small,.mut{color:#5b7378}
footer{text-align:center;color:#5b7378;font-size:14px;padding:24px}@media(max-width:600px){dl{grid-template-columns:1fr;gap:0}dt{margin-top:10px;font-size:14px}}`;

const page = ({ title, desc, url, body, jsonld }) => `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:site_name" content="أطلس المعارض · Expo Atlas">
<meta property="og:image" content="${SITE}/og.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE}/og.jpg">${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
<style>${CSS}</style></head><body><header><a href="/">● أطلس المعارض · Expo Atlas</a></header><main>${body}</main>
<script>try{var v=localStorage.getItem('expoVid');if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('expoVid',v)}fetch('/api/hit',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({p:location.pathname,r:document.referrer,v:v})})}catch(e){}</script>
<footer>أطلس المعارض · Expo Atlas — <a href="/">goexpoatlas.com</a> · <a href="/#explore">استكشف كل المعارض</a> · <a href="/#add">أضف معرضك</a></footer></body></html>`;

const status = f => f.past ? ['g', 'انتهى', 'Ended'] : f.x.st === 2 ? ['r', 'ملغي', 'Cancelled'] : f.x.st === 1 ? ['y', 'مؤجّل', 'Postponed'] : f.x.book === 0 ? ['g', 'غير متاح للتسجيل', 'Registration not available'] : ['', 'متاح للحجز', 'Open for booking'];
const audAr = ['للمختصين فقط', 'مفتوح للجمهور', 'للمختصين والجمهور'], audEn = ['Trade visitors only', 'Open to the public', 'Trade and public'];
const feeAr = ['مجاني', 'مدفوع', 'مجاني مع تسجيل مسبق'], feeEn = ['Free', 'Paid', 'Free with pre-registration'];
const cycAr = { y: 'سنوي', '2y': 'كل سنتين', '3y': 'كل 3 سنوات', '4y': 'كل 4 سنوات', h: 'مرتين في السنة', o: 'مرة واحدة' };
const cycEn = { y: 'Annual', '2y': 'Every 2 years', '3y': 'Every 3 years', '4y': 'Every 4 years', h: 'Twice a year', o: 'One-off' };
const num = n => typeof n === 'number' ? n.toLocaleString('en-US') + (n >= 1000 ? '+' : '') : esc(n);
const httpsOk = u => /^https:\/\//.test(u || '');

const out = (rel, content) => {
  const p = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
};

// Wipe old generated folders so removed fairs disappear
for (const d of ['fairs', 'city', 'country']) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });

const baseN = n => n.replace(/\s*\(?(19|20)\d{2}(\/\d{2})?\)?\s*$/, '').trim().toLowerCase();
const urls = ['/'];

for (const f of fairs) {
  const cityAr = ar(CITY[f.ci]), cityEn = en(CITY[f.ci]), cAr = ctryAr(f.cc), cEn = ctryEn(f.cc);
  const venAr = f.ven ? ar(VEN[f.ven]) : '', venEn = f.ven ? en(VEN[f.ven]) : '';
  const tAr = ar(TYPE[f.ti]), tEn = en(TYPE[f.ti]);
  const [sc, sAr, sEn] = status(f), x = f.x;
  const addr = ADDR && ADDR[f.ven];
  const url = `/fairs/${f.slug}/`;
  const days = Math.round((f.e - f.s) / 864e5) + 1;
  const descAr = x.desc ? ar(x.desc) : `${f.name} معرض ${tAr} في ${cityAr}، ${cAr} من ${fmtAr(f.s)} إلى ${fmtAr(f.e)}${venAr ? ' في ' + venAr : ''}.`;
  const descEn = x.desc ? en(x.desc) : `${f.name} is a ${tEn} exhibition in ${cityEn}, ${cEn}, from ${fmtEn(f.s)} to ${fmtEn(f.e)}${venEn ? ' at ' + venEn : ''}.`;
  const row = (a, b, v) => v == null || v === '' ? '' : `<dt>${a} · <span class="en">${b}</span></dt><dd>${v}</dd>`;
  const eds = fairs.filter(g => g.ci === f.ci && g !== f && baseN(g.name) === baseN(f.name)).sort((a, b) => a.s - b.s);
  const body = `<p class="mut"><a href="/">الرئيسية</a> › <a href="/country/${f.cc}/">${esc(cAr)}</a> › <a href="/city/${f.ci}/">${esc(cityAr)}</a></p>
<div class="card"><span class="tag ${sc}">${esc(sAr)} · ${esc(sEn)}</span>
<h1>${esc(f.name)}</h1><p>${esc(descAr)}</p><p class="en">${esc(descEn)}</p>
${f.past || x.st === 2 || x.book === 0 ? '' : `<a class="cta" href="/#f-${f.slug}">احجز زيارتك مجاناً · Book your visit</a>`}</div>
<div class="card"><dl>
${row('القطاع', 'Industry', esc(tAr + ' · ' + tEn))}
${row('التاريخ', 'Dates', esc(`${fmtAr(f.s)} – ${fmtAr(f.e)}`) + `<br><span class="en">${esc(fmtEn(f.s) + ' – ' + fmtEn(f.e))}</span>`)}
${row('المدة', 'Duration', `${days} ${days >= 3 && days <= 10 ? 'أيام' : 'يوم'} · ${days} day${days > 1 ? 's' : ''}`)}
${row('المدينة', 'City', esc(`${cityAr}، ${cAr} · ${cityEn}, ${cEn}`))}
${row('المكان', 'Venue', venAr ? esc(`${venAr} · ${venEn}`) : null)}
${row('العنوان', 'Address', addr && addr[0] ? esc(`${addr[0]} · ${addr[1]}`) : null)}
${row('ساعات العمل', 'Opening hours', x.hrs ? esc(x.hrs) : f.h != null ? `${f.h}:00` : null)}
${row('الجهة المنظمة', 'Organiser', x.org ? esc(x.org) : null)}
${row('الدورة', 'Edition', x.ed != null ? num(x.ed) : null)}
${row('الدورية', 'Frequency', x.cyc && cycAr[x.cyc] ? `${cycAr[x.cyc]} · ${cycEn[x.cyc]}` : null)}
${row('الجمهور', 'Audience', [0, 1, 2].includes(x.aud) ? `${audAr[x.aud]} · ${audEn[x.aud]}` : null)}
${row('الدخول', 'Entry', [0, 1, 2].includes(x.fee) ? `${feeAr[x.fee]} · ${feeEn[x.fee]}` : null)}
${row('التذاكر', 'Tickets', x.tix ? esc(ar(x.tix) + ' · ' + en(x.tix)) : null)}
${row('المعروضات', 'Products', x.prod ? esc(ar(x.prod)) + `<br><span class="en">${esc(en(x.prod))}</span>` : null)}
${row('العارضون', 'Exhibitors', x.exh != null ? num(x.exh) : null)}
${row('عارضون دوليون', 'International exhibitors', x.iexh != null ? num(x.iexh) : null)}
${row('الزوار', 'Visitors', x.vis != null ? num(x.vis) : null)}
${row('زوار دوليون', 'International visitors', x.ivis != null ? num(x.ivis) : null)}
${row('الدول المشاركة', 'Countries', x.cty != null ? num(x.cty) : null)}
${row('المساحة', 'Space', x.area != null ? num(x.area) + ' m²' : null)}
${row('أرقام موثّقة', 'Audited by', x.cert ? esc(x.cert) : null)}
${row('الموقع الرسمي', 'Website', httpsOk(x.web) ? `<a href="${esc(x.web)}" rel="noopener">${esc(new URL(x.web).hostname.replace('www.', ''))}</a>` : null)}
${row('تسجيل الزوار', 'Registration', httpsOk(x.reg) ? `<a href="${esc(x.reg)}" rel="noopener">${esc(new URL(x.reg).hostname.replace('www.', ''))}</a>` : null)}
${row('المصدر', 'Source', httpsOk(f.src) ? `<a href="${esc(f.src)}" rel="noopener nofollow">${esc(new URL(f.src).hostname.replace('www.', ''))}</a>` : null)}
</dl><p><small>التواريخ من مصادر منشورة وقد تتغير، تأكد من موقع المنظّم قبل الحضور. · Dates come from published sources and may change.</small></p>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((venEn ? venEn + ', ' : '') + cityEn)}" rel="noopener">الخريطة والاتجاهات · Map &amp; directions ↗</a></p></div>
${eds.length ? `<div class="card"><h2>دورات هذا المعرض · Other editions</h2><ul class="l">${eds.map(g => `<li><a href="/fairs/${g.slug}/">${esc(g.name)}</a> <small>— ${esc(fmtEn(g.s))}</small></li>`).join('')}</ul></div>` : ''}
<div class="card"><a href="/city/${f.ci}/">كل معارض ${esc(cityAr)} · All exhibitions in ${esc(cityEn)}</a></div>`;
  const ev = {
    '@context': 'https://schema.org', '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/' + (x.st === 2 ? 'EventCancelled' : x.st === 1 ? 'EventPostponed' : 'EventScheduled'),
    description: descEn, url: SITE + url,
    location: { '@type': 'Place', name: venEn || cityEn, address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: cityEn, addressCountry: f.cc.toUpperCase() } },
  };
  if (x.org) ev.organizer = { '@type': 'Organization', name: x.org, url: httpsOk(x.web) ? x.web : undefined };
  if ([0, 2].includes(x.fee)) ev.isAccessibleForFree = true;
  out(url, page({ title: `${f.name} — ${cityEn}, ${cEn} | ${fmtEn(f.s)} | أطلس المعارض`, desc: `${descAr} ${descEn}`.slice(0, 300), url, body, jsonld: ev }));
  urls.push(url);
}

const list = L => `<ul class="l">${L.map(f => { const [sc, sAr] = status(f); return `<li><a href="/fairs/${f.slug}/"><b>${esc(f.name)}</b></a><br><small>${esc(fmtAr(f.s))} – ${esc(fmtAr(f.e))} · ${esc(ar(TYPE[f.ti]))}</small> <span class="tag ${sc}">${esc(sAr)}</span></li>`; }).join('')}</ul>`;

for (const w of W) {
  const cAr = ctryAr(w.k), cEn = ctryEn(w.k);
  let total = 0;
  for (const ci of w.c) {
    const L = fairs.filter(f => f.ci === ci).sort((a, b) => a.s - b.s), up = L.filter(f => !f.past), past = L.filter(f => f.past).reverse();
    total += up.length;
    if (!L.length) continue;
    const cityAr = ar(CITY[ci]), cityEn = en(CITY[ci]), url = `/city/${ci}/`;
    out(url, page({
      title: `معارض ${cityAr} ${now.getFullYear()}–${now.getFullYear() + 1} | Exhibitions in ${cityEn}, ${cEn} | أطلس المعارض`,
      desc: `كل المعارض القادمة في ${cityAr}، ${cAr}: التواريخ والأماكن والتفاصيل والحجز المجاني. Upcoming trade shows and exhibitions in ${cityEn}, ${cEn}.`,
      url,
      body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/country/${w.k}/">${esc(cAr)}</a></p><div class="card"><h1>معارض ${esc(cityAr)} القادمة<br><span class="en" style="font-size:20px">Upcoming exhibitions in ${esc(cityEn)}</span></h1><p>${up.length} معرض قادم · ${up.length} upcoming</p><a class="cta" href="/#c-${w.k}-${ci}">افتح في الموقع · Open in Expo Atlas</a></div>
<div class="card">${up.length ? list(up) : '<p>لا توجد معارض قادمة مسجّلة حالياً.</p>'}</div>${past.length ? `<div class="card"><h2>معارض منتهية · Past exhibitions</h2>${list(past.slice(0, 30))}</div>` : ''}`,
      jsonld: { '@context': 'https://schema.org', '@type': 'ItemList', name: `Exhibitions in ${cityEn}`, itemListElement: up.slice(0, 50).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
    }));
    urls.push(url);
  }
  const cities = w.c.map(ci => ({ ci, n: fairs.filter(f => f.ci === ci && !f.past).length })).filter(c => fairs.some(f => f.ci === c.ci));
  if (!cities.length) continue;
  const url = `/country/${w.k}/`;
  const up = fairs.filter(f => f.cc === w.k && !f.past).sort((a, b) => a.s - b.s);
  out(url, page({
    title: `معارض ${cAr} ${now.getFullYear()}–${now.getFullYear() + 1} | Trade shows in ${cEn} | أطلس المعارض`,
    desc: `دليل المعارض القادمة في ${cAr} حسب المدينة: ${cities.map(c => ar(CITY[c.ci])).join('، ')}. Upcoming exhibitions and trade shows in ${cEn}.`,
    url,
    body: `<p class="mut"><a href="/">الرئيسية</a></p><div class="card"><h1>معارض ${esc(cAr)}<br><span class="en" style="font-size:20px">Exhibitions in ${esc(cEn)}</span></h1><p>${total} معرض قادم في ${cities.length} مدن · ${total} upcoming</p><a class="cta" href="/#c-${w.k}">افتح في الموقع · Open in Expo Atlas</a></div>
<div class="card"><h2>المدن · Cities</h2><ul class="l">${cities.map(c => `<li><a href="/city/${c.ci}/"><b>${esc(ar(CITY[c.ci]))}</b> · ${esc(en(CITY[c.ci]))}</a> <small>— ${c.n} قادم</small></li>`).join('')}</ul></div>
<div class="card"><h2>أقرب المعارض · Next exhibitions</h2>${list(up.slice(0, 40))}</div>`,
  }));
  urls.push(url);
}

const today = iso(now);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><changefreq>${u === '/' || u.startsWith('/city') || u.startsWith('/country') ? 'daily' : 'weekly'}</changefreq><priority>${u === '/' ? '1.0' : u.startsWith('/fairs') ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`generated ${fairs.length} fair pages, ${urls.length} urls`);
