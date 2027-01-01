// يولّد صفحات ثابتة لكل معرض ومدينة ودولة + sitemap.xml عشان Google يفهرسها.
// Generates static SEO pages for every exhibition, city and country, plus sitemap.xml.
// Run: node build/gen.mjs   (GitHub Action runs it automatically on every data update)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';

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
const ORG_ALIAS = ctx.ORG_ALIAS && typeof ctx.ORG_ALIAS === 'object' ? ctx.ORG_ALIAS : {};
const ORG_PARENT = ctx.ORG_PARENT && typeof ctx.ORG_PARENT === 'object' ? ctx.ORG_PARENT : {};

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

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;line-height:1.7;color:#1f2a33;background:#f6f4ee}
a{color:#2a4a5e}header{background:#1f3a4d;color:#fff;padding:14px 18px}header a{color:#fff;text-decoration:none;font-weight:700}
main{max-width:860px;margin:0 auto;padding:18px}.card{background:#fff;border:1px solid #ddd8cc;border-radius:16px;padding:18px;margin:14px 0}
h1{font-size:26px;line-height:1.3;margin:6px 0 8px}h2{font-size:20px;margin:18px 0 8px}dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;margin:0}
dt{color:#55616a}dd{margin:0;font-weight:600}.cta{display:inline-block;background:#b0502b;color:#fff;font-weight:700;border-radius:12px;padding:12px 18px;text-decoration:none;margin:6px 0}
.tag{display:inline-block;font-size:13px;font-weight:700;border-radius:20px;padding:3px 12px;background:#3f6b4a;color:#fff}.tag.g{background:#ddd;color:#444}.tag.r{background:#d64545}.tag.y{background:#f6b73c;color:#3a2600}
.en{direction:ltr;text-align:left}.ok{color:#3f6b4a;font-weight:600;font-size:14px;margin:6px 0}.fx label{display:block;margin:10px 0;font-size:14px;color:#55616a}.fx input,.fx select,.fx textarea{display:block;width:100%;margin-top:4px;padding:9px 10px;border:1px solid #d6d0c3;border-radius:10px;font:inherit;color:#1f2a33;background:#fff}.fx .ck input{display:inline;width:auto;margin:0 0 0 6px}.fx button{border:0;cursor:pointer;font:inherit;font-weight:700}#fix summary{cursor:pointer;font-weight:700;color:#2a4a5e}.chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0}.chips a{display:inline-block;padding:5px 12px;border-radius:20px;background:#fff;border:1px solid #ddd8cc;text-decoration:none;font-size:14px}ul.l{list-style:none;padding:0;margin:0}ul.l li{padding:10px 0;border-bottom:1px solid #ece8de}small,.mut{color:#55616a}
footer{text-align:center;color:#55616a;font-size:14px;padding:24px}dd{min-width:0;overflow-wrap:anywhere}@media(max-width:600px){dl{grid-template-columns:minmax(0,1fr);gap:0}dt{margin-top:10px;font-size:14px}}`;

// Pages that also exist in English under /en/ (same path). Arabic stays x-default.
const hasEn = u => u === '/' || /^\/(fairs|city|country|venue|organizer|show|exhibitor-lists|industry|month|this-week)\//.test(u) || u === '/guide/';
const arOf = u => u.replace(/^\/(en|zh)\//, '/');
// Simplified-Chinese edition (/zh/): home, fair, city, country and industry pages (for Baidu & Chinese visitors)
const hasZh = u => u === '/' || /^\/(fairs|city|country|industry)\/[^/]+\/$/.test(u);
const hreflang = u => { const a = arOf(u); return hasEn(a) ? `<link rel="alternate" hreflang="ar" href="${SITE}${a}"><link rel="alternate" hreflang="en" href="${SITE}/en${a}">${hasZh(a) ? `<link rel="alternate" hreflang="zh-Hans" href="${SITE}/zh${a}">` : ''}<link rel="alternate" hreflang="x-default" href="${SITE}${a}">` : ''; };
const page = ({ title, desc, url, body, jsonld, lang }) => `<!DOCTYPE html>
<html lang="${lang === 'zh' ? 'zh-CN" dir="ltr' : lang === 'en' ? 'en" dir="ltr' : 'ar" dir="rtl'}"><head><meta charset="utf-8">${lang === 'zh' ? '<meta http-equiv="Content-Language" content="zh-CN"><meta name="applicable-device" content="pc,mobile">' : ''}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">${hreflang(url)}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:site_name" content="${lang === 'zh' ? 'Expo Atlas 展会地图' : lang === 'en' ? 'Expo Atlas' : 'أطلس المعارض · Expo Atlas'}">
<meta property="og:image" content="${SITE}/og.jpg"><link rel="alternate" type="application/rss+xml" title="Expo Atlas" href="/feed.xml"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@goexpoatlas"><meta name="twitter:image" content="${SITE}/og.jpg">${[].concat(jsonld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('')}
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><style>${CSS}</style></head><body><header>${lang === 'zh' ? `<a href="/zh/" style="display:inline-flex;align-items:center;gap:8px"><img src="/logo.svg" alt="" width="34" height="34"> Expo Atlas 展会地图</a><span style="float:right;font-weight:400;margin-top:6px"><a href="/en${arOf(url)}" lang="en">English</a> · <a href="${arOf(url)}" lang="ar">العربية</a></span>` : lang === 'en' ? `<a href="/en/" style="display:inline-flex;align-items:center;gap:8px"><img src="/logo.svg" alt="" width="34" height="34"> Expo Atlas</a><span style="float:right;font-weight:400;margin-top:6px">${hasZh(arOf(url)) ? `<a href="/zh${arOf(url)}" lang="zh-CN">中文</a> · ` : ''}<a href="${arOf(url)}" lang="ar">العربية</a></span>` : `<a href="/" style="display:inline-flex;align-items:center;gap:8px"><img src="/logo.svg" alt="" width="34" height="34"> أطلس المعارض · Expo Atlas</a>${hasEn(url) ? `<span style="float:left;font-weight:400;margin-top:6px"><a href="/en${url}" lang="en">English</a>${hasZh(url) ? ` · <a href="/zh${url}" lang="zh-CN">中文</a>` : ''}</span>` : ''}`}</header><main>${body}</main>
<script>(function(){try{var s=localStorage,q=location.search;if(/[?&]me=1/.test(q))s.setItem('expoMe','1');if(/[?&]me=0/.test(q))s.removeItem('expoMe');if(s.getItem('expoMe')||navigator.webdriver)return;var v=s.getItem('expoVid');if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);s.setItem('expoVid',v)}var d=0,t=0,i,go=function(){if(d)return;d=1;clearInterval(i);fetch('/api/hit',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({p:location.pathname,r:document.referrer,v:v})}).catch(function(){})};['pointerdown','scroll','keydown','touchstart'].forEach(function(e){addEventListener(e,go,{once:true,passive:true})});i=setInterval(function(){if(document.visibilityState==='visible'&&++t>=5)go()},1000)}catch(e){}})()</script>
${lang === 'zh' ? `<footer>Expo Atlas 展会地图 — <a href="/zh/">goexpoatlas.com</a> · <a href="/?lang=zh#explore">浏览全部展会</a> · <a href="/?lang=zh#add">免费添加您的展会</a> · <a href="mailto:hello@goexpoatlas.com">✉️ hello@goexpoatlas.com</a></footer>` : lang === 'en' ? `<footer>Expo Atlas — <a href="/en/">goexpoatlas.com</a> · <a href="/?lang=en#explore">Explore all exhibitions</a> · <a href="/en/guide/">Exhibition guide</a> · <a href="/?lang=en#add">Add your exhibition</a> · <a href="https://x.com/goexpoatlas" rel="noopener me">𝕏 @goexpoatlas</a> · <a href="https://www.linkedin.com/company/goexpoatlas" rel="noopener me">in LinkedIn</a> · <a href="mailto:hello@goexpoatlas.com">✉️ hello@goexpoatlas.com</a></footer>` : `<footer>أطلس المعارض · Expo Atlas — <a href="/">goexpoatlas.com</a> · <a href="/#explore">استكشف كل المعارض</a> · <a href="/guide/">دليل المعارض</a> · <a href="/#add">أضف معرضك</a> · <a href="https://x.com/goexpoatlas" rel="noopener me">𝕏 @goexpoatlas</a> · <a href="https://www.linkedin.com/company/goexpoatlas" rel="noopener me">in LinkedIn</a> · <a href="mailto:hello@goexpoatlas.com">✉️ hello@goexpoatlas.com</a></footer>`}</body></html>`;

const status = f => f.past ? ['g', 'انتهى', 'Ended'] : f.x.st === 2 ? ['r', 'ملغي', 'Cancelled'] : f.x.st === 1 ? ['y', 'مؤجّل', 'Postponed'] : f.x.book === 0 ? ['g', 'غير متاح للتسجيل', 'Registration not available'] : f.x.fee === 0 ? ['', 'الدخول مجاني', 'Free entry'] : ['', 'متاح للحجز', 'Open for booking'];
const audAr = ['للمختصين فقط', 'مفتوح للجمهور', 'للمختصين والجمهور'], audEn = ['Trade visitors only', 'Open to the public', 'Trade and public'];
const feeAr = ['مجاني', 'مدفوع', 'مجاني مع تسجيل مسبق'], feeEn = ['Free', 'Paid', 'Free with pre-registration'];
const cycAr = { y: 'سنوي', '2y': 'كل سنتين', '3y': 'كل 3 سنوات', '4y': 'كل 4 سنوات', h: 'مرتين في السنة', o: 'مرة واحدة' };
const cycEn = { y: 'Annual', '2y': 'Every 2 years', '3y': 'Every 3 years', '4y': 'Every 4 years', h: 'Twice a year', o: 'One-off' };
const num = n => typeof n === 'number' ? n.toLocaleString('en-US') + (n >= 1000 ? '+' : '') : esc(n);
const httpsOk = u => /^https:\/\//.test(u || '');

// Page fingerprint (ignores the tracking script) so sitemap <lastmod> only moves when a page really changes.
const fp = s => crypto.createHash('sha1').update(s.replace(/<script>\(function\(\)\{try\{var s=localStorage[\s\S]*?<\/script>/, '')).digest('hex');
const newHash = {};
const out = (rel, content) => {
  const p = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  newHash[rel] = fp(content);
};
const outFile = (rel, content) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); };

// Remember the previous lastmod + fingerprint of every page before wiping.
const oldMod = {}, oldHash = {};
try {
  for (const m of fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) {
    const u = m[1].replace(SITE, ''); oldMod[u] = m[2];
    const f = u === '/' ? null : path.join(ROOT, u, 'index.html');
    if (f && fs.existsSync(f)) oldHash[u] = fp(fs.readFileSync(f, 'utf8'));
  }
} catch {}
const oldHomeSeo = (html.match(/<!--SEO:BODY-->[\s\S]*?<!--\/SEO:BODY-->/) || [''])[0];

// Wipe old generated folders so removed fairs disappear
for (const d of ['fairs', 'city', 'country', 'venue', 'organizer', 'show', 'exhibitor-lists', 'this-week', 'industry', 'month', 'guide', 'guides', 'en', 'zh']) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });

// ---- calendar + breadcrumb helpers ----
const ymd = d => iso(d).replace(/-/g, '');
const nextDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
const gcal = (f, venEn, cityEn, cEn, url) => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE', text: f.name, dates: `${ymd(f.s)}/${ymd(nextDay(f.e))}`,
  location: [venEn, cityEn, cEn].filter(Boolean).join(', '), details: `${SITE}${url}`,
}).toString();
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/[,;]/g, m => '\\' + m).replace(/\r?\n/g, '\\n');
const fold = l => { const b = Buffer.from(l, 'utf8'); if (b.length <= 74) return l; const o = []; let cur = ''; for (const ch of l) { if (Buffer.byteLength(cur + ch) > (o.length ? 73 : 74)) { o.push(cur); cur = ''; } cur += ch; } o.push(cur); return o.join('\r\n '); };
const ics = (f, venEn, cityEn, cEn, url, desc) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Expo Atlas//goexpoatlas.com//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
  `UID:${f.slug}@goexpoatlas.com`, `DTSTAMP:${ymd(f.s)}T000000Z`, `DTSTART;VALUE=DATE:${ymd(f.s)}`, `DTEND;VALUE=DATE:${ymd(nextDay(f.e))}`,
  `SUMMARY:${icsEsc(f.name)}`, `LOCATION:${icsEsc([venEn, cityEn, cEn].filter(Boolean).join(', '))}`, `URL:${SITE}${url}`,
  `DESCRIPTION:${icsEsc(desc + ' — ' + SITE + url)}`, 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
const crumbsLD = L => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: L.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });

// ---- unique, data-driven sections for each fair page ----
const MAR0 = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MEN0 = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const quick = (f, tAr, tEn, cityAr, cityEn, cAr, cEn, days, enOnly) => {
  const y = f.s.getFullYear();
  const inCityYr = fairs.filter(g => g.ci === f.ci && g.s.getFullYear() === y).length;
  const sameIndCtry = fairs.filter(g => g.cc === f.cc && g.ti === f.ti && g.s.getFullYear() === y).length;
  const sameMonthCity = fairs.filter(g => g !== f && g.ci === f.ci && g.s.getFullYear() === y && g.s.getMonth() === f.s.getMonth()).length;
  const wd = f.s.toLocaleDateString('ar', { weekday: 'long' }), wdEn = f.s.toLocaleDateString('en-GB', { weekday: 'long' });
  const v = f.past ? ['أقيم', 'استمر', 'was held', 'ran', 'وبدأ', 'opened'] : ['يقام', 'يستمر', 'takes place', 'runs', 'ويبدأ', 'opens'];
  const cnt = n => n === 1 ? 'معرض واحد' : n === 2 ? 'معرضين' : `${n} ${n <= 10 ? 'معارض' : 'معرض'}`;
  const ar1 = `${v[0]} ${esc(f.name)} في ${MAR0[f.s.getMonth()]} ${y}، ${v[4]} يوم ${wd} و${v[1]} ${days} ${days >= 3 && days <= 10 ? 'أيام' : 'يوم'}.`;
  const ar2 = (inCityYr > 1 ? `هو واحد من ${cnt(inCityYr)} في ${esc(cityAr)} خلال ${y} في أطلس المعارض` : `هو المعرض الوحيد المسجّل في ${esc(cityAr)} خلال ${y} في أطلس المعارض`) + (sameIndCtry > 1 ? `، ومن ${cnt(sameIndCtry)} في قطاع ${esc(tAr)} في ${esc(cAr)}` : `، والوحيد في قطاع ${esc(tAr)} في ${esc(cAr)}`) + `${sameMonthCity ? `، ويقام في نفس الشهر ${sameMonthCity === 1 ? 'معرض آخر' : sameMonthCity === 2 ? 'معرضين آخرين' : `${sameMonthCity} ${sameMonthCity <= 10 ? 'معارض أخرى' : 'معرضاً آخر'}`} في المدينة` : ''}.`;
  const en1 = `${esc(f.name)} ${v[2]} in ${MEN0[f.s.getMonth()]} ${y}. It ${v[5]} on ${wdEn} and ${v[3]} for ${days} day${days > 1 ? 's' : ''}. It is ${inCityYr > 1 ? `one of ${inCityYr} exhibitions` : 'the only exhibition'} listed in ${esc(cityEn)} for ${y}, and ${sameIndCtry > 1 ? `one of ${sameIndCtry} ${esc(tEn)} exhibitions` : `the only ${esc(tEn)} exhibition`} in ${esc(cEn)}${sameMonthCity ? `; ${sameMonthCity} other exhibition${sameMonthCity > 1 ? 's' : ''} in the city fall in the same month` : ''}.`;
  if (enOnly) return `<div class="card"><h2>At a glance</h2><p>${en1}</p></div>`;
  return `<div class="card"><h2>نظرة سريعة · At a glance</h2><p>${ar1} ${ar2}</p><p class="en">${en1}</p></div>`;
};
const near = (A, f) => A.sort((a, b) => Math.abs(a.s - f.s) - Math.abs(b.s - f.s)).slice(0, 6).sort((a, b) => a.s - b.s);
const li2 = (g, sub) => `<li><a href="/fairs/${g.slug}/"><b>${esc(g.name)}</b></a><br><small>${esc(fmtAr(g.s))} – ${esc(fmtAr(g.e))} · ${esc(sub(g))}</small></li>`;
const related = f => {
  const city = near(fairs.filter(g => g !== f && g.ci === f.ci && !g.past && baseN(g.name) !== baseN(f.name)), f);
  const ind = near(fairs.filter(g => g !== f && g.ti === f.ti && g.ci !== f.ci && !g.past), f);
  const cityAr = ar(CITY[f.ci]), cityEn = en(CITY[f.ci]), tAr = ar(TYPE[f.ti]), tEn = en(TYPE[f.ti]);
  return (city.length ? `<div class="card"><h2>معارض أخرى في ${esc(cityAr)} · More in ${esc(cityEn)}</h2><ul class="l">${city.map(g => li2(g, g => `${ar(TYPE[g.ti])} · ${en(TYPE[g.ti])}`)).join('')}</ul></div>` : '') +
    (ind.length ? `<div class="card"><h2>معارض ${esc(tAr)} في مدن أخرى · ${esc(tEn)} exhibitions elsewhere</h2><ul class="l">${ind.map(g => li2(g, g => `${ar(CITY[g.ci])}، ${ctryAr(g.cc)}`)).join('')}</ul></div>` : '');
};

// ---- FAQ for each fair: answers built only from confirmed data fields (also emitted as FAQPage schema for Google / AI answer engines) ----
const faq = (f, o) => {
  const { cityAr, cityEn, cAr, cEn, venAr, venEn, addr, days, tAr, tEn, eds, url } = o, x = f.x, Q = [];
  const dAr = days >= 3 && days <= 10 ? 'أيام' : 'يوم', dEn = `${days} day${days > 1 ? 's' : ''}`;
  const pastAr = f.past ? 'أقيم' : 'يقام', pastEn = f.past ? 'was held' : 'takes place';
  Q.push([`متى ${pastAr} ${f.name}؟`, `When is ${f.name}?`,
    `${pastAr} ${f.name} من ${fmtAr(f.s)} إلى ${fmtAr(f.e)} (${days} ${dAr})${x.st === 2 ? '، وقد أُعلن إلغاؤه' : x.st === 1 ? '، وقد أُعلن تأجيله' : ''}.`,
    `${f.name} ${pastEn} from ${fmtEn(f.s)} to ${fmtEn(f.e)} (${dEn})${x.st === 2 ? '; it has been cancelled' : x.st === 1 ? '; it has been postponed' : ''}.`]);
  Q.push([`أين ${pastAr} ${f.name}؟`, `Where ${f.past ? 'was' : 'is'} ${f.name} held?`,
    `${venAr ? `في ${venAr}، ` : 'في '}${cityAr}، ${cAr}${addr && addr[0] ? ` — العنوان: ${addr[0]}` : ''}.`,
    `${venEn ? `At ${venEn}, ` : 'In '}${cityEn}, ${cEn}${addr && addr[1] ? ` — address: ${addr[1]}` : ''}.`]);
  if ([0, 1, 2].includes(x.aud) || [0, 1, 2].includes(x.fee)) Q.push([`من يمكنه حضور ${f.name}، وهل الدخول مجاني؟`, `Who can attend ${f.name}, and is entry free?`,
    [[0, 1, 2].includes(x.aud) ? `المعرض ${audAr[x.aud]}` : '', [0, 1, 2].includes(x.fee) ? `الدخول ${feeAr[x.fee]}` : '', x.tix ? `التذاكر: ${ar(x.tix)}` : ''].filter(Boolean).join('، ') + '.',
    [[0, 1, 2].includes(x.aud) ? `Audience: ${audEn[x.aud].toLowerCase()}` : '', [0, 1, 2].includes(x.fee) ? `entry: ${feeEn[x.fee].toLowerCase()}` : '', x.tix ? `tickets: ${en(x.tix)}` : ''].filter(Boolean).join('; ').replace(/^./, c => c.toUpperCase()) + '.']);
  if (x.hrs || f.h != null) Q.push([`ما هي ساعات عمل ${f.name}؟`, `What are the opening hours of ${f.name}?`,
    `ساعات العمل: ${x.hrs || f.h + ':00'}. تأكد من موقع المنظّم لأن الساعات قد تختلف بين الأيام.`,
    `Opening hours: ${x.hrs || f.h + ':00'}. Check the organiser's website, as hours may differ by day.`]);
  if (x.exh != null || x.vis != null || x.cty != null) {
    const pa = [x.exh != null ? `${num(x.exh)} عارض` : '', x.vis != null ? `${num(x.vis)} زائر` : '', x.cty != null ? `مشاركة من ${num(x.cty)} دولة` : ''].filter(Boolean);
    const pe = [x.exh != null ? `${num(x.exh)} exhibitors` : '', x.vis != null ? `${num(x.vis)} visitors` : '', x.cty != null ? `participants from ${num(x.cty)} countries` : ''].filter(Boolean);
    Q.push([`كم حجم ${f.name}؟`, `How big is ${f.name}?`, `حسب آخر أرقام منشورة: ${pa.join('، ')}${x.area != null ? ` على مساحة ${num(x.area)} م²` : ''}.`,
      `According to the latest published figures: ${pe.join(', ')}${x.area != null ? ` across ${num(x.area)} m²` : ''}.`]);
  }
  if (x.org) Q.push([`من ينظّم ${f.name}؟`, `Who organises ${f.name}?`, `الجهة المنظمة: ${x.org}.`, `Organised by ${x.org}.`, orgLink(x.org)]);
  const nm0 = f.name.replace(/\s*\(?(19|20)\d{2}(\/\d{2})?\)?\s*$/, '');
  const nxt = eds.find(g => g.s > f.s && !g.past);
  if (nxt) Q.push([`متى الدورة القادمة من ${nm0}؟`, `When is the next edition?`,
    `الدورة القادمة: ${nxt.name} من ${fmtAr(nxt.s)} إلى ${fmtAr(nxt.e)}.`, `The next edition, ${nxt.name}, runs from ${fmtEn(nxt.s)} to ${fmtEn(nxt.e)}.`, `/fairs/${nxt.slug}/`]);
  else if (x.cyc && cycAr[x.cyc] && x.cyc !== 'o') Q.push([`كم مرة يقام ${nm0}؟`, `How often is ${nm0} held?`, `دورية المعرض: ${cycAr[x.cyc]}.`, `Frequency: ${cycEn[x.cyc].toLowerCase()}.`]);
  if (!f.past && x.st !== 2 && x.book !== 0 && x.fee === 0) Q.push([`هل أحتاج تسجيل لحضور ${f.name}؟`, `Do I need to register for ${f.name}?`,
    `لا، الدخول مجاني وبدون تسجيل حسب بيانات المنظّم، تقدر تحضر مباشرة في أوقات المعرض. يمكنك إضافة المعرض إلى تقويمك، وتأكد من موقع المنظّم قبل الحضور.`,
    `No — according to the organiser, entry is free with no registration: just turn up during opening hours. You can add the fair to your calendar; check the organiser's website before you go.`]);
  else if (!f.past && x.st !== 2 && x.book !== 0) Q.push([`كيف أخطط لزيارة ${f.name}؟`, `How do I plan my visit to ${f.name}?`,
    `يمكنك حجز زيارتك مجاناً عبر أطلس المعارض، وإضافة المعرض إلى تقويمك، والاطلاع على معارض ${tAr} الأخرى في ${cityAr} في الفترة نفسها.`,
    `You can book your visit for free on Expo Atlas, add the fair to your calendar, and see other ${tEn} exhibitions in ${cityEn} around the same dates.`]);
  const html2 = `<div class="card faq"><h2>أسئلة شائعة · FAQ</h2>${Q.map(([qa, qe, aa, ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qa)}<span class="en" style="display:block">${esc(qe)}</span></h3><p>${esc(aa)}${link ? ` <a href="${link}">←</a>` : ''}</p><p class="en">${esc(ae)}</p>`).join('')}</div>`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([qa, qe, aa, ae]) => ({ '@type': 'Question', name: `${qa} · ${qe}`, acceptedAnswer: { '@type': 'Answer', text: `${aa} ${ae}` } })) };
  return [html2, ld, Q];
};

const baseN = n =>n.replace(/\s*\(?(19|20)\d{2}(\/\d{2})?\)?\s*$/, '').trim().toLowerCase();
// ---- Evergreen show pages (idea 14): every series (same city + same name without the year) with 2+ listed editions gets /show/<slug>/; once published it stays ----
const nmNoYr = n => n.replace(/\s*\(?(19|20)\d{2}(\/\d{2})?\)?\s*$/, '').trim() || n;
const SER = {}; fairs.forEach(f => { const k = f.ci + '|' + baseN(f.name); (SER[k] = SER[k] || []).push(f); });
Object.values(SER).forEach(L => L.sort((a, b) => a.s - b.s));
const serOf = f => SER[f.ci + '|' + baseN(f.name)];
// Expected next edition (idea 16): only when the latest listed edition is over, none is announced, and the frequency is known. Shown as an estimate, never as an event or in schema.
const CYCM = { y: 12, '2y': 24, '3y': 36, '4y': 48, h: 6 };
const expNext = L => { if (!L || L.some(g => !g.past)) return null; const last = L[L.length - 1], cy = last.x.cyc || [...L].reverse().map(g => g.x.cyc).find(Boolean);
  if (!CYCM[cy]) return null; const d = new Date(last.s.getFullYear(), last.s.getMonth(), 1); while (d < now) d.setMonth(d.getMonth() + CYCM[cy]); return { d, cy, last }; };
const SHOW = {}; { const usedS = new Set();
  Object.keys(SER).sort().forEach(k => { const L = SER[k]; let b = slugify(nmNoYr(L[L.length - 1].name) + '-' + en(CITY[L[0].ci] || L[0].ci)), sl = b, n = 2;
    while (usedS.has(sl)) sl = `${b}-${n++}`; usedS.add(sl);
    if (L.length >= 2 || oldMod[`/show/${sl}/`]) { SHOW[k] = sl; L.forEach(f => f.show = sl); } }); }
const expCard = (f, lang, E = u => u) => { const L = serOf(f), ex = expNext(L); if (!ex || ex.last !== f) return '';
  const cal = (icUrl(f.ti, f.cc) || `/country/${f.cc}/`) + 'calendar.ics', w = 'webcal://' + SITE.replace(/^https:\/\//, '') + cal, g = 'https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(w);
  const mA = `${MAR0[ex.d.getMonth()]} ${ex.d.getFullYear()}`, mE = `${MEN0[ex.d.getMonth()]} ${ex.d.getFullYear()}`, nm = nmNoYr(f.name);
  return lang === 'en' ? `<div class="card"><h2>Next edition</h2><p>⏳ The next edition of ${esc(nm)} is <b>expected around ${mE}</b> (${esc(cycEn[ex.cy].toLowerCase())}) — <b>not officially announced yet</b>. This is an estimate from the show's frequency, not a confirmed date.</p><p>🔔 Get notified: subscribe to the calendar and the new edition appears automatically once we add it — <a href="${esc(g)}" rel="noopener nofollow" target="_blank">Google Calendar</a> · <a href="${esc(w)}">Apple / Outlook</a></p></div>`
    : `<div class="card"><h2>الدورة القادمة · Next edition</h2><p>⏳ الدورة القادمة من ${esc(nm)} <b>متوقعة تقريباً في ${mA}</b> (${esc(cycAr[ex.cy])}) — <b>لم يُعلن عنها رسمياً بعد</b>. هذا تقدير حسب دورية المعرض وليس موعداً مؤكداً.<br><span class="en">Expected around ${mE} — not officially announced yet (estimate from the show's frequency).</span></p><p>🔔 نبّهني: اشترك في التقويم وتظهر الدورة الجديدة تلقائياً أول ما نضيفها — <a href="${esc(g)}" rel="noopener nofollow" target="_blank">Google</a> · <a href="${esc(w)}">Apple / Outlook</a></p></div>`; };
// ---- Venue pages: every exhibition centre hosting 2+ listed fairs gets /venue/<key>/ ----
const VENP = {};
fairs.forEach(f => { if (f.ven) (VENP[f.ven] = VENP[f.ven] || []).push(f); });
Object.keys(VENP).forEach(k => { if (VENP[k].length < 2) delete VENP[k]; });
const venLink = k => VENP[k] ? `/venue/${k}/` : '';
// ---- Organiser pages (clocate has organiser filters but they canonicalise to its global list and show no profile): every organiser with 3+ listed fairs, 1+ upcoming, gets /organizer/<slug>/ ----
const orgCanon = o => typeof ORG_ALIAS[o] === 'string' && ORG_ALIAS[o] ? ORG_ALIAS[o] : o; // idea 11: one organiser, one page
const orgSlug = o => slugify(en(orgCanon(o)));
const ORGP = {};
fairs.forEach(f => { if (f.x.org && typeof f.x.org === 'string') { const k = orgSlug(f.x.org); if (k && k !== 'expo') (ORGP[k] = ORGP[k] || []).push(f); } });
Object.keys(ORGP).forEach(k => { if (ORGP[k].length < 3 || !ORGP[k].some(f => !f.past)) delete ORGP[k]; else ORGP[k].sort((a, b) => a.s - b.s); });
const orgLink = o => o && typeof o === 'string' && ORGP[orgSlug(o)] ? `/organizer/${orgSlug(o)}/` : '';
// ---- Organiser families (idea 15): ORG_PARENT maps a branch (canonical name) to its parent group ----
const orgCnt = {}; fairs.forEach(f => { if (f.x.org && typeof f.x.org === 'string') { const o = orgCanon(f.x.org); orgCnt[o] = (orgCnt[o] || 0) + 1; } });
const orgUp = {}; fairs.forEach(f => { if (!f.past && f.x.org && typeof f.x.org === 'string') { const o = orgCanon(f.x.org); orgUp[o] = (orgUp[o] || 0) + 1; } });
const orgFam = nm => { const par = typeof ORG_PARENT[nm] === 'string' && ORG_PARENT[nm] !== nm ? ORG_PARENT[nm] : null;
  const br = Object.keys(ORG_PARENT).filter(b => ORG_PARENT[b] === nm && b !== nm && orgCnt[b]).sort((a, b) => (orgUp[b] || 0) - (orgUp[a] || 0) || orgCnt[b] - orgCnt[a] || a.localeCompare(b));
  const pg = n => ORGP[orgSlug(n)] ? `/organizer/${orgSlug(n)}/` : '';
  return { par, parUrl: par ? pg(par) : '', br: br.map(b => [b, orgCnt[b], orgUp[b] || 0, pg(b)]) }; };
const famHtml = (nm, lang, E = u => u) => { const { par, parUrl, br } = orgFam(nm); if (!par && !br.length) return '';
  const lk = (n, u) => u ? `<a href="${E(u)}">${esc(lang === 'en' ? en(n) : n)}</a>` : esc(lang === 'en' ? en(n) : n);
  const parP = par ? (lang === 'en' ? `<p>Part of the <b>${lk(par, parUrl)}</b> group.</p>` : `<p>جزء من مجموعة <b>${lk(par, parUrl)}</b>. · <span class="en">Part of the ${esc(en(par))} group.</span></p>`) : '';
  const brL = br.length ? (lang === 'en' ? `<h2>Subsidiaries &amp; regional offices</h2>` : `<h2>الفروع والشركات التابعة · Subsidiaries</h2>`) + `<ul class="l">${br.map(([b, n, u, url]) => `<li>${lk(b, url)} <small>— ${lang === 'en' ? `${u} upcoming · ${n} listed` : `${u} معرض قادم · ${n} مسجّل`}</small></li>`).join('')}</ul>` : '';
  return `<div class="card">${parP}${brL}</div>`; };
const orgName = k => { const c = {}; ORGP[k].forEach(f => { const o = orgCanon(f.x.org); c[o] = (c[o] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };
// ---- Industry × country landing pages: 3+ upcoming fairs of one industry in one country ----
const indSlug = ti => slugify(en(TYPE[ti]));
const IC = {};
fairs.forEach(f => { if (!f.past) (IC[f.ti + '|' + f.cc] = IC[f.ti + '|' + f.cc] || []).push(f); });
Object.keys(IC).forEach(k => { if (IC[k].length < 3) delete IC[k]; });
const icUrl = (ti, cc) => IC[ti + '|' + cc] ? `/industry/${indSlug(ti)}/${cc}/` : '';
// ---- Country × month landing pages: 3+ upcoming fairs starting in one country in one month (same 14 months as /month/) ----
const mKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const MONTHS = [...new Set(fairs.filter(f => !f.past).map(f => mKey(f.s)))].sort().slice(0, 14);
const CM = {};
fairs.forEach(f => { if (!f.past && MONTHS.includes(mKey(f.s))) (CM[f.cc + '|' + mKey(f.s)] = CM[f.cc + '|' + mKey(f.s)] || []).push(f); });
Object.keys(CM).forEach(k => { if (CM[k].length < 3) delete CM[k]; else CM[k].sort((a, b) => a.s - b.s); });
const cmUrl = (cc, m) => CM[cc + '|' + m] ? `/month/${m}/${cc}/` : '';
// ---- Subscribable calendars (idea 8): one .ics feed per country and per industry×country, no sign-up ----
const calIcs = (name, L) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Expo Atlas//goexpoatlas.com//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  `X-WR-CALNAME:${icsEsc(name)}`, 'X-WR-CALDESC:Upcoming exhibitions from goexpoatlas.com', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
  ...L.filter(f => !f.past && f.x.st !== 2).flatMap(f => { const u = `${SITE}/fairs/${f.slug}/`, loc = [f.ven ? en(VEN[f.ven]) : '', en(CITY[f.ci]), ctryEn(f.cc)].filter(Boolean).join(', ');
    return ['BEGIN:VEVENT', `UID:${f.slug}@goexpoatlas.com`, `DTSTAMP:${ymd(f.s)}T000000Z`, `DTSTART;VALUE=DATE:${ymd(f.s)}`, `DTEND;VALUE=DATE:${ymd(nextDay(f.e))}`,
      `SUMMARY:${icsEsc(f.name)}${f.x.st === 1 ? ' (postponed)' : ''}`, `LOCATION:${icsEsc(loc)}`, `URL:${u}`, `DESCRIPTION:${icsEsc(en(TYPE[f.ti]) + ' — ' + u)}`, 'END:VEVENT']; }),
  'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
const calBox = (icsPath, enOnly) => { const w = 'webcal://' + SITE.replace(/^https:\/\//, '') + icsPath, g = 'https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(w);
  return enOnly ? `<p>📅 <b>Subscribe to this calendar</b> — new exhibitions appear in your calendar automatically, no sign-up: <a href="${esc(g)}" rel="noopener nofollow" target="_blank">Google Calendar</a> · <a href="${esc(w)}">Apple / Outlook</a> · <a href="${icsPath}" download>.ics</a></p>`
    : `<p>📅 <b>اشترك في التقويم</b> — أي معرض جديد يظهر في تقويمك تلقائياً، بدون تسجيل: <a href="${esc(g)}" rel="noopener nofollow" target="_blank">Google</a> · <a href="${esc(w)}">Apple / Outlook</a> · <a href="${icsPath}" download>.ics</a><br><small class="en">Subscribe — new exhibitions appear in your calendar automatically.</small></p>`; };
// ---- Probable duplicate listings (idea 7): same city, overlapping dates, near-identical names → agents/corrections/duplicates.md for the data agents ----
const dupKey = n => n.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\b(19|20)\d{2}\b/g, ' ').replace(/&/g, ' and ').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim();
const dupTok = n => new Set(dupKey(n).split(' ').filter(t => t && !['the', 'and', 'of', 'in', 'for', 'international', 'expo', 'exhibition', 'show', 'fair', 'trade', 'week'].includes(t)));
const dupSim = (a, b) => { const A = dupKey(a).replace(/ /g, ''), B = dupKey(b).replace(/ /g, ''); if (A === B || (A.length >= 6 && B.length >= 6 && (A.includes(B) || B.includes(A)))) return 1;
  const x = dupTok(a), y = dupTok(b); if (!x.size || !y.size) return 0; let i = 0; x.forEach(t => y.has(t) && i++); return i / (x.size + y.size - i); };
const DUPS = [];
{ const up0 = fairs.filter(f => !f.past);
  for (let i = 0; i < up0.length; i++) for (let j = i + 1; j < up0.length; j++) { const a = up0[i], b = up0[j];
    if (a.ci !== b.ci || a.s > b.e || b.s > a.e) continue;
    const sim = dupSim(a.name, b.name); if (sim >= 0.6) DUPS.push([a, b, sim]); } }
// ---- "Verified against the official source" date (x.chk, set by the data agents) ----
const chkOk = f => /^\d{4}-\d{2}-\d{2}$/.test(f.x.chk || '') && dt(f.x.chk) <= now ? dt(f.x.chk) : null;
const chkMark = f => chkOk(f) ? ` <span title="تم التحقق من المصدر الرسمي · Verified" style="color:#3f6b4a">✔️</span>` : '';
// ---- Venue coordinates + plain (untracked) hotels-nearby link ----
const geoOf = k => { const a = ADDR && ADDR[k]; return a && /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(a[2] || '') ? a[2].split(',').map(Number) : null; };
const hotelsUrl = (venEn, cityEn, geo) => geo ? `https://www.google.com/maps/search/hotels/@${geo[0]},${geo[1]},15z` : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('hotels near ' + (venEn ? venEn + ', ' : '') + cityEn);
// ---- "Suggest a correction / I'm the organiser" form (posts to /api/fix, reviewed by the data agents) ----
const FIELDS = [['dates', 'التاريخ', 'Dates'], ['venue', 'المكان أو المدينة', 'Venue or city'], ['name', 'الاسم', 'Name'], ['website', 'الموقع الرسمي أو التسجيل', 'Website or registration'], ['figures', 'الأرقام (عارضين، زوار…)', 'Figures'], ['status', 'أُلغي أو تأجّل', 'Cancelled or postponed'], ['other', 'أخرى', 'Other']];
const fixForm = f => `<details class="card" id="fix"><summary>✏️ معلومة غلط؟ أنا المنظّم / صحّح هذه المعلومة · <span class="en">Suggest a correction</span></summary>
<form class="fx" data-slug="${f.slug}"><label>وش الغلط؟ · What is wrong?<select name="field">${FIELDS.map(([v, a, b]) => `<option value="${v}">${a} · ${b}</option>`).join('')}</select></label>
<label>المعلومة الصحيحة · Correct information<textarea name="value" required minlength="3" maxlength="1000" rows="3"></textarea></label>
<label>رابط المصدر (يفضّل الموقع الرسمي) · Source link<input name="src" type="url" required maxlength="500" placeholder="https://"></label>
<label class="ck"><input type="checkbox" name="org"> أنا من الجهة المنظّمة · I'm the organiser</label>
<label>إيميلك (اختياري، نستخدمه فقط للرد على هذا التصحيح) · Email (optional)<input name="email" type="email" maxlength="200"></label>
<input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
<button class="cta" type="submit">إرسال · Send</button><p class="mut" data-msg role="status"></p></form>
<script>document.querySelector('form.fx').addEventListener('submit',function(e){e.preventDefault();var F=e.target,E=F.elements,m=F.querySelector('[data-msg]'),b=F.querySelector('button'),d={slug:F.dataset.slug,field:E.field.value,value:E.value.value,src:E.src.value,org:E.org.checked,email:E.email.value,hp:E.hp.value};if(!/^https:\\/\\//.test(d.src)){m.textContent='الرابط لازم يبدأ بـ https:// · Link must start with https://';return}b.disabled=true;m.textContent='…';fetch('/api/fix',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;F.reset();m.textContent='✔️ وصلنا التصحيح، شكراً لك! بنراجعه مقابل المصدر قبل التعديل. · Thanks! We will review it against the source.'}).catch(function(){m.innerHTML='ما قدرنا نرسل الحين. أرسلها لنا على <a href="mailto:hello@goexpoatlas.com?subject='+encodeURIComponent('تصحيح: '+document.title)+'&body='+encodeURIComponent(d.field+': '+d.value+'\\n'+d.src)+'">hello@goexpoatlas.com</a>'}).finally(function(){b.disabled=false})});</script></details>`;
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
  const descEn = x.desc ? en(x.desc) : `${f.name} is ${/^[aeiou]/i.test(tEn) ? 'an' : 'a'} ${tEn} exhibition in ${cityEn}, ${cEn}, from ${fmtEn(f.s)} to ${fmtEn(f.e)}${venEn ? ' at ' + venEn : ''}.`;
  const row = (a, b, v) => v == null || v === '' ? '' : `<dt>${a} · <span class="en">${b}</span></dt><dd>${v}</dd>`;
  const eds = fairs.filter(g => g.ci === f.ci && g !== f && baseN(g.name) === baseN(f.name)).sort((a, b) => a.s - b.s);
  const [faqHtml, faqLD] = faq(f, { cityAr, cityEn, cAr, cEn, venAr, venEn, addr, days, tAr, tEn, eds, url });
  const body = `<p class="mut"><a href="/">الرئيسية</a> › <a href="/country/${f.cc}/">${esc(cAr)}</a> › <a href="/city/${f.ci}/">${esc(cityAr)}</a></p>
<div class="card"><span class="tag ${sc}">${esc(sAr)} · ${esc(sEn)}</span>
<h1>${esc(f.name)}</h1>${chkOk(f) ? `<p class="ok">✔️ تم التحقق من المصدر الرسمي في ${esc(fmtAr(chkOk(f)))} · <span class="en">Verified against the official source on ${esc(fmtEn(chkOk(f)))}</span></p>` : ''}<p>${esc(descAr)}</p><p class="en">${esc(descEn)}</p>
${f.past || x.st === 2 || x.book === 0 ? '' : x.fee === 0 ? `<p class="ok">✅ الدخول مجاني بدون تسجيل — تقدر تحضر مباشرة في أوقات المعرض. تأكد من موقع المنظّم قبل الحضور.<br><span class="en">Free entry, no registration needed — just turn up during opening hours. Check the organiser's website before you go.</span></p>` : `<a class="cta" href="/#f-${f.slug}">احجز زيارتك مجاناً · Book your visit</a>`}</div>
<div class="card"><dl>
${row('القطاع', 'Industry', esc(tAr + ' · ' + tEn))}
${row('التاريخ', 'Dates', esc(`${fmtAr(f.s)} – ${fmtAr(f.e)}`) + `<br><span class="en">${esc(fmtEn(f.s) + ' – ' + fmtEn(f.e))}</span>`)}
${row('المدة', 'Duration', `${days} ${days >= 3 && days <= 10 ? 'أيام' : 'يوم'} · ${days} day${days > 1 ? 's' : ''}`)}
${row('المدينة', 'City', esc(`${cityAr}، ${cAr} · ${cityEn}, ${cEn}`))}
${row('المكان', 'Venue', venAr ? (venLink(f.ven) ? `<a href="${venLink(f.ven)}">${esc(`${venAr} · ${venEn}`)}</a>` : esc(`${venAr} · ${venEn}`)) : null)}
${row('العنوان', 'Address', addr && addr[0] ? esc(`${addr[0]} · ${addr[1]}`) : null)}
${row('ساعات العمل', 'Opening hours', x.hrs ? esc(x.hrs) : f.h != null ? `${f.h}:00` : null)}
${row('الجهة المنظمة', 'Organiser', x.org ? (orgLink(x.org) ? `<a href="${orgLink(x.org)}">${esc(x.org)}</a> <small>(${ORGP[orgSlug(x.org)].filter(g => !g.past).length} معرض قادم · upcoming)</small>` : esc(x.org)) : null)}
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
${row('قائمة العارضين', 'Exhibitor list', httpsOk(x.exl) ? `<a href="${esc(x.exl)}" rel="noopener" target="_blank">📋 القائمة الرسمية · Official list ↗</a>` : null)}
${row('تسجيل الزوار', 'Registration', httpsOk(x.reg) ? `<a href="${esc(x.reg)}" rel="noopener">${esc(new URL(x.reg).hostname.replace('www.', ''))}</a>` : null)}
${row('المصدر', 'Source', httpsOk(f.src) ? `<a href="${esc(f.src)}" rel="noopener nofollow">${esc(new URL(f.src).hostname.replace('www.', ''))}</a>` : null)}
</dl><p><small>التواريخ من مصادر منشورة وقد تتغير، تأكد من موقع المنظّم قبل الحضور. · Dates come from published sources and may change.</small></p>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((venEn ? venEn + ', ' : '') + cityEn)}" rel="noopener">الخريطة والاتجاهات · Map &amp; directions ↗</a>${f.past || x.st === 2 ? '' : ` · 🏨 <a href="${esc(hotelsUrl(venEn, cityEn, geoOf(f.ven)))}" rel="noopener nofollow" target="_blank">فنادق قريبة · Hotels nearby ↗</a>`}</p>
${f.past || x.st === 2 ? '' : `<p>📅 أضف للتقويم · Add to calendar: <a href="${esc(gcal(f, venEn, cityEn, cEn, url))}" rel="noopener nofollow" target="_blank">Google</a> · <a href="${url}event.ics" download>Apple / Outlook (.ics)</a></p>`}</div>
${expCard(f, 'ar')}${eds.length ? `<div class="card"><h2>دورات هذا المعرض · Other editions</h2><ul class="l">${eds.map(g => `<li><a href="/fairs/${g.slug}/">${esc(g.name)}</a> <small>— ${esc(fmtEn(g.s))}</small></li>`).join('')}</ul>${f.show ? `<a href="/show/${f.show}/">كل دورات ${esc(nmNoYr(f.name))} · All editions</a>` : ''}</div>` : ''}
${quick(f, tAr, tEn, cityAr, cityEn, cAr, cEn, days)}
${related(f)}
${faqHtml}
${fixForm(f)}
<div class="card"><a href="/city/${f.ci}/">كل معارض ${esc(cityAr)} · All exhibitions in ${esc(cityEn)}</a> · <a href="/industry/${slugify(tEn)}/">كل معارض ${esc(tAr)} · All ${esc(tEn)} exhibitions</a>${icUrl(f.ti, f.cc) ? ` · <a href="${icUrl(f.ti, f.cc)}">معارض ${esc(tAr)} في ${esc(cAr)} · ${esc(tEn)} in ${esc(cEn)}</a>` : ''}${cmUrl(f.cc, mKey(f.s)) ? ` · <a href="${cmUrl(f.cc, mKey(f.s))}">معارض ${esc(cAr)} في ${MAR0[f.s.getMonth()]} ${f.s.getFullYear()} · ${esc(cEn)} in ${MEN0[f.s.getMonth()]} ${f.s.getFullYear()}</a>` : ''}</div>`;
  const ev = {
    '@context': 'https://schema.org', '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/' + (x.st === 2 ? 'EventCancelled' : x.st === 1 ? 'EventPostponed' : 'EventScheduled'),
    description: descEn, url: SITE + url,
    location: { '@type': 'Place', name: venEn || cityEn, address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: cityEn, addressCountry: f.cc.toUpperCase() } },
  };
  if (x.org) ev.organizer = { '@type': 'Organization', name: x.org, url: httpsOk(x.web) ? x.web : undefined };
  if ([0, 2].includes(x.fee)) ev.isAccessibleForFree = true;
  ev.image = [SITE + '/og.jpg'];
  const bc = crumbsLD([['أطلس المعارض', '/'], [cAr, `/country/${f.cc}/`], [cityAr, `/city/${f.ci}/`], [f.name, url]]);
  out(url, page({ title: `${f.name} — ${cityEn}, ${cEn} | ${fmtEn(f.s)} | أطلس المعارض`, desc: `${descAr} ${descEn}`.slice(0, 300), url, body, jsonld: [ev, bc, faqLD] }));
  if (!f.past && x.st !== 2) outFile(url + 'event.ics', ics(f, venEn, cityEn, cEn, url, descEn));
  urls.push(url);
}

const list = L => `<ul class="l">${L.map(f => { const [sc, sAr] = status(f); return `<li><a href="/fairs/${f.slug}/"><b>${esc(f.name)}</b></a>${chkMark(f)}<br><small>${esc(fmtAr(f.s))} – ${esc(fmtAr(f.e))} · ${esc(ar(TYPE[f.ti]))}</small> <span class="tag ${sc}">${esc(sAr)}</span></li>`; }).join('')}</ul>`;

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
<div class="card">${up.length ? list(up) : '<p>لا توجد معارض قادمة مسجّلة حالياً.</p>'}</div>${(() => { const vs = [...new Set(L.map(f => f.ven).filter(k => VENP[k]))]; return vs.length ? `<div class="card"><h2>مراكز المعارض · Exhibition venues</h2><ul class="l">${vs.map(k => `<li><a href="/venue/${k}/"><b>${esc(ar(VEN[k]))}</b> · ${esc(en(VEN[k]))}</a> <small>— ${VENP[k].filter(f => !f.past).length} قادم</small></li>`).join('')}</ul></div>` : ''; })()}${past.length ? `<div class="card"><h2>معارض منتهية · Past exhibitions</h2>${list(past.slice(0, 30))}</div>` : ''}`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: `Exhibitions in ${cityEn}`, itemListElement: up.slice(0, 50).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
        crumbsLD([['أطلس المعارض', '/'], [cAr, `/country/${w.k}/`], [cityAr, url]])],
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
<div class="card">${calBox(url + 'calendar.ics')}</div>
<div class="card"><h2>المدن · Cities</h2><ul class="l">${cities.map(c => `<li><a href="/city/${c.ci}/"><b>${esc(ar(CITY[c.ci]))}</b> · ${esc(en(CITY[c.ci]))}</a> <small>— ${c.n} قادم</small></li>`).join('')}</ul></div>
${(() => { const L2 = TYPE.map((T, ti) => [ti, IC[ti + '|' + w.k]]).filter(a => a[1]); return L2.length ? `<div class="card"><h2>حسب القطاع · By industry</h2><ul class="chips">${L2.map(([ti, A]) => `<li><a href="${icUrl(ti, w.k)}">${esc(ar(TYPE[ti]))} · ${esc(en(TYPE[ti]))} (${A.length})</a></li>`).join('')}</ul></div>` : ''; })()}${(() => { const ms = MONTHS.filter(m => CM[w.k + '|' + m]); return ms.length ? `<div class="card"><h2>حسب الشهر · By month</h2><ul class="chips">${ms.map(m => `<li><a href="${cmUrl(w.k, m)}">${MAR0[+m.slice(5) - 1]} ${m.slice(0, 4)} · ${MEN0[+m.slice(5) - 1]} (${CM[w.k + '|' + m].length})</a></li>`).join('')}</ul></div>` : ''; })()}<div class="card"><h2>أقرب المعارض · Next exhibitions</h2>${list(up.slice(0, 40))}</div>`,
    jsonld: crumbsLD([['أطلس المعارض', '/'], [cAr, url]]),
  }));
  outFile(url + 'calendar.ics', calIcs(`Exhibitions in ${cEn} — Expo Atlas`, up));
  urls.push(url);
}


// ---------- Venue pages ----------
for (const k of Object.keys(VENP)) {
  const L = VENP[k].sort((a, b) => a.s - b.s), upV = L.filter(f => !f.past), pastV = L.filter(f => f.past).reverse();
  const cc = {}; L.forEach(f => cc[f.ci] = (cc[f.ci] || 0) + 1);
  const ci = Object.keys(cc).sort((a, b) => cc[b] - cc[a])[0], w = cityOf(ci);
  const vAr = ar(VEN[k]), vEn = en(VEN[k]), cityAr = ar(CITY[ci]), cityEn = en(CITY[ci]), cAr = ctryAr(w.k), cEn = ctryEn(w.k);
  const addr = ADDR && ADDR[k], url = `/venue/${k}/`;
  const geo = addr && addr[2] && /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(addr[2]) ? addr[2].split(',').map(Number) : null;
  const inds = [...new Set(upV.map(f => f.ti))].map(ti => `${ar(TYPE[ti])}`);
  const nxt = upV[0];
  const sumAr = `${vAr} في ${cityAr}، ${cAr}. ${upV.length ? `يستضيف ${upV.length} ${upV.length === 1 ? 'معرضاً قادماً' : upV.length <= 10 ? 'معارض قادمة' : 'معرضاً قادماً'} في أطلس المعارض، أقربها ${nxt.name} (${fmtAr(nxt.s)})` : 'لا توجد معارض قادمة مسجّلة حالياً'}${inds.length ? `، في قطاعات: ${inds.slice(0, 6).join('، ')}` : ''}.`;
  const sumEn = `${vEn} is an exhibition venue in ${cityEn}, ${cEn}. ${upV.length ? `Expo Atlas lists ${upV.length} upcoming exhibition${upV.length > 1 ? 's' : ''} here; the next is ${nxt.name} (${fmtEn(nxt.s)}).` : 'No upcoming exhibitions are listed right now.'}`;
  const mapQ = geo ? geo.join(',') : `${vEn}, ${cityEn}`;
  const place = { '@context': 'https://schema.org', '@type': 'ExhibitionCenter', name: vEn, alternateName: vAr, url: SITE + url,
    address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: cityEn, addressCountry: w.k.toUpperCase() },
    geo: geo ? { '@type': 'GeoCoordinates', latitude: geo[0], longitude: geo[1] } : undefined,
    event: upV.slice(0, 20).map(f => ({ '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e), url: `${SITE}/fairs/${f.slug}/`, location: { '@type': 'Place', name: vEn, address: { '@type': 'PostalAddress', addressLocality: cityEn, addressCountry: w.k.toUpperCase() } } })) };
  out(url, page({
    title: `معارض ${vAr} ${now.getFullYear()}–${now.getFullYear() + 1} | Events at ${vEn} | أطلس المعارض`,
    desc: `${sumAr} ${sumEn}`.slice(0, 300),
    url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/country/${w.k}/">${esc(cAr)}</a> › <a href="/city/${ci}/">${esc(cityAr)}</a></p>
<div class="card"><h1>${esc(vAr)}<br><span class="en" style="font-size:20px">${esc(vEn)}</span></h1><p>${esc(sumAr)}</p><p class="en">${esc(sumEn)}</p>
<dl>${addr && addr[0] ? `<dt>العنوان · <span class="en">Address</span></dt><dd>${esc(addr[0])}<br><span class="en">${esc(addr[1])}</span></dd>` : ''}<dt>المدينة · <span class="en">City</span></dt><dd><a href="/city/${ci}/">${esc(`${cityAr}، ${cAr} · ${cityEn}, ${cEn}`)}</a></dd><dt>المعارض القادمة · <span class="en">Upcoming</span></dt><dd>${upV.length}</dd></dl>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQ)}" rel="noopener">الخريطة والاتجاهات · Map &amp; directions ↗</a> · 🏨 <a href="${esc(hotelsUrl(vEn, cityEn, geo))}" rel="noopener nofollow" target="_blank">فنادق قريبة · Hotels nearby ↗</a></p></div>
<div class="card"><h2>المعارض القادمة في ${esc(vAr)} · Upcoming events</h2>${upV.length ? list(upV) : '<p>لا توجد معارض قادمة مسجّلة حالياً. · No upcoming events listed.</p>'}</div>
${pastV.length ? `<div class="card"><h2>معارض منتهية · Past events</h2>${list(pastV.slice(0, 30))}</div>` : ''}
<div class="card"><a href="/city/${ci}/">كل معارض ${esc(cityAr)} · All exhibitions in ${esc(cityEn)}</a> · <a href="/country/${w.k}/">معارض ${esc(cAr)} · ${esc(cEn)}</a></div>`,
    jsonld: [place, crumbsLD([['أطلس المعارض', '/'], [cAr, `/country/${w.k}/`], [cityAr, `/city/${ci}/`], [vAr, url]])],
  }));
  urls.push(url);
}

// ---------- Industry pages, month pages, guides hub (automatic SEO entry points) ----------
const up = fairs.filter(f => !f.past).sort((a, b) => a.s - b.s);
const MAR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MEN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const where = f => `${ar(CITY[f.ci])}، ${ctryAr(f.cc)}`;
const listW = L => `<ul class="l">${L.map(f => { const [sc, sAr] = status(f); const k = [f.x.vis ? `${num(f.x.vis)} زائر` : '', f.x.exh ? `${num(f.x.exh)} عارض` : ''].filter(Boolean).join(' · '); return `<li><a href="/fairs/${f.slug}/"><b>${esc(f.name)}</b></a>${chkMark(f)}<br><small>${esc(fmtAr(f.s))} – ${esc(fmtAr(f.e))} · ${esc(where(f))}${k ? ' · ' + k : ''}</small> <span class="tag ${sc}">${esc(sAr)}</span></li>`; }).join('')}</ul>`;
const byMonth = L => { const g = {}; L.forEach(f => { const k = `${f.s.getFullYear()}-${String(f.s.getMonth() + 1).padStart(2, '0')}`; (g[k] = g[k] || []).push(f); }); return Object.entries(g).map(([k, A]) => `<h2>${MAR[+k.slice(5) - 1]} ${k.slice(0, 4)} · ${MEN[+k.slice(5) - 1]}</h2>${listW(A)}`).join(''); };
const yr = `${now.getFullYear()}–${now.getFullYear() + 1}`;
// ---------- Free exhibitor lists hub (idea 12): upcoming fairs with an official exhibitor list link (x.exl), by industry — 10times gates these behind sign-up ----------
const XL = up.filter(f => httpsOk(f.x.exl) && f.x.st !== 2);
const xlByInd = TYPE.map((T, ti) => [ti, XL.filter(f => f.ti === ti)]).filter(a => a[1].length).sort((a, b) => b[1].length - a[1].length);
const xlItem = (f, lang) => { const E2 = u => (lang === 'en' ? '/en' : '') + u, k = f.x.exh ? (lang === 'en' ? `${num(f.x.exh)} exhibitors` : `${num(f.x.exh)} عارض`) : '';
  return `<li><a href="${E2(`/fairs/${f.slug}/`)}"><b>${esc(f.name)}</b></a>${chkMark(f)}<br><small>${esc(lang === 'en' ? fmtEn(f.s) : fmtAr(f.s))} · ${esc(lang === 'en' ? `${en(CITY[f.ci])}, ${ctryEn(f.cc)}` : where(f))}${k ? ' · ' + k : ''}</small><br><a href="${esc(f.x.exl)}" rel="noopener" target="_blank">📋 ${lang === 'en' ? 'Official exhibitor list' : 'قائمة العارضين الرسمية · Exhibitor list'} ↗</a></li>`; };
if (XL.length) {
  out('/exhibitor-lists/', page({
    title: `قوائم العارضين المجانية للمعارض القادمة ${yr} | Free exhibitor lists | أطلس المعارض`,
    desc: `روابط مباشرة لقوائم العارضين الرسمية في ${XL.length} معرض قادم، مجاناً وبدون تسجيل. Direct links to the official exhibitor lists of ${XL.length} upcoming trade shows — free, no sign-up.`, url: '/exhibitor-lists/',
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><div class="card"><h1>قوائم العارضين المجانية<br><span class="en" style="font-size:20px">Free exhibitor lists</span></h1><p>تبي تعرف مين بيعرض قبل ما تسافر؟ هذي روابط مباشرة لقوائم العارضين الرسمية في مواقع ${XL.length} معرض قادم، بدون تسجيل وبدون اشتراك. القائمة تكبر كل ما أضفنا روابط جديدة.</p><p class="en">Want to know who is exhibiting before you travel? Direct links to the official exhibitor lists of ${XL.length} upcoming exhibitions — no sign-up, no subscription.</p>
<ul class="chips">${xlByInd.map(([ti, A]) => `<li><a href="#i${ti}">${esc(ar(TYPE[ti]))} (${A.length})</a></li>`).join('')}</ul></div>
${xlByInd.map(([ti, A]) => `<div class="card" id="i${ti}"><h2>${esc(ar(TYPE[ti]))} · ${esc(en(TYPE[ti]))}</h2><ul class="l">${A.map(f => xlItem(f)).join('')}</ul><p><a href="/industry/${indSlug(ti)}/">كل معارض ${esc(ar(TYPE[ti]))} ←</a></p></div>`).join('')}
<div class="card"><p><small>القوائم في مواقع المنظّمين الرسمية وقد تتحدث حتى يوم المعرض. · Lists are hosted on the organisers' official websites and may change until the show opens.</small></p></div>`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free exhibitor lists', itemListElement: XL.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) }, crumbsLD([['أطلس المعارض', '/'], ['قوائم العارضين', '/exhibitor-lists/']])],
  }));
  urls.push('/exhibitor-lists/');
}

// ---------- Organiser pages (/organizer/<slug>/) + hub (/organizer/) ----------
const orgStats = k => {
  const L = ORGP[k], upO = L.filter(f => !f.past), pastO = L.filter(f => f.past).reverse(), nm = orgName(k);
  const cnt = a => { const c = {}; a.forEach(v => c[v] = (c[v] || 0) + 1); return Object.keys(c).sort((x, y) => c[y] - c[x]).map(v => [v, c[v]]); };
  const ccs = cnt(L.map(f => f.cc)), cis = cnt(L.map(f => f.ci)), tis = cnt(L.map(f => String(f.ti))), vens = cnt(L.map(f => f.ven).filter(v => VENP[v]));
  const big = [...L].filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis)[0];
  return { L, upO, pastO, nm, nAr: ar(nm), nEn: en(nm), ccs, cis, tis, vens, big, nxt: upO[0] };
};
const orgFaq = (o, lang) => {
  const { upO, nEn, nAr, ccs, cis, tis, big, nxt } = o, Q = [];
  Q.push([`كم معرض تنظّم ${nAr}؟`, `How many exhibitions does ${nEn} organise?`,
    `يعرض أطلس المعارض ${upO.length} ${upO.length === 1 ? 'معرضاً قادماً' : upO.length <= 10 ? 'معارض قادمة' : 'معرضاً قادماً'} من تنظيم ${nAr}، من أصل ${o.L.length} معرض مسجّل.`,
    `Expo Atlas lists ${upO.length} upcoming exhibition${upO.length === 1 ? '' : 's'} organised by ${nEn}, out of ${o.L.length} listed in total.`]);
  Q.push([`أين تقام معارض ${nAr}؟`, `Where are ${nEn} exhibitions held?`,
    `في ${ccs.length === 1 ? 'دولة واحدة' : ccs.length === 2 ? 'دولتين' : ccs.length + (ccs.length <= 10 ? ' دول' : ' دولة')}: ${ccs.slice(0, 8).map(([c]) => ctryAr(c)).join('، ')}؛ وأكثر المدن: ${cis.slice(0, 5).map(([c]) => ar(CITY[c])).join('، ')}.`,
    `In ${ccs.length} countr${ccs.length === 1 ? 'y' : 'ies'}: ${ccs.slice(0, 8).map(([c]) => ctryEn(c)).join(', ')}; main cities: ${cis.slice(0, 5).map(([c]) => en(CITY[c])).join(', ')}.`]);
  Q.push([`ما هي قطاعات معارض ${nAr}؟`, `Which industries do ${nEn} exhibitions cover?`,
    tis.slice(0, 6).map(([t, n]) => `${ar(TYPE[+t])} (${n})`).join('، ') + '.', tis.slice(0, 6).map(([t, n]) => `${en(TYPE[+t])} (${n})`).join(', ') + '.']);
  if (nxt) Q.push([`ما هو أقرب معرض لـ ${nAr}؟`, `What is the next ${nEn} exhibition?`,
    `${nxt.name} في ${ar(CITY[nxt.ci])}، ${ctryAr(nxt.cc)} من ${fmtAr(nxt.s)} إلى ${fmtAr(nxt.e)}.`, `${nxt.name} in ${en(CITY[nxt.ci])}, ${ctryEn(nxt.cc)}, from ${fmtEn(nxt.s)} to ${fmtEn(nxt.e)}.`, `/fairs/${nxt.slug}/`]);
  if (big) Q.push([`ما هو أكبر معارض ${nAr}؟`, `What is the largest ${nEn} exhibition?`,
    `حسب عدد الزوار المنشور: ${big.name} (${num(big.x.vis)} زائر${big.x.exh ? `، ${num(big.x.exh)} عارض` : ''}).`, `By published visitor numbers: ${big.name} (${num(big.x.vis)} visitors${big.x.exh ? `, ${num(big.x.exh)} exhibitors` : ''}).`, `/fairs/${big.slug}/`]);
  return Q;
};
const famLD = (nm, lang) => { const { par, parUrl, br } = orgFam(nm), P = lang === 'en' ? '/en' : '', r = {};
  if (par) r.parentOrganization = { '@type': 'Organization', name: en(par), ...(parUrl ? { url: SITE + P + parUrl } : {}) };
  if (br.length) r.subOrganization = br.map(([b, , , u]) => ({ '@type': 'Organization', name: en(b), ...(u ? { url: SITE + P + u } : {}) }));
  return r; };
const orgLD = (o, url, lang) => ({ '@context': 'https://schema.org', '@type': 'Organization', name: o.nEn, ...(o.nAr !== o.nEn ? { alternateName: o.nAr } : {}), url: SITE + url, ...famLD(o.nm, lang),
  event: o.upO.slice(0, 20).map(f => ({ '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e), url: `${SITE}${lang === 'en' ? '/en' : ''}/fairs/${f.slug}/`,
    location: { '@type': 'Place', name: f.ven ? en(VEN[f.ven]) : en(CITY[f.ci]), address: { '@type': 'PostalAddress', addressLocality: en(CITY[f.ci]), addressCountry: f.cc.toUpperCase() } } })) });
const orgKeys = Object.keys(ORGP).sort((a, b) => ORGP[b].filter(f => !f.past).length - ORGP[a].filter(f => !f.past).length || a.localeCompare(b));
for (const k of orgKeys) {
  const o = orgStats(k), { upO, pastO, nAr, nEn, ccs, tis, vens } = o, url = `/organizer/${k}/`, Q = orgFaq(o);
  const sumAr = `${nAr} جهة تنظيم معارض. يعرض أطلس المعارض ${upO.length} ${upO.length === 1 ? 'معرضاً قادماً' : upO.length <= 10 ? 'معارض قادمة' : 'معرضاً قادماً'} من تنظيمها في ${ccs.length === 1 ? 'دولة واحدة' : ccs.length === 2 ? 'دولتين' : ccs.length + (ccs.length <= 10 ? ' دول' : ' دولة')}${o.nxt ? `، أقربها ${o.nxt.name} (${fmtAr(o.nxt.s)})` : ''}.`;
  const sumEn = `${nEn} is an exhibition organiser. Expo Atlas lists ${upO.length} upcoming exhibition${upO.length === 1 ? '' : 's'} by ${nEn} in ${ccs.length} countr${ccs.length === 1 ? 'y' : 'ies'}${o.nxt ? `; the next is ${o.nxt.name} (${fmtEn(o.nxt.s)})` : ''}.`;
  const fq = { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([qa, qe, aa, ae]) => ({ '@type': 'Question', name: `${qa} · ${qe}`, acceptedAnswer: { '@type': 'Answer', text: `${aa} ${ae}` } })) };
  out(url, page({
    title: `معارض ${nAr} ${yr} | ${nEn} exhibitions & trade shows | أطلس المعارض`,
    desc: `${sumAr} ${sumEn}`.slice(0, 300), url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/organizer/">منظّمو المعارض</a></p>
<div class="card"><h1>معارض ${esc(nAr)}<br><span class="en" style="font-size:20px">${esc(nEn)} — exhibitions</span></h1><p>${esc(sumAr)}</p><p class="en">${esc(sumEn)}</p>
<dl><dt>المعارض القادمة · <span class="en">Upcoming</span></dt><dd>${upO.length}</dd><dt>الدول · <span class="en">Countries</span></dt><dd>${ccs.map(([c, n]) => `<a href="/country/${c}/">${esc(ctryAr(c))}</a> (${n})`).join('، ')}</dd>
<dt>القطاعات · <span class="en">Industries</span></dt><dd>${tis.map(([t, n]) => `<a href="/industry/${indSlug(+t)}/">${esc(ar(TYPE[+t]))}</a> (${n})`).join('، ')}</dd>${vens.length ? `<dt>مراكز المعارض · <span class="en">Venues</span></dt><dd>${vens.slice(0, 10).map(([v, n]) => `<a href="/venue/${v}/">${esc(ar(VEN[v]))}</a> (${n})`).join('، ')}</dd>` : ''}</dl></div>
${famHtml(o.nm, 'ar')}<div class="card"><h2>المعارض القادمة · Upcoming exhibitions</h2>${listW(upO)}</div>
${pastO.length ? `<div class="card"><h2>معارض منتهية · Past exhibitions</h2>${list(pastO.slice(0, 30))}</div>` : ''}
<div class="card faq"><h2>أسئلة شائعة · FAQ</h2>${Q.map(([qa, qe, aa, ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qa)}<span class="en" style="display:block">${esc(qe)}</span></h3><p>${esc(aa)}${link ? ` <a href="${link}">←</a>` : ''}</p><p class="en">${esc(ae)}</p>`).join('')}</div>
<div class="card"><p>أنت من ${esc(nAr)}؟ صحّح أي معلومة من نموذج «صحّح هذه المعلومة» في صفحة المعرض، أو <a href="/#add">أضف معرضك</a> مجاناً. · <span class="en">Are you ${esc(nEn)}? Suggest corrections on any exhibition page or add your exhibition for free.</span></p><a href="/organizer/">كل منظّمي المعارض · All organisers</a></div>`,
    jsonld: [orgLD(o, url), crumbsLD([['أطلس المعارض', '/'], ['منظّمو المعارض', '/organizer/'], [nAr, url]]), fq],
  }));
  urls.push(url);
}
out('/organizer/', page({
  title: `منظّمو المعارض حول العالم ${yr} | Exhibition organisers | أطلس المعارض`,
  desc: `${orgKeys.length} جهة منظّمة للمعارض مع معارضها القادمة ودولها وقطاعاتها. ${orgKeys.length} exhibition organisers and their upcoming trade shows.`, url: '/organizer/',
  body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><div class="card"><h1>منظّمو المعارض<br><span class="en" style="font-size:20px">Exhibition organisers</span></h1><p>${orgKeys.length} جهة منظّمة لها 3 معارض أو أكثر في أطلس المعارض، مرتبة حسب عدد المعارض القادمة. · <span class="en">${orgKeys.length} organisers with 3+ listed exhibitions, ranked by upcoming shows.</span></p></div>
<div class="card"><ul class="l">${orgKeys.map(k => { const L = ORGP[k], u = L.filter(f => !f.past).length, cs = [...new Set(L.map(f => f.cc))]; return `<li><a href="/organizer/${k}/"><b>${esc(ar(orgName(k)))}</b></a><br><small>${u} معرض قادم · ${u} upcoming · ${cs.slice(0, 5).map(c => esc(ctryAr(c))).join('، ')}${cs.length > 5 ? '…' : ''}</small></li>`; }).join('')}</ul></div>`,
  jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Exhibition organisers', itemListElement: orgKeys.slice(0, 100).map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/organizer/${k}/`, name: en(orgName(k)) })) }, crumbsLD([['أطلس المعارض', '/'], ['منظّمو المعارض', '/organizer/']])],
}));
urls.push('/organizer/');
// ---------- Evergreen show pages (/show/<slug>/, idea 14) ----------
const showData = k => { const L = SER[k], f0 = L[L.length - 1], up = L.filter(g => !g.past), nxt = up[0], ex = expNext(L), nm = nmNoYr(f0.name);
  const org = [...L].reverse().map(g => g.x.org).find(o => o && typeof o === 'string'), cy = [...L].reverse().map(g => g.x.cyc).find(c => c && cycAr[c]);
  const vens = [...new Set(L.map(g => g.ven).filter(Boolean))];
  return { L, f0, up, nxt, ex, nm, org, cy, vens, url: `/show/${SHOW[k]}/` }; };
const showFaq = (d, lang) => { const { L, f0, nxt, ex, nm, org, cy } = d, cA = ar(CITY[f0.ci]), cE = en(CITY[f0.ci]), Q = [];
  Q.push([`متى الدورة القادمة من ${nm}؟`, `When is the next ${nm}?`,
    nxt ? `الدورة القادمة: ${nxt.name} من ${fmtAr(nxt.s)} إلى ${fmtAr(nxt.e)} في ${cA}.` : ex ? `لم تُعلن الدورة القادمة رسمياً بعد؛ حسب دورية المعرض يُتوقع تقريباً في ${MAR0[ex.d.getMonth()]} ${ex.d.getFullYear()}.` : `لم تُعلن الدورة القادمة رسمياً بعد. آخر دورة مسجّلة: ${f0.name} (${fmtAr(f0.s)}).`,
    nxt ? `The next edition, ${nxt.name}, runs from ${fmtEn(nxt.s)} to ${fmtEn(nxt.e)} in ${cE}.` : ex ? `The next edition has not been officially announced; based on its frequency it is expected around ${MEN0[ex.d.getMonth()]} ${ex.d.getFullYear()}.` : `The next edition has not been officially announced yet. Latest listed: ${f0.name} (${fmtEn(f0.s)}).`,
    nxt ? `/fairs/${nxt.slug}/` : '']);
  Q.push([`أين يقام ${nm}؟`, `Where is ${nm} held?`, `في ${f0.ven ? ar(VEN[f0.ven]) + '، ' : ''}${cA}، ${ctryAr(f0.cc)}.`, `${f0.ven ? 'At ' + en(VEN[f0.ven]) + ', ' : 'In '}${cE}, ${ctryEn(f0.cc)}.`]);
  if (cy && cy !== 'o') Q.push([`كم مرة يقام ${nm}؟`, `How often is ${nm} held?`, `دورية المعرض: ${cycAr[cy]}.`, `Frequency: ${cycEn[cy].toLowerCase()}.`]);
  if (org) Q.push([`من ينظّم ${nm}؟`, `Who organises ${nm}?`, `الجهة المنظمة: ${org}.`, `Organised by ${en(org)}.`, orgLink(org)]);
  Q.push([`كم دورة من ${nm} في أطلس المعارض؟`, `How many editions of ${nm} are listed?`, `${L.length === 2 ? 'دورتان' : L.length + (L.length <= 10 ? ' دورات' : ' دورة')}: ${L.map(g => g.s.getFullYear()).join('، ')}.`, `${L.length} editions: ${L.map(g => g.s.getFullYear()).join(', ')}.`]);
  return Q; };
const showLD = (d, lang) => { const P = lang === 'en' ? '/en' : '', { L, f0, nm, org } = d;
  return { '@context': 'https://schema.org', '@type': 'EventSeries', name: nm, url: SITE + P + d.url, ...(org ? { organizer: { '@type': 'Organization', name: en(org) } } : {}),
    location: { '@type': 'Place', name: f0.ven ? en(VEN[f0.ven]) : en(CITY[f0.ci]), address: { '@type': 'PostalAddress', addressLocality: en(CITY[f0.ci]), addressCountry: f0.cc.toUpperCase() } },
    subEvent: L.map(g => ({ '@type': 'ExhibitionEvent', name: g.name, startDate: iso(g.s), endDate: iso(g.e), url: `${SITE}${P}/fairs/${g.slug}/` })) }; };
const showKeys = Object.keys(SHOW).sort((a, b) => SHOW[a].localeCompare(SHOW[b]));
for (const k of showKeys) {
  const d = showData(k), { L, f0, up, nxt, nm, org, cy, vens, url } = d, Q = showFaq(d), cA = ar(CITY[f0.ci]), cE = en(CITY[f0.ci]), tA = ar(TYPE[f0.ti]), tE = en(TYPE[f0.ti]);
  const sumAr = `${nm} معرض ${tA} في ${cA}، ${ctryAr(f0.cc)}${cy && cy !== 'o' ? ` يقام ${cycAr[cy] === 'سنوي' ? 'سنوياً' : cycAr[cy]}` : ''}. ${nxt ? `الدورة القادمة من ${fmtAr(nxt.s)} إلى ${fmtAr(nxt.e)}.` : 'الدورة القادمة لم تُعلن رسمياً بعد.'}`;
  const sumEn = `${nm} is ${/^[aeiou]/i.test(tE) ? 'an' : 'a'} ${tE} exhibition in ${cE}, ${ctryEn(f0.cc)}${cy && cy !== 'o' ? ` (${cycEn[cy].toLowerCase()})` : ''}. ${nxt ? `Next edition: ${fmtEn(nxt.s)} – ${fmtEn(nxt.e)}.` : 'The next edition has not been officially announced yet.'}`;
  const fq = { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([qa, qe, aa, ae]) => ({ '@type': 'Question', name: `${qa} · ${qe}`, acceptedAnswer: { '@type': 'Answer', text: `${aa} ${ae}` } })) };
  const row = (a, b, v) => v ? `<dt>${a} · <span class="en">${b}</span></dt><dd>${v}</dd>` : '';
  out(url, page({ title: `${nm} — كل الدورات والتواريخ | ${nm} dates, all editions | أطلس المعارض`, desc: `${sumAr} ${sumEn}`.slice(0, 300), url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/country/${f0.cc}/">${esc(ctryAr(f0.cc))}</a> › <a href="/city/${f0.ci}/">${esc(cA)}</a></p>
<div class="card"><h1>${esc(nm)}<br><span class="en" style="font-size:20px">${esc(nm)} — all editions</span></h1><p>${esc(sumAr)}</p><p class="en">${esc(sumEn)}</p>
${nxt ? `<a class="cta" href="/fairs/${nxt.slug}/">الدورة القادمة: ${esc(nxt.name)} · Next edition</a>` : ''}
<dl>${row('القطاع', 'Industry', `<a href="/industry/${indSlug(f0.ti)}/">${esc(tA)}</a>`)}${row('المدينة', 'City', `<a href="/city/${f0.ci}/">${esc(cA)}</a>، ${esc(ctryAr(f0.cc))}`)}${row('المكان', 'Venue', vens.map(v => venLink(v) ? `<a href="${venLink(v)}">${esc(ar(VEN[v]))}</a>` : esc(ar(VEN[v]))).join('، '))}${row('الدورية', 'Frequency', cy ? `${cycAr[cy]} · ${cycEn[cy]}` : '')}${row('الجهة المنظمة', 'Organiser', org ? (orgLink(org) ? `<a href="${orgLink(org)}">${esc(org)}</a>` : esc(org)) : '')}</dl></div>
${expCard(f0, 'ar')}
<div class="card"><h2>كل الدورات · All editions</h2>${list([...L].reverse())}</div>
<div class="card faq"><h2>أسئلة شائعة · FAQ</h2>${Q.map(([qa, qe, aa, ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qa)}<span class="en" style="display:block">${esc(qe)}</span></h3><p>${esc(aa)}${link ? ` <a href="${link}">←</a>` : ''}</p><p class="en">${esc(ae)}</p>`).join('')}</div>
<div class="card"><a href="/city/${f0.ci}/">كل معارض ${esc(cA)} · All exhibitions in ${esc(cE)}</a> · <a href="/industry/${indSlug(f0.ti)}/">كل معارض ${esc(tA)} · All ${esc(tE)} exhibitions</a></div>`,
    jsonld: [showLD(d), crumbsLD([['أطلس المعارض', '/'], [ctryAr(f0.cc), `/country/${f0.cc}/`], [cA, `/city/${f0.ci}/`], [nm, url]]), fq] }));
  urls.push(url);
}
// Old organiser URLs of names now merged by ORG_ALIAS keep working: tiny redirect pages (meta refresh + canonical), not listed in the sitemap.
const orgMoved = [];
for (const [al, cn] of Object.entries(ORG_ALIAS)) { const from = slugify(en(al)), to = orgSlug(cn);
  if (from === to || ORGP[from] || !ORGP[to] || orgMoved.some(m => m[0] === from)) continue; orgMoved.push([from, to]);
  for (const pre of ['', '/en']) { const u = `${pre}/organizer/${to}/`;
    outFile(`${pre}/organizer/${from}/index.html`, `<!DOCTYPE html><html lang="${pre ? 'en' : 'ar'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(en(cn))}</title><link rel="canonical" href="${SITE}${u}"><meta http-equiv="refresh" content="0;url=${u}"></head><body><p><a href="${u}">${esc(en(cn))}</a></p></body></html>\n`); } }

const indLinks = [], monLinks = [];
TYPE.forEach((T, ti) => {
  const L = up.filter(f => f.ti === ti); if (!L.length) return;
  const slug = slugify(en(T)), url = `/industry/${slug}/`, tAr = ar(T), tEn = en(T);
  const big = [...L].filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis).slice(0, 5);
  const countries = [...new Set(L.map(f => f.cc))];
  out(url, page({
    title: `معارض ${tAr} ${yr} حول العالم | ${tEn} trade shows ${yr} | أطلس المعارض`,
    desc: `${L.length} معرض قادم في قطاع ${tAr} في ${countries.length} دولة، بالتواريخ والأماكن وعدد الزوار. Upcoming ${tEn} exhibitions worldwide.`,
    url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><div class="card"><h1>معارض ${esc(tAr)} القادمة حول العالم<br><span class="en" style="font-size:20px">Upcoming ${esc(tEn)} exhibitions worldwide</span></h1><p>${L.length} معرض قادم في ${countries.length} دولة. ${big.length ? `أكبرها حسب عدد الزوار: ${big.slice(0, 3).map(f => esc(f.name)).join('، ')}.` : ''}</p><a class="cta" href="/#explore">ابحث وفلتر في الموقع · Explore</a></div>
${(() => { const cs = countries.filter(cc => IC[ti + '|' + cc]).sort((a, b) => IC[ti + '|' + b].length - IC[ti + '|' + a].length); return cs.length ? `<div class="card"><h2>حسب الدولة · By country</h2><ul class="chips">${cs.map(cc => `<li><a href="${icUrl(ti, cc)}">${esc(ctryAr(cc))} · ${esc(ctryEn(cc))} (${IC[ti + '|' + cc].length})</a></li>`).join('')}</ul></div>` : ''; })()}${big.length ? `<div class="card"><h2>الأكبر حسب الزوار · Largest by visitors</h2>${listW(big)}</div>` : ''}<div class="card">${byMonth(L)}</div>`,
    jsonld: { '@context': 'https://schema.org', '@type': 'ItemList', name: `${tEn} exhibitions`, itemListElement: L.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
  }));
  for (const cc of countries) {
    const A = IC[ti + '|' + cc]; if (!A) continue;
    const u2 = icUrl(ti, cc), cAr = ctryAr(cc), cEn = ctryEn(cc);
    const cityN = [...new Set(A.map(f => f.ci))].map(ci => ar(CITY[ci]));
    const bigC = A.filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis)[0];
    const others = countries.filter(c => c !== cc && IC[ti + '|' + c]).sort((a, b) => IC[ti + '|' + b].length - IC[ti + '|' + a].length).slice(0, 12);
    const sumAr = `${A.length} معرض قادم في قطاع ${tAr} في ${cAr}، في ${cityN.length === 1 ? 'مدينة ' + cityN[0] : cityN.length + ' مدن: ' + cityN.slice(0, 6).join('، ')}. أقربها ${A[0].name} (${fmtAr(A[0].s)})${bigC ? `، وأكبرها حسب عدد الزوار ${bigC.name} (${num(bigC.x.vis)} زائر)` : ''}.`;
    const sumEn = `${A.length} upcoming ${tEn} exhibitions in ${cEn}. The next one is ${A[0].name} (${fmtEn(A[0].s)})${bigC ? `; the largest by visitors is ${bigC.name} (${num(bigC.x.vis)} visitors)` : ''}.`;
    out(u2, page({
      title: `معارض ${tAr} في ${cAr} ${yr} | ${tEn} exhibitions in ${cEn} ${yr} | أطلس المعارض`,
      desc: `${sumAr} ${sumEn}`.slice(0, 300),
      url: u2,
      body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="${url}">${esc(tAr)}</a> › <a href="/country/${cc}/">${esc(cAr)}</a></p><div class="card"><h1>معارض ${esc(tAr)} في ${esc(cAr)} ${yr}<br><span class="en" style="font-size:20px">${esc(tEn)} exhibitions in ${esc(cEn)}</span></h1><p>${esc(sumAr)}</p><p class="en">${esc(sumEn)}</p><a class="cta" href="/#explore">ابحث وفلتر في الموقع · Explore</a></div>
<div class="card">${calBox(u2 + 'calendar.ics')}</div>
<div class="card">${byMonth(A)}</div>
${others.length ? `<div class="card"><h2>معارض ${esc(tAr)} في دول أخرى · ${esc(tEn)} in other countries</h2><ul class="chips">${others.map(c => `<li><a href="${icUrl(ti, c)}">${esc(ctryAr(c))} · ${esc(ctryEn(c))} (${IC[ti + '|' + c].length})</a></li>`).join('')}</ul></div>` : ''}
<div class="card"><a href="${url}">كل معارض ${esc(tAr)} · All ${esc(tEn)} exhibitions</a> · <a href="/country/${cc}/">كل معارض ${esc(cAr)} · All exhibitions in ${esc(cEn)}</a></div>`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: `${tEn} exhibitions in ${cEn}`, itemListElement: A.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
        crumbsLD([['أطلس المعارض', '/'], [tAr, url], [cAr, `/country/${cc}/`]])],
    }));
    outFile(u2 + 'calendar.ics', calIcs(`${tEn} exhibitions in ${cEn} — Expo Atlas`, A));
    urls.push(u2);
  }
  urls.push(url); indLinks.push(`<li><a href="${url}"><b>${esc(tAr)}</b> · ${esc(tEn)}</a> <small>— ${L.length}</small></li>`);
});
const months = MONTHS;
months.forEach(m => {
  const y = +m.slice(0, 4), mi = +m.slice(5) - 1, url = `/month/${m}/`;
  const L = up.filter(f => f.s.getFullYear() === y && f.s.getMonth() === mi);
  const cs = [...new Set(L.map(f => f.cc))];
  const cms = cs.filter(cc => CM[cc + '|' + m]).sort((a, b) => CM[b + '|' + m].length - CM[a + '|' + m].length);
  out(url, page({
    title: `معارض ${MAR[mi]} ${y} حول العالم | Exhibitions in ${MEN[mi]} ${y} | أطلس المعارض`,
    desc: `${L.length} معرض في ${MAR[mi]} ${y} في ${cs.length} دولة: التواريخ والمدن والقطاعات. Trade shows and exhibitions in ${MEN[mi]} ${y}.`,
    url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><div class="card"><h1>معارض ${MAR[mi]} ${y}<br><span class="en" style="font-size:20px">Exhibitions in ${MEN[mi]} ${y}</span></h1><p>${L.length} معرض في ${cs.length} دولة.</p></div>
${cms.length ? `<div class="card"><h2>حسب الدولة · By country</h2><ul class="chips">${cms.map(cc => `<li><a href="${cmUrl(cc, m)}">${esc(ctryAr(cc))} · ${esc(ctryEn(cc))} (${CM[cc + '|' + m].length})</a></li>`).join('')}</ul></div>` : ''}
${TYPE.map((T, ti) => { const A = L.filter(f => f.ti === ti); return A.length ? `<div class="card"><h2>${esc(ar(T))} · ${esc(en(T))}</h2>${listW(A)}</div>` : ''; }).join('')}`,
  }));
  urls.push(url); monLinks.push(`<li><a href="${url}"><b>${MAR[mi]} ${y}</b> · ${MEN[mi]} ${y}</a> <small>— ${L.length}</small></li>`);
  // Country × month pages (e.g. /month/2027-03/sa/) — exact dates only, ended fairs never listed.
  for (const cc of cms) {
    const A = CM[cc + '|' + m], u2 = cmUrl(cc, m), cAr = ctryAr(cc), cEn = ctryEn(cc);
    const mAr = `${MAR[mi]} ${y}`, mEn = `${MEN[mi]} ${y}`;
    const cis = [...new Set(A.map(f => f.ci))], cityN = cis.map(ci => ar(CITY[ci])), cityNe = cis.map(ci => en(CITY[ci]));
    const tis = [...new Set(A.map(f => f.ti))];
    const bigC = A.filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis)[0];
    const free = A.filter(f => [0, 2].includes(f.x.fee)).length;
    const sumAr = `${A.length} معرض ${A.length <= 10 ? 'تبدأ' : 'يبدأ'} في ${cAr} خلال ${mAr}، في ${cityN.length === 1 ? 'مدينة ' + cityN[0] : cityN.length === 2 ? 'مدينتين: ' + cityN.join(' و') : cityN.length + ' مدن: ' + cityN.slice(0, 6).join('، ')}، وفي ${tis.length} ${tis.length === 1 ? 'قطاع' : tis.length <= 10 ? 'قطاعات' : 'قطاعاً'}. أولها ${A[0].name} (${fmtAr(A[0].s)})${bigC ? `، وأكبرها حسب عدد الزوار ${bigC.name} (${num(bigC.x.vis)} زائر)` : ''}.`;
    const sumEn = `${A.length} exhibitions start in ${cEn} in ${mEn}, in ${cityNe.slice(0, 6).join(', ')}. The first is ${A[0].name} (${fmtEn(A[0].s)})${bigC ? `; the largest by visitors is ${bigC.name} (${num(bigC.x.vis)} visitors)` : ''}.`;
    const cmMs = MONTHS.filter(k => CM[cc + '|' + k]), pi = cmMs.indexOf(m), prevM = cmMs[pi - 1], nextM = cmMs[pi + 1];
    const mLab = k => `${MAR[+k.slice(5) - 1]} ${k.slice(0, 4)} · ${MEN[+k.slice(5) - 1]}`;
    const others = cms.filter(c => c !== cc).slice(0, 12);
    const qa = [
      [`كم معرض في ${cAr} في ${mAr}؟`, `How many exhibitions are in ${cEn} in ${mEn}?`, `${A.length} معرض مسجّل في أطلس المعارض تبدأ في ${mAr}، في ${cityN.join('، ')}.`, `Expo Atlas lists ${A.length} exhibitions starting in ${cEn} in ${mEn}, in ${cityNe.join(', ')}.`],
      [`ما أول معرض في ${cAr} في ${mAr}؟`, `Which is the first exhibition in ${cEn} in ${mEn}?`, `${A[0].name} في ${ar(CITY[A[0].ci])} من ${fmtAr(A[0].s)} إلى ${fmtAr(A[0].e)}.`, `${A[0].name} in ${en(CITY[A[0].ci])}, ${fmtEn(A[0].s)} – ${fmtEn(A[0].e)}.`],
      ...(bigC ? [[`ما أكبر معرض في ${cAr} في ${mAr}؟`, `Which is the largest exhibition in ${cEn} in ${mEn}?`, `حسب عدد الزوار المنشور: ${bigC.name} (${num(bigC.x.vis)} زائر) في ${ar(CITY[bigC.ci])}.`, `By published visitor numbers: ${bigC.name} (${num(bigC.x.vis)} visitors) in ${en(CITY[bigC.ci])}.`]] : []),
      ...(free ? [[`هل فيه معارض دخولها مجاني؟`, `Are there free-entry exhibitions?`, `نعم، ${free} من معارض ${mAr} في ${cAr} دخولها مجاني أو مجاني مع تسجيل مسبق حسب بيانات المنظّم. افتح صفحة كل معرض للتفاصيل.`, `Yes — ${free} of them are free or free with pre-registration according to the organisers.`]] : []),
    ];
    out(u2, page({
      title: `معارض ${cAr} في ${mAr} | Exhibitions in ${cEn} in ${mEn} | أطلس المعارض`,
      desc: `${sumAr} ${sumEn}`.slice(0, 300),
      url: u2,
      body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="${url}">${esc(mAr)}</a> › <a href="/country/${cc}/">${esc(cAr)}</a></p><div class="card"><h1>معارض ${esc(cAr)} في ${esc(mAr)}<br><span class="en" style="font-size:20px">Exhibitions in ${esc(cEn)} in ${esc(mEn)}</span></h1><p>${esc(sumAr)}</p><p class="en">${esc(sumEn)}</p><p><small>كل التواريخ بالأيام من مصادر منشورة، والمعارض المنتهية ما تظهر هنا. · Exact dates from published sources; ended exhibitions are never listed.</small></p><a class="cta" href="/#c-${cc}">ابحث وفلتر في الموقع · Explore</a></div>
<div class="card"><h2>المعارض بالترتيب · Exhibitions by date</h2>${listW(A)}</div>
${tis.some(ti => icUrl(ti, cc)) ? `<div class="card"><h2>حسب القطاع في ${esc(cAr)} · By industry</h2><ul class="chips">${tis.filter(ti => icUrl(ti, cc)).map(ti => `<li><a href="${icUrl(ti, cc)}">${esc(ar(TYPE[ti]))} · ${esc(en(TYPE[ti]))}</a></li>`).join('')}</ul></div>` : ''}
<div class="card"><h2>أسئلة شائعة · FAQ</h2>${qa.map(([qA, qE, aA, aE]) => `<h3>${esc(qA)} <span class="en mut" style="font-size:14px">${esc(qE)}</span></h3><p>${esc(aA)}</p><p class="en">${esc(aE)}</p>`).join('')}</div>
<div class="card"><p>${prevM ? `→ <a href="${cmUrl(cc, prevM)}">${esc(cAr)}: ${esc(mLab(prevM))}</a>` : ''}${prevM && nextM ? ' · ' : ''}${nextM ? `<a href="${cmUrl(cc, nextM)}">${esc(cAr)}: ${esc(mLab(nextM))}</a> ←` : ''}</p>
${others.length ? `<h2>دول أخرى في ${esc(mAr)} · Other countries in ${esc(mEn)}</h2><ul class="chips">${others.map(c => `<li><a href="${cmUrl(c, m)}">${esc(ctryAr(c))} · ${esc(ctryEn(c))} (${CM[c + '|' + m].length})</a></li>`).join('')}</ul>` : ''}
<p><a href="/country/${cc}/">كل معارض ${esc(cAr)} · All exhibitions in ${esc(cEn)}</a> · <a href="${url}">كل معارض ${esc(mAr)} · All of ${esc(mEn)}</a></p></div>`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: `Exhibitions in ${cEn} in ${mEn}`, itemListElement: A.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([qA, qE, aA, aE]) => ({ '@type': 'Question', name: `${qA} · ${qE}`, acceptedAnswer: { '@type': 'Answer', text: `${aA} ${aE}` } })) },
        crumbsLD([['أطلس المعارض', '/'], [mAr, url], [cAr, u2]])],
    }));
    urls.push(u2);
  }
});

// ---------- This week: exhibitions running today + starting in the next 7 days (rebuilt daily by the Action) ----------
const wkEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
const onNow = up.filter(f => f.s <= now && f.x.st !== 2), soon = up.filter(f => f.s > now && f.s <= wkEnd && f.x.st !== 2);
const byCountry = L => { const g = {}; L.forEach(f => (g[f.cc] = g[f.cc] || []).push(f)); return Object.entries(g).sort((a, b) => b[1].length - a[1].length).map(([cc, A]) => `<h3>${esc(ctryAr(cc))} · ${esc(ctryEn(cc))} <small>(${A.length})</small></h3>${listW(A)}`).join(''); };
{
  const url = '/this-week/';
  out(url, page({
    title: `معارض هذا الأسبوع والجارية الآن | Exhibitions this week & happening now | أطلس المعارض`,
    desc: `${onNow.length} معرض يقام الآن و${soon.length} معرض يبدأ خلال 7 أيام حول العالم، بالتواريخ والمدن. ${onNow.length} exhibitions on now and ${soon.length} starting this week worldwide.`,
    url,
    body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><div class="card"><h1>معارض هذا الأسبوع · الجارية الآن<br><span class="en" style="font-size:20px">Exhibitions this week &amp; happening now</span></h1><p>تتحدث هذه الصفحة يومياً. آخر تحديث: ${esc(fmtAr(now))} · <span class="en">Updated daily — last update ${esc(fmtEn(now))}</span></p><p>🟢 ${onNow.length} يقام الآن · On now &nbsp; 📅 ${soon.length} يبدأ خلال 7 أيام · Starting within 7 days</p></div>
<div class="card"><h2>🟢 يقام الآن · On now</h2>${onNow.length ? byCountry(onNow) : '<p>لا توجد معارض جارية اليوم في الأطلس. · None today.</p>'}</div>
<div class="card"><h2>📅 يبدأ خلال 7 أيام · Starting within 7 days</h2>${soon.length ? byCountry(soon) : '<p>لا توجد معارض تبدأ خلال الأيام السبعة القادمة. · None this week.</p>'}</div>
<div class="card">${monLinks.length ? `<a href="${monLinks[0].match(/href="([^"]+)"/)[1]}">معارض هذا الشهر · This month</a> · ` : ''}<a href="/#explore">ابحث في كل المعارض · Explore all</a></div>`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Exhibitions this week', itemListElement: [...onNow, ...soon].slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/fairs/${f.slug}/`, name: f.name })) },
      crumbsLD([['أطلس المعارض', '/'], ['معارض هذا الأسبوع', url]])],
  }));
  urls.push(url);
}

// Guides written by the content agent: content/guides/*.md  (front matter: title, description, date)
const md = t => {
  const inl = z => esc(z).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (m0, a, h) => liveLink(h) ? `<a href="${h}">${a}</a>` : a);
  const out2 = []; let list = null;
  for (const line of t.split('\n')) {
    const l = line.trimEnd();
    if (/^\s*[-*] /.test(l)) { if (!list) { list = []; } list.push(`<li>${inl(l.replace(/^\s*[-*] /, ''))}</li>`); continue; }
    if (list) { out2.push(`<ul>${list.join('')}</ul>`); list = null; }
    if (!l.trim()) continue;
    const h = l.match(/^(#{1,3}) (.*)$/);
    out2.push(h ? `<h${h[1].length + 1}>${inl(h[2])}</h${h[1].length + 1}>` : `<p>${inl(l)}</p>`);
  }
  if (list) out2.push(`<ul>${list.join('')}</ul>`);
  return out2.join('\n');
};
const gdir = path.join(ROOT, 'content', 'guides'), guideLinks = [];
// Internal links to pages that no longer exist (e.g. a fair the data agents renamed or removed) are shown as plain text instead of a broken link.
const deadLinks = [];
const liveLink = h => {
  if (!h.startsWith('/')) return true;
  const u = h.split(/[?#]/)[0];
  if (u === '/' || u === '/guide/' || urls.includes(u) || (fs.existsSync(gdir) && /^\/guides\/[^/]+\/$/.test(u) && fs.existsSync(path.join(gdir, u.slice(8, -1) + '.md')))) return true;
  if (!u.endsWith('/') && fs.existsSync(path.join(ROOT, u))) return true;
  deadLinks.push(h); return false;
};
if (fs.existsSync(gdir)) {
  fs.readdirSync(gdir).filter(f => f.endsWith('.md')).sort().reverse().forEach(file => {
    const raw = fs.readFileSync(path.join(gdir, file), 'utf8');
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/); const meta = {};
    if (fm) fm[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^["']|["']$/g, ''); });
    const body = fm ? raw.slice(fm[0].length) : raw, slug = file.replace(/\.md$/, ''), url = `/guides/${slug}/`;
    const title = meta.title || slug, desc = meta.description || '';
    out(url, page({ title: `${title} | أطلس المعارض`, desc, url,
      body: `<p class="mut"><a href="/">الرئيسية</a> › <a href="/guide/">دليل المعارض</a></p><article class="card">${meta.date ? `<p class="mut">${esc(meta.date)}</p>` : ''}${md(body)}</article><div class="card"><a class="cta" href="/#explore">استكشف كل المعارض · Explore all exhibitions</a></div>`,
      jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, datePublished: meta.date || undefined, publisher: { '@type': 'Organization', name: 'Expo Atlas' }, mainEntityOfPage: SITE + url } }));
    urls.push(url); guideLinks.push(`<li><a href="${url}"><b>${esc(title)}</b></a>${meta.date ? ` <small>— ${esc(meta.date)}</small>` : ''}</li>`);
  });
}
out('/guide/', page({
  title: `دليل المعارض ${yr}: حسب القطاع والشهر والدولة | Exhibition guide | أطلس المعارض`,
  desc: `دليل شامل للمعارض القادمة حول العالم حسب القطاع والشهر والدولة. Exhibition guide by industry, month and country.`,
  url: '/guide/',
  body: `<p class="mut"><a href="/">الرئيسية</a></p><div class="card"><h1>دليل المعارض<br><span class="en" style="font-size:20px">Exhibition guide</span></h1><p>${up.length} معرض قادم حول العالم، مرتبة حسب القطاع والشهر والدولة.</p></div>
${guideLinks.length ? `<div class="card"><h2>مقالات وأدلة · Guides</h2><ul class="l">${guideLinks.slice(0, 30).join('')}</ul></div>` : ''}
<div class="card"><h2>📋 قوائم العارضين · Exhibitor lists</h2><p><a href="/exhibitor-lists/">قوائم العارضين الرسمية لـ ${XL.length} معرض قادم، مجاناً · Free exhibitor lists</a></p></div>
<div class="card"><h2>منظّمو المعارض · Organisers</h2><p><a href="/organizer/">${orgKeys.length} جهة منظّمة ومعارضها القادمة · ${orgKeys.length} exhibition organisers</a></p></div>
<div class="card"><h2>حسب القطاع · By industry</h2><ul class="l">${indLinks.join('')}</ul></div>
<div class="card"><h2>حسب الشهر · By month</h2><ul class="l">${monLinks.join('')}</ul></div>
<div class="card"><h2>حسب الدولة · By country</h2><ul class="l">${W.filter(w => fairs.some(f => f.cc === w.k)).map(w => [w, ctryAr(w.k)]).sort((a, b) => a[1].localeCompare(b[1], 'ar')).map(([w, n]) => `<li><a href="/country/${w.k}/">${esc(n)} · ${esc(ctryEn(w.k))}</a></li>`).join('')}</ul></div>`,
}));
urls.push('/guide/');

// ---------- English edition (idea 9): /en/<same path> for every listing page, single-language, linked with hreflang ----------
{
  const E = u => '/en' + u, P = o => page({ ...o, lang: 'en' });
  const app = h => `/?lang=en#${h}`;
  const stEn = f => { const [sc, , sE] = status(f); return `<span class="tag ${sc}">${esc(sE)}</span>`; };
  const chkEn = f => chkOk(f) ? ` <span title="Verified against the official source" style="color:#3f6b4a">✔️</span>` : '';
  const whereEn = f => `${en(CITY[f.ci])}, ${ctryEn(f.cc)}`;
  const listE = (L, sub = f => whereEn(f)) => `<ul class="l">${L.map(f => { const k = [f.x.vis ? `${num(f.x.vis)} visitors` : '', f.x.exh ? `${num(f.x.exh)} exhibitors` : ''].filter(Boolean).join(' · '); return `<li><a href="${E(`/fairs/${f.slug}/`)}"><b>${esc(f.name)}</b></a>${chkEn(f)}<br><small>${esc(fmtEn(f.s))} – ${esc(fmtEn(f.e))} · ${esc(sub(f))}${k ? ' · ' + k : ''}</small> ${stEn(f)}</li>`; }).join('')}</ul>`;
  const byMonthE = L => { const g = {}; L.forEach(f => (g[mKey(f.s)] = g[mKey(f.s)] || []).push(f)); return Object.entries(g).map(([k, A]) => `<h2>${MEN[+k.slice(5) - 1]} ${k.slice(0, 4)}</h2>${listE(A)}`).join(''); };
  const crumb = L => `<p class="mut">${L.map(([n, u]) => `<a href="${u}">${esc(n)}</a>`).join(' › ')}</p>`;
  const ldCr = L => crumbsLD(L.map(([n, u]) => [n, u]));
  const itemList = (name, L) => ({ '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: L.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${E(`/fairs/${f.slug}/`)}`, name: f.name })) });
  const enUrls = [];
  const cRank0 = W.map(w => ({ k: w.k, n: up.filter(f => f.cc === w.k).length })).filter(c => c.n).sort((a, b) => b.n - a.n);
  const push = u => { urls.push(u); enUrls.push(u); };

  // Fair pages
  for (const f of fairs) {
    const x = f.x, cityEn = en(CITY[f.ci]), cEn = ctryEn(f.cc), venEn = f.ven ? en(VEN[f.ven]) : '', tEn = en(TYPE[f.ti]);
    const addr = ADDR && ADDR[f.ven], url = E(`/fairs/${f.slug}/`), days = Math.round((f.e - f.s) / 864e5) + 1;
    const descEn = x.desc ? en(x.desc) : `${f.name} is ${/^[aeiou]/i.test(tEn) ? 'an' : 'a'} ${tEn} exhibition in ${cityEn}, ${cEn}, from ${fmtEn(f.s)} to ${fmtEn(f.e)}${venEn ? ' at ' + venEn : ''}.`;
    const eds = fairs.filter(g => g.ci === f.ci && g !== f && baseN(g.name) === baseN(f.name)).sort((a, b) => a.s - b.s);
    const [, , Q] = faq(f, { cityAr: '', cityEn, cAr: '', cEn, venAr: '', venEn, addr, days, tAr: '', tEn, eds, url });
    const row = (a, v) => v == null || v === '' ? '' : `<dt>${a}</dt><dd>${v}</dd>`;
    const host = u => esc(new URL(u).hostname.replace('www.', ''));
    const vl = venLink(f.ven), cm = cmUrl(f.cc, mKey(f.s)), ic = icUrl(f.ti, f.cc);
    const body = `${crumb([['Home', '/en/'], [cEn, E(`/country/${f.cc}/`)], [cityEn, E(`/city/${f.ci}/`)]])}
<div class="card">${stEn(f)}
<h1>${esc(f.name)}</h1>${chkOk(f) ? `<p class="ok">✔️ Verified against the official source on ${esc(fmtEn(chkOk(f)))}</p>` : ''}<p>${esc(descEn)}</p>
${f.past || x.st === 2 || x.book === 0 ? '' : x.fee === 0 ? `<p class="ok">✅ Free entry, no registration needed — just turn up during opening hours. Check the organiser's website before you go.</p>` : `<a class="cta" href="${app('f-' + f.slug)}">Book your visit — free</a>`}</div>
<div class="card"><dl>
${row('Industry', esc(tEn))}${row('Dates', esc(`${fmtEn(f.s)} – ${fmtEn(f.e)}`))}${row('Duration', `${days} day${days > 1 ? 's' : ''}`)}
${row('City', esc(`${cityEn}, ${cEn}`))}${row('Venue', venEn ? (vl ? `<a href="${E(vl)}">${esc(venEn)}</a>` : esc(venEn)) : null)}${row('Address', addr && addr[1] ? esc(addr[1]) : null)}
${row('Opening hours', x.hrs ? esc(x.hrs) : f.h != null ? `${f.h}:00` : null)}${row('Organiser', x.org ? (orgLink(x.org) ? `<a href="${E(orgLink(x.org))}">${esc(en(x.org))}</a> <small>(${ORGP[orgSlug(x.org)].filter(g => !g.past).length} upcoming)</small>` : esc(en(x.org))) : null)}${row('Edition', x.ed != null ? num(x.ed) : null)}
${row('Frequency', x.cyc && cycEn[x.cyc] ? cycEn[x.cyc] : null)}${row('Audience', [0, 1, 2].includes(x.aud) ? audEn[x.aud] : null)}${row('Entry', [0, 1, 2].includes(x.fee) ? feeEn[x.fee] : null)}
${row('Tickets', x.tix ? esc(en(x.tix)) : null)}${row('Products', x.prod ? esc(en(x.prod)) : null)}${row('Exhibitors', x.exh != null ? num(x.exh) : null)}${row('International exhibitors', x.iexh != null ? num(x.iexh) : null)}
${row('Visitors', x.vis != null ? num(x.vis) : null)}${row('International visitors', x.ivis != null ? num(x.ivis) : null)}${row('Countries', x.cty != null ? num(x.cty) : null)}${row('Space', x.area != null ? num(x.area) + ' m²' : null)}
${row('Audited by', x.cert ? esc(x.cert) : null)}${row('Website', httpsOk(x.web) ? `<a href="${esc(x.web)}" rel="noopener">${host(x.web)}</a>` : null)}${row('Exhibitor list', httpsOk(x.exl) ? `<a href="${esc(x.exl)}" rel="noopener" target="_blank">📋 Official exhibitor list ↗</a>` : null)}${row('Registration', httpsOk(x.reg) ? `<a href="${esc(x.reg)}" rel="noopener">${host(x.reg)}</a>` : null)}${row('Source', httpsOk(f.src) ? `<a href="${esc(f.src)}" rel="noopener nofollow">${host(f.src)}</a>` : null)}
</dl><p><small>Dates come from published sources and may change — check the organiser's website before you travel.</small></p>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((venEn ? venEn + ', ' : '') + cityEn)}" rel="noopener">Map &amp; directions ↗</a>${f.past || x.st === 2 ? '' : ` · 🏨 <a href="${esc(hotelsUrl(venEn, cityEn, geoOf(f.ven)))}" rel="noopener nofollow" target="_blank">Hotels nearby ↗</a>`}</p>
${f.past || x.st === 2 ? '' : `<p>📅 Add to calendar: <a href="${esc(gcal(f, venEn, cityEn, cEn, `/fairs/${f.slug}/`))}" rel="noopener nofollow" target="_blank">Google</a> · <a href="/fairs/${f.slug}/event.ics" download>Apple / Outlook (.ics)</a></p>`}</div>
${expCard(f, 'en', E)}${eds.length ? `<div class="card"><h2>Other editions</h2><ul class="l">${eds.map(g => `<li><a href="${E(`/fairs/${g.slug}/`)}">${esc(g.name)}</a> <small>— ${esc(fmtEn(g.s))}</small></li>`).join('')}</ul>${f.show ? `<a href="${E(`/show/${f.show}/`)}">All editions of ${esc(nmNoYr(f.name))}</a>` : ''}</div>` : ''}
${quick(f, '', tEn, '', cityEn, '', cEn, days, true)}
${(() => { const city = near(fairs.filter(g => g !== f && g.ci === f.ci && !g.past && baseN(g.name) !== baseN(f.name)), f), ind = near(fairs.filter(g => g !== f && g.ti === f.ti && g.ci !== f.ci && !g.past), f);
  return (city.length ? `<div class="card"><h2>More in ${esc(cityEn)}</h2>${listE(city, g => en(TYPE[g.ti]))}</div>` : '') + (ind.length ? `<div class="card"><h2>${esc(tEn)} exhibitions elsewhere</h2>${listE(ind)}</div>` : ''); })()}
<div class="card faq"><h2>FAQ</h2>${Q.map(([, qe, , ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qe)}</h3><p>${esc(ae)}${link ? ` <a href="${E(link)}">→</a>` : ''}</p>`).join('')}</div>
<div class="card"><p>Spotted a mistake or organise this fair? <a href="/fairs/${f.slug}/#fix">Suggest a correction</a>.</p><a href="${E(`/city/${f.ci}/`)}">All exhibitions in ${esc(cityEn)}</a> · <a href="${E(`/industry/${indSlug(f.ti)}/`)}">All ${esc(tEn)} exhibitions</a>${ic ? ` · <a href="${E(ic)}">${esc(tEn)} in ${esc(cEn)}</a>` : ''}${cm ? ` · <a href="${E(cm)}">${esc(cEn)} in ${MEN[f.s.getMonth()]} ${f.s.getFullYear()}</a>` : ''}</div>`;
    const ev = { '@context': 'https://schema.org', '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e), inLanguage: 'en',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/' + (x.st === 2 ? 'EventCancelled' : x.st === 1 ? 'EventPostponed' : 'EventScheduled'),
      description: descEn, url: SITE + url, image: [SITE + '/og.jpg'],
      location: { '@type': 'Place', name: venEn || cityEn, address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: cityEn, addressCountry: f.cc.toUpperCase() } } };
    if (x.org) ev.organizer = { '@type': 'Organization', name: x.org, url: httpsOk(x.web) ? x.web : undefined };
    if ([0, 2].includes(x.fee)) ev.isAccessibleForFree = true;
    const fq = { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([, qe, , ae]) => ({ '@type': 'Question', name: qe, acceptedAnswer: { '@type': 'Answer', text: ae } })) };
    out(url, P({ title: `${f.name} — ${cityEn}, ${cEn} | ${fmtEn(f.s)} | Expo Atlas`, desc: descEn.slice(0, 300), url, body,
      jsonld: [ev, ldCr([['Expo Atlas', '/en/'], [cEn, E(`/country/${f.cc}/`)], [cityEn, E(`/city/${f.ci}/`)], [f.name, url]]), fq] }));
    push(url);
  }

  // City + country pages
  for (const w of W) {
    const cEn = ctryEn(w.k);
    for (const ci of w.c) {
      const L = fairs.filter(f => f.ci === ci).sort((a, b) => a.s - b.s), upC = L.filter(f => !f.past), past = L.filter(f => f.past).reverse();
      if (!L.length) continue;
      const cityEn = en(CITY[ci]), url = E(`/city/${ci}/`);
      const vs = [...new Set(L.map(f => f.ven).filter(k => VENP[k]))];
      out(url, P({ title: `Exhibitions in ${cityEn}, ${cEn} ${yr} — trade shows & dates | Expo Atlas`, desc: `All ${upC.length} upcoming trade shows and exhibitions in ${cityEn}, ${cEn}: exact dates, venues, visitor numbers and free visit booking.`, url,
        body: `${crumb([['Home', '/en/'], [cEn, E(`/country/${w.k}/`)]])}<div class="card"><h1>Upcoming exhibitions in ${esc(cityEn)}</h1><p>${upC.length} upcoming</p><a class="cta" href="${app(`c-${w.k}-${ci}`)}">Open in Expo Atlas</a></div>
<div class="card">${upC.length ? listE(upC, f => en(TYPE[f.ti])) : '<p>No upcoming exhibitions listed right now.</p>'}</div>${vs.length ? `<div class="card"><h2>Exhibition venues</h2><ul class="l">${vs.map(k => `<li><a href="${E(`/venue/${k}/`)}"><b>${esc(en(VEN[k]))}</b></a> <small>— ${VENP[k].filter(f => !f.past).length} upcoming</small></li>`).join('')}</ul></div>` : ''}${past.length ? `<div class="card"><h2>Past exhibitions</h2>${listE(past.slice(0, 30), f => en(TYPE[f.ti]))}</div>` : ''}`,
        jsonld: [itemList(`Exhibitions in ${cityEn}`, upC), ldCr([['Expo Atlas', '/en/'], [cEn, E(`/country/${w.k}/`)], [cityEn, url]])] }));
      push(url);
    }
    const cities = w.c.map(ci => ({ ci, n: fairs.filter(f => f.ci === ci && !f.past).length })).filter(c => fairs.some(f => f.ci === c.ci));
    if (!cities.length) continue;
    const url = E(`/country/${w.k}/`), upK = fairs.filter(f => f.cc === w.k && !f.past).sort((a, b) => a.s - b.s);
    const L2 = TYPE.map((T, ti) => [ti, IC[ti + '|' + w.k]]).filter(a => a[1]), ms = MONTHS.filter(m => CM[w.k + '|' + m]);
    out(url, P({ title: `Trade shows in ${cEn} ${yr} — exhibition calendar | Expo Atlas`, desc: `${upK.length} upcoming exhibitions and trade shows in ${cEn}, by city, industry and month: ${cities.map(c => en(CITY[c.ci])).slice(0, 8).join(', ')}.`, url,
      body: `${crumb([['Home', '/en/']])}<div class="card"><h1>Exhibitions in ${esc(cEn)}</h1><p>${upK.length} upcoming in ${cities.length} cit${cities.length === 1 ? 'y' : 'ies'}</p><a class="cta" href="${app(`c-${w.k}`)}">Open in Expo Atlas</a></div>
<div class="card">${calBox(`/country/${w.k}/calendar.ics`, true)}</div>
<div class="card"><h2>Cities</h2><ul class="l">${cities.map(c => `<li><a href="${E(`/city/${c.ci}/`)}"><b>${esc(en(CITY[c.ci]))}</b></a> <small>— ${c.n} upcoming</small></li>`).join('')}</ul></div>
${L2.length ? `<div class="card"><h2>By industry</h2><ul class="chips">${L2.map(([ti, A]) => `<li><a href="${E(icUrl(ti, w.k))}">${esc(en(TYPE[ti]))} (${A.length})</a></li>`).join('')}</ul></div>` : ''}${ms.length ? `<div class="card"><h2>By month</h2><ul class="chips">${ms.map(m => `<li><a href="${E(cmUrl(w.k, m))}">${MEN[+m.slice(5) - 1]} ${m.slice(0, 4)} (${CM[w.k + '|' + m].length})</a></li>`).join('')}</ul></div>` : ''}<div class="card"><h2>Next exhibitions</h2>${listE(upK.slice(0, 40))}</div>`,
      jsonld: ldCr([['Expo Atlas', '/en/'], [cEn, url]]) }));
    push(url);
  }

  // Venue pages
  for (const k of Object.keys(VENP)) {
    const L = VENP[k], upV = L.filter(f => !f.past), pastV = L.filter(f => f.past).reverse();
    const cc = {}; L.forEach(f => cc[f.ci] = (cc[f.ci] || 0) + 1);
    const ci = Object.keys(cc).sort((a, b) => cc[b] - cc[a])[0], w = cityOf(ci), vEn = en(VEN[k]), cityEn = en(CITY[ci]), cEn = ctryEn(w.k);
    const addr = ADDR && ADDR[k], geo = geoOf(k), url = E(`/venue/${k}/`), nxt = upV[0];
    const sumEn = `${vEn} is an exhibition venue in ${cityEn}, ${cEn}. ${upV.length ? `Expo Atlas lists ${upV.length} upcoming exhibition${upV.length > 1 ? 's' : ''} here; the next is ${nxt.name} (${fmtEn(nxt.s)}).` : 'No upcoming exhibitions are listed right now.'}`;
    out(url, P({ title: `Events at ${vEn} ${yr} — exhibition calendar | Expo Atlas`, desc: sumEn.slice(0, 300), url,
      body: `${crumb([['Home', '/en/'], [cEn, E(`/country/${w.k}/`)], [cityEn, E(`/city/${ci}/`)]])}<div class="card"><h1>${esc(vEn)}</h1><p>${esc(sumEn)}</p><dl>${addr && addr[1] ? `<dt>Address</dt><dd>${esc(addr[1])}</dd>` : ''}<dt>City</dt><dd><a href="${E(`/city/${ci}/`)}">${esc(`${cityEn}, ${cEn}`)}</a></dd><dt>Upcoming</dt><dd>${upV.length}</dd></dl>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(geo ? geo.join(',') : `${vEn}, ${cityEn}`)}" rel="noopener">Map &amp; directions ↗</a> · 🏨 <a href="${esc(hotelsUrl(vEn, cityEn, geo))}" rel="noopener nofollow" target="_blank">Hotels nearby ↗</a></p></div>
<div class="card"><h2>Upcoming events at ${esc(vEn)}</h2>${upV.length ? listE(upV, f => en(TYPE[f.ti])) : '<p>No upcoming events listed.</p>'}</div>${pastV.length ? `<div class="card"><h2>Past events</h2>${listE(pastV.slice(0, 30), f => en(TYPE[f.ti]))}</div>` : ''}`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ExhibitionCenter', name: vEn, url: SITE + url, address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: cityEn, addressCountry: w.k.toUpperCase() }, geo: geo ? { '@type': 'GeoCoordinates', latitude: geo[0], longitude: geo[1] } : undefined },
        ldCr([['Expo Atlas', '/en/'], [cEn, E(`/country/${w.k}/`)], [cityEn, E(`/city/${ci}/`)], [vEn, url]])] }));
    push(url);
  }

  if (XL.length) {
    out(E('/exhibitor-lists/'), P({ title: `Free exhibitor lists for upcoming trade shows ${yr} | Expo Atlas`, desc: `Direct links to the official exhibitor lists of ${XL.length} upcoming trade shows, by industry — free, no sign-up.`, url: E('/exhibitor-lists/'),
      body: `${crumb([['Home', '/en/'], ['Guide', E('/guide/')]])}<div class="card"><h1>Free exhibitor lists</h1><p>Want to know who is exhibiting before you travel? Direct links to the official exhibitor lists of ${XL.length} upcoming exhibitions — no sign-up, no subscription. The list grows as we add new links.</p>
<ul class="chips">${xlByInd.map(([ti, A]) => `<li><a href="#i${ti}">${esc(en(TYPE[ti]))} (${A.length})</a></li>`).join('')}</ul></div>
${xlByInd.map(([ti, A]) => `<div class="card" id="i${ti}"><h2>${esc(en(TYPE[ti]))}</h2><ul class="l">${A.map(f => xlItem(f, 'en')).join('')}</ul><p><a href="${E(`/industry/${indSlug(ti)}/`)}">All ${esc(en(TYPE[ti]))} exhibitions →</a></p></div>`).join('')}
<div class="card"><p><small>Lists are hosted on the organisers' official websites and may change until the show opens.</small></p></div>`,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free exhibitor lists', itemListElement: XL.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/en/fairs/${f.slug}/`, name: f.name })) }, ldCr([['Expo Atlas', '/en/'], ['Exhibitor lists', E('/exhibitor-lists/')]])] }));
    push(E('/exhibitor-lists/'));
  }
  // Organiser pages
  for (const k of orgKeys) {
    const o = orgStats(k), { upO, pastO, nEn, ccs, tis, vens } = o, url = E(`/organizer/${k}/`), Q = orgFaq(o);
    const sumEn = `${nEn} is an exhibition organiser. Expo Atlas lists ${upO.length} upcoming exhibition${upO.length === 1 ? '' : 's'} by ${nEn} in ${ccs.length} countr${ccs.length === 1 ? 'y' : 'ies'}${o.nxt ? `; the next is ${o.nxt.name} (${fmtEn(o.nxt.s)})` : ''}.`;
    out(url, P({ title: `${nEn} exhibitions & trade shows ${yr} — dates & venues | Expo Atlas`, desc: sumEn.slice(0, 300), url,
      body: `${crumb([['Home', '/en/'], ['Organisers', E('/organizer/')]])}<div class="card"><h1>${esc(nEn)} — exhibitions</h1><p>${esc(sumEn)}</p>
<dl><dt>Upcoming</dt><dd>${upO.length}</dd><dt>Countries</dt><dd>${ccs.map(([c, n]) => `<a href="${E(`/country/${c}/`)}">${esc(ctryEn(c))}</a> (${n})`).join(', ')}</dd><dt>Industries</dt><dd>${tis.map(([t, n]) => `<a href="${E(`/industry/${indSlug(+t)}/`)}">${esc(en(TYPE[+t]))}</a> (${n})`).join(', ')}</dd>${vens.length ? `<dt>Venues</dt><dd>${vens.slice(0, 10).map(([v, n]) => `<a href="${E(`/venue/${v}/`)}">${esc(en(VEN[v]))}</a> (${n})`).join(', ')}</dd>` : ''}</dl></div>
${famHtml(o.nm, 'en', E)}<div class="card"><h2>Upcoming exhibitions</h2>${listE(upO)}</div>${pastO.length ? `<div class="card"><h2>Past exhibitions</h2>${listE(pastO.slice(0, 30))}</div>` : ''}
<div class="card faq"><h2>FAQ</h2>${Q.map(([, qe, , ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qe)}</h3><p>${esc(ae)}${link ? ` <a href="${E(link)}">→</a>` : ''}</p>`).join('')}</div>
<div class="card"><p>Are you ${esc(nEn)}? Suggest corrections on any exhibition page, or <a href="${app('add')}">add your exhibition</a> for free.</p><a href="${E('/organizer/')}">All exhibition organisers</a></div>`,
      jsonld: [orgLD(o, url, 'en'), ldCr([['Expo Atlas', '/en/'], ['Organisers', E('/organizer/')], [nEn, url]]), { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([, qe, , ae]) => ({ '@type': 'Question', name: qe, acceptedAnswer: { '@type': 'Answer', text: ae } })) }] }));
    push(url);
  }
  out(E('/organizer/'), P({ title: `Exhibition organisers worldwide ${yr} — trade show calendars | Expo Atlas`, desc: `${orgKeys.length} exhibition organisers and their upcoming trade shows, countries and industries.`, url: E('/organizer/'),
    body: `${crumb([['Home', '/en/'], ['Guide', E('/guide/')]])}<div class="card"><h1>Exhibition organisers</h1><p>${orgKeys.length} organisers with 3+ listed exhibitions, ranked by upcoming shows.</p></div>
<div class="card"><ul class="l">${orgKeys.map(k => { const L = ORGP[k], u = L.filter(f => !f.past).length, cs = [...new Set(L.map(f => f.cc))]; return `<li><a href="${E(`/organizer/${k}/`)}"><b>${esc(en(orgName(k)))}</b></a><br><small>${u} upcoming · ${cs.slice(0, 5).map(c => esc(ctryEn(c))).join(', ')}${cs.length > 5 ? '…' : ''}</small></li>`; }).join('')}</ul></div>`,
    jsonld: ldCr([['Expo Atlas', '/en/'], ['Organisers', E('/organizer/')]]) }));
  push(E('/organizer/'));
  // Evergreen show pages
  for (const k of showKeys) {
    const d = showData(k), { L, f0, nxt, nm, org, cy, vens } = d, url = E(d.url), Q = showFaq(d), cE = en(CITY[f0.ci]), tE = en(TYPE[f0.ti]);
    const sumEn = `${nm} is ${/^[aeiou]/i.test(tE) ? 'an' : 'a'} ${tE} exhibition in ${cE}, ${ctryEn(f0.cc)}${cy && cy !== 'o' ? ` (${cycEn[cy].toLowerCase()})` : ''}. ${nxt ? `Next edition: ${fmtEn(nxt.s)} – ${fmtEn(nxt.e)}.` : 'The next edition has not been officially announced yet.'} Expo Atlas lists ${L.length} editions.`;
    const row = (a, v) => v ? `<dt>${a}</dt><dd>${v}</dd>` : '';
    out(url, P({ title: `${nm} — dates & all editions | Expo Atlas`, desc: sumEn.slice(0, 300), url,
      body: `${crumb([['Home', '/en/'], [ctryEn(f0.cc), E(`/country/${f0.cc}/`)], [cE, E(`/city/${f0.ci}/`)]])}<div class="card"><h1>${esc(nm)} — all editions</h1><p>${esc(sumEn)}</p>
${nxt ? `<a class="cta" href="${E(`/fairs/${nxt.slug}/`)}">Next edition: ${esc(nxt.name)}</a>` : ''}
<dl>${row('Industry', `<a href="${E(`/industry/${indSlug(f0.ti)}/`)}">${esc(tE)}</a>`)}${row('City', `<a href="${E(`/city/${f0.ci}/`)}">${esc(cE)}</a>, ${esc(ctryEn(f0.cc))}`)}${row('Venue', vens.map(v => venLink(v) ? `<a href="${E(venLink(v))}">${esc(en(VEN[v]))}</a>` : esc(en(VEN[v]))).join(', '))}${row('Frequency', cy ? cycEn[cy] : '')}${row('Organiser', org ? (orgLink(org) ? `<a href="${E(orgLink(org))}">${esc(en(org))}</a>` : esc(en(org))) : '')}</dl></div>
${expCard(f0, 'en', E)}
<div class="card"><h2>All editions</h2>${listE([...L].reverse())}</div>
<div class="card faq"><h2>FAQ</h2>${Q.map(([, qe, , ae, link]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(qe)}</h3><p>${esc(ae)}${link ? ` <a href="${E(link)}">→</a>` : ''}</p>`).join('')}</div>
<div class="card"><a href="${E(`/city/${f0.ci}/`)}">All exhibitions in ${esc(cE)}</a> · <a href="${E(`/industry/${indSlug(f0.ti)}/`)}">All ${esc(tE)} exhibitions</a></div>`,
      jsonld: [showLD(d, 'en'), ldCr([['Expo Atlas', '/en/'], [ctryEn(f0.cc), E(`/country/${f0.cc}/`)], [cE, E(`/city/${f0.ci}/`)], [nm, url]]), { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([, qe, , ae]) => ({ '@type': 'Question', name: qe, acceptedAnswer: { '@type': 'Answer', text: ae } })) }] }));
    push(url);
  }

  // Industry + industry×country pages
  const indE = [];
  TYPE.forEach((T, ti) => {
    const L = up.filter(f => f.ti === ti); if (!L.length) return;
    const tEn = en(T), url = E(`/industry/${indSlug(ti)}/`), countries = [...new Set(L.map(f => f.cc))];
    const big = [...L].filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis).slice(0, 5);
    const cs = countries.filter(cc => IC[ti + '|' + cc]).sort((a, b) => IC[ti + '|' + b].length - IC[ti + '|' + a].length);
    out(url, P({ title: `${tEn} trade shows ${yr} worldwide — dates & venues | Expo Atlas`, desc: `${L.length} upcoming ${tEn} exhibitions in ${countries.length} countries, with exact dates, venues and visitor numbers.`, url,
      body: `${crumb([['Home', '/en/'], ['Guide', '/en/guide/']])}<div class="card"><h1>Upcoming ${esc(tEn)} exhibitions worldwide</h1><p>${L.length} upcoming in ${countries.length} countries.${big.length ? ` Largest by visitors: ${big.slice(0, 3).map(f => esc(f.name)).join(', ')}.` : ''}</p><a class="cta" href="${app('explore')}">Search &amp; filter</a></div>
${cs.length ? `<div class="card"><h2>By country</h2><ul class="chips">${cs.map(cc => `<li><a href="${E(icUrl(ti, cc))}">${esc(ctryEn(cc))} (${IC[ti + '|' + cc].length})</a></li>`).join('')}</ul></div>` : ''}${big.length ? `<div class="card"><h2>Largest by visitors</h2>${listE(big)}</div>` : ''}<div class="card">${byMonthE(L)}</div>`,
      jsonld: itemList(`${tEn} exhibitions`, L) }));
    push(url); indE.push(`<li><a href="${url}"><b>${esc(tEn)}</b></a> <small>— ${L.length}</small></li>`);
    for (const cc of cs) {
      const A = IC[ti + '|' + cc], u2 = E(icUrl(ti, cc)), cEn = ctryEn(cc), bigC = A.filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis)[0];
      const others = cs.filter(c => c !== cc).slice(0, 12);
      const sumEn = `${A.length} upcoming ${tEn} exhibitions in ${cEn}. The next one is ${A[0].name} (${fmtEn(A[0].s)})${bigC ? `; the largest by visitors is ${bigC.name} (${num(bigC.x.vis)} visitors)` : ''}.`;
      out(u2, P({ title: `${tEn} exhibitions in ${cEn} ${yr} | Expo Atlas`, desc: sumEn.slice(0, 300), url: u2,
        body: `${crumb([['Home', '/en/'], [tEn, url], [cEn, E(`/country/${cc}/`)]])}<div class="card"><h1>${esc(tEn)} exhibitions in ${esc(cEn)} ${yr}</h1><p>${esc(sumEn)}</p><a class="cta" href="${app('explore')}">Search &amp; filter</a></div>
<div class="card">${calBox(`${icUrl(ti, cc)}calendar.ics`, true)}</div><div class="card">${byMonthE(A)}</div>
${others.length ? `<div class="card"><h2>${esc(tEn)} in other countries</h2><ul class="chips">${others.map(c => `<li><a href="${E(icUrl(ti, c))}">${esc(ctryEn(c))} (${IC[ti + '|' + c].length})</a></li>`).join('')}</ul></div>` : ''}
<div class="card"><a href="${url}">All ${esc(tEn)} exhibitions</a> · <a href="${E(`/country/${cc}/`)}">All exhibitions in ${esc(cEn)}</a></div>`,
        jsonld: [itemList(`${tEn} exhibitions in ${cEn}`, A), ldCr([['Expo Atlas', '/en/'], [tEn, url], [cEn, E(`/country/${cc}/`)]])] }));
      push(u2);
    }
  });

  // Month + country×month pages
  const monE = [];
  MONTHS.forEach(m => {
    const y = +m.slice(0, 4), mi = +m.slice(5) - 1, url = E(`/month/${m}/`), mEn = `${MEN[mi]} ${y}`;
    const L = up.filter(f => mKey(f.s) === m), cs = [...new Set(L.map(f => f.cc))];
    const cms = cs.filter(cc => CM[cc + '|' + m]).sort((a, b) => CM[b + '|' + m].length - CM[a + '|' + m].length);
    out(url, P({ title: `Exhibitions in ${mEn} worldwide — trade show calendar | Expo Atlas`, desc: `${L.length} trade shows and exhibitions in ${mEn} across ${cs.length} countries, with exact dates, cities and industries.`, url,
      body: `${crumb([['Home', '/en/'], ['Guide', '/en/guide/']])}<div class="card"><h1>Exhibitions in ${mEn}</h1><p>${L.length} exhibitions in ${cs.length} countries.</p></div>
${cms.length ? `<div class="card"><h2>By country</h2><ul class="chips">${cms.map(cc => `<li><a href="${E(cmUrl(cc, m))}">${esc(ctryEn(cc))} (${CM[cc + '|' + m].length})</a></li>`).join('')}</ul></div>` : ''}
${TYPE.map((T, ti) => { const A = L.filter(f => f.ti === ti); return A.length ? `<div class="card"><h2>${esc(en(T))}</h2>${listE(A)}</div>` : ''; }).join('')}` }));
    push(url); monE.push(`<li><a href="${url}"><b>${mEn}</b></a> <small>— ${L.length}</small></li>`);
    for (const cc of cms) {
      const A = CM[cc + '|' + m], u2 = E(cmUrl(cc, m)), cEn = ctryEn(cc), cis = [...new Set(A.map(f => en(CITY[f.ci])))];
      const bigC = A.filter(f => f.x.vis).sort((a, b) => b.x.vis - a.x.vis)[0], free = A.filter(f => [0, 2].includes(f.x.fee)).length;
      const sumEn = `${A.length} exhibitions start in ${cEn} in ${mEn}, in ${cis.slice(0, 6).join(', ')}. The first is ${A[0].name} (${fmtEn(A[0].s)})${bigC ? `; the largest by visitors is ${bigC.name} (${num(bigC.x.vis)} visitors)` : ''}.`;
      const cmMs = MONTHS.filter(k => CM[cc + '|' + k]), pi = cmMs.indexOf(m), prevM = cmMs[pi - 1], nextM = cmMs[pi + 1];
      const qa = [[`How many exhibitions are in ${cEn} in ${mEn}?`, `Expo Atlas lists ${A.length} exhibitions starting in ${cEn} in ${mEn}, in ${cis.join(', ')}.`],
        [`Which is the first exhibition in ${cEn} in ${mEn}?`, `${A[0].name} in ${en(CITY[A[0].ci])}, ${fmtEn(A[0].s)} – ${fmtEn(A[0].e)}.`],
        ...(bigC ? [[`Which is the largest exhibition in ${cEn} in ${mEn}?`, `By published visitor numbers: ${bigC.name} (${num(bigC.x.vis)} visitors) in ${en(CITY[bigC.ci])}.`]] : []),
        ...(free ? [[`Are there free-entry exhibitions?`, `Yes — ${free} of them are free or free with pre-registration according to the organisers. Open each exhibition page for details.`]] : [])];
      out(u2, P({ title: `Exhibitions in ${cEn} in ${mEn} — dates & venues | Expo Atlas`, desc: sumEn.slice(0, 300), url: u2,
        body: `${crumb([['Home', '/en/'], [mEn, url], [cEn, E(`/country/${cc}/`)]])}<div class="card"><h1>Exhibitions in ${esc(cEn)} in ${mEn}</h1><p>${esc(sumEn)}</p><p><small>Exact dates from published sources; ended exhibitions are never listed.</small></p><a class="cta" href="${app(`c-${cc}`)}">Search &amp; filter</a></div>
<div class="card"><h2>Exhibitions by date</h2>${listE(A)}</div>
<div class="card"><h2>FAQ</h2>${qa.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
<div class="card"><p>${prevM ? `← <a href="${E(cmUrl(cc, prevM))}">${esc(cEn)}: ${MEN[+prevM.slice(5) - 1]} ${prevM.slice(0, 4)}</a>` : ''}${prevM && nextM ? ' · ' : ''}${nextM ? `<a href="${E(cmUrl(cc, nextM))}">${esc(cEn)}: ${MEN[+nextM.slice(5) - 1]} ${nextM.slice(0, 4)}</a> →` : ''}</p>
${cms.length > 1 ? `<h2>Other countries in ${mEn}</h2><ul class="chips">${cms.filter(c => c !== cc).slice(0, 12).map(c => `<li><a href="${E(cmUrl(c, m))}">${esc(ctryEn(c))} (${CM[c + '|' + m].length})</a></li>`).join('')}</ul>` : ''}
<p><a href="${E(`/country/${cc}/`)}">All exhibitions in ${esc(cEn)}</a> · <a href="${url}">All of ${mEn}</a></p></div>`,
        jsonld: [itemList(`Exhibitions in ${cEn} in ${mEn}`, A), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, ldCr([['Expo Atlas', '/en/'], [mEn, url], [cEn, u2]])] }));
      push(u2);
    }
  });

  // This week
  { const url = E('/this-week/');
    const byC = L => { const g = {}; L.forEach(f => (g[f.cc] = g[f.cc] || []).push(f)); return Object.entries(g).sort((a, b) => b[1].length - a[1].length).map(([cc, A]) => `<h3>${esc(ctryEn(cc))} <small>(${A.length})</small></h3>${listE(A)}`).join(''); };
    out(url, P({ title: `Exhibitions this week & happening now worldwide | Expo Atlas`, desc: `${onNow.length} exhibitions on now and ${soon.length} starting within 7 days worldwide, with dates and cities. Updated daily.`, url,
      body: `${crumb([['Home', '/en/'], ['Guide', '/en/guide/']])}<div class="card"><h1>Exhibitions this week &amp; happening now</h1><p>Updated daily — last update ${esc(fmtEn(now))}</p><p>🟢 ${onNow.length} on now &nbsp; 📅 ${soon.length} starting within 7 days</p></div>
<div class="card"><h2>🟢 On now</h2>${onNow.length ? byC(onNow) : '<p>None today.</p>'}</div><div class="card"><h2>📅 Starting within 7 days</h2>${soon.length ? byC(soon) : '<p>None this week.</p>'}</div>`,
      jsonld: [itemList('Exhibitions this week', [...onNow, ...soon]), ldCr([['Expo Atlas', '/en/'], ['This week', url]])] }));
    push(url); }

  // Guide hub + English home
  const ctryList = W.filter(w => fairs.some(f => f.cc === w.k)).map(w => [w.k, ctryEn(w.k)]).sort((a, b) => a[1].localeCompare(b[1], 'en'));
  out('/en/guide/', P({ title: `Exhibition guide ${yr}: by industry, month and country | Expo Atlas`, desc: `A guide to ${up.length} upcoming exhibitions and trade shows worldwide, by industry, month and country.`, url: '/en/guide/',
    body: `${crumb([['Home', '/en/']])}<div class="card"><h1>Exhibition guide</h1><p>${up.length} upcoming exhibitions worldwide, by industry, month and country. Our long-form guides are published in Arabic on <a href="/guide/">the Arabic guide page</a>.</p></div>
<div class="card"><h2>📋 Exhibitor lists</h2><p><a href="${E('/exhibitor-lists/')}">Free official exhibitor lists for ${XL.length} upcoming shows</a></p></div><div class="card"><h2>Organisers</h2><p><a href="${E('/organizer/')}">${orgKeys.length} exhibition organisers and their upcoming shows</a></p></div><div class="card"><h2>By industry</h2><ul class="l">${indE.join('')}</ul></div><div class="card"><h2>By month</h2><ul class="l">${monE.join('')}</ul></div>
<div class="card"><h2>By country</h2><ul class="l">${ctryList.map(([k, n]) => `<li><a href="${E(`/country/${k}/`)}">${esc(n)}</a></li>`).join('')}</ul></div>` }));
  push('/en/guide/');
  out('/en/', P({ title: `Expo Atlas — every trade show and exhibition in the world, with exact dates`, desc: `${up.length} upcoming exhibitions and trade shows in ${cRank0.length} countries: exact dates, venues, visitor numbers, free visit booking and calendars you can subscribe to — no sign-up.`, url: '/en/',
    body: `<div class="card"><h1>Every exhibition in the world, in one place</h1><p>${up.length} upcoming exhibitions and trade shows in ${cRank0.length} countries — exact dates (never "TBD"), venues, visitor numbers, verified sources, and free visit booking. No sign-up, no ads.</p><a class="cta" href="/?lang=en#explore">Explore all exhibitions</a> <a href="${E('/this-week/')}">🟢 This week (${onNow.length + soon.length})</a></div>
<div class="card"><h2>Next exhibitions</h2>${listE(up.slice(0, 12))}</div>
<div class="card"><h2>By country</h2><ul class="chips">${cRank0.map(c => `<li><a href="${E(`/country/${c.k}/`)}">${esc(ctryEn(c.k))} (${c.n})</a></li>`).join('')}</ul></div>
<div class="card"><h2>By industry</h2><ul class="chips">${indE.map(l => l.replace(/<\/?b>/g, '').replace(/ <small>— (\d+)<\/small>/, ' ($1)')).join('')}</ul></div>
<div class="card"><h2>By month</h2><ul class="chips">${monE.map(l => l.replace(/<\/?b>/g, '').replace(/ <small>— (\d+)<\/small>/, ' ($1)')).join('')}</ul></div>`,
    jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Expo Atlas', alternateName: 'أطلس المعارض', url: SITE + '/en/', inLanguage: 'en' } }));
  push('/en/');
  console.log(`english edition: ${enUrls.length} pages`);
}


// ---------- Simplified-Chinese edition (/zh/): fair, city, country, industry and home pages, for Baidu and Chinese visitors ----------
{
  const Z = u => '/zh' + u, PZ = o => page({ ...o, lang: 'zh' }), appZ = h => `/?lang=zh#${h}`;
  const zh = v => { const p = String(v || '').split('|'); return p[5] || p[1] || p[0]; };
  const DNzh = new Intl.DisplayNames(['zh-CN'], { type: 'region' }), cZh = k => { try { return DNzh.of(k.toUpperCase()); } catch { return k; } };
  const fZ = d => d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
  const stZ = f => { const [sc] = status(f); const t = f.past ? '已结束' : f.x.st === 2 ? '已取消' : f.x.st === 1 ? '已延期' : f.x.book === 0 ? '暂不开放登记' : f.x.fee === 0 ? '免费入场' : '可预约参观'; return `<span class="tag ${sc}">${t}</span>`; };
  const audZ = ['仅限专业观众', '向公众开放', '专业观众与公众'], feeZ = ['免费', '收费', '免费（需预先登记）'], cycZ = { y: '每年一届', '2y': '两年一届', '3y': '三年一届', '4y': '四年一届', h: '每年两届', o: '单届' };
  const ZC = {mow:'莫斯科',sao:'圣保罗',tyo:'东京',kul:'吉隆坡',waw:'华沙',bkk:'曼谷',tpe:'台北',nbo:'内罗毕',hkg:'香港',lon:'伦敦',los:'拉各斯',mnl:'马尼拉',sin:'新加坡',sel:'首尔',tas:'塔什干',dac:'达卡',jnb:'约翰内斯堡',syd:'悉尼',bog:'波哥大',hel:'赫尔辛基',prg:'布拉格',del:'新德里',sgn:'胡志明市',brq:'布尔诺',doh:'多哈',rix:'里加',beg:'贝尔格莱德',buh:'布加勒斯特',evn:'埃里温',nqz:'阿斯塔纳',bak:'巴库',mel:'墨尔本',akl:'奥克兰',ala:'阿拉木图',gdl:'瓜达拉哈拉',cpt:'开普敦',lis:'里斯本',sto:'斯德哥尔摩',kielce:'凯尔采',ath:'雅典',goy:'高阳',chb:'千叶',szx:'深圳',bjs:'北京',mfm:'澳门',pus:'釜山',osa:'大阪',yok:'横滨',ngo:'名古屋',rmq:'台中',tae:'大邱',xmn:'厦门',ctu:'成都'};
  const cityZ = ci => { const p = String(CITY[ci] || '').split('|'); return p[5] || ZC[ci] || p[1] || p[0] || ci; }, whereZ = f => `${cZh(f.cc)} · ${cityZ(f.ci)}`;
  const listZ = (L, sub = whereZ) => `<ul class="l">${L.map(f => { const k = [f.x.vis ? `${num(f.x.vis)} 名观众` : '', f.x.exh ? `${num(f.x.exh)} 家展商` : ''].filter(Boolean).join(' · '); return `<li><a href="${Z(`/fairs/${f.slug}/`)}"><b>${esc(f.name)}</b></a><br><small>${esc(fZ(f.s))} – ${esc(fZ(f.e))} · ${esc(sub(f))}${k ? ' · ' + k : ''}</small> ${stZ(f)}</li>`; }).join('')}</ul>`;
  const crumbZ = L => `<p class="mut">${L.map(([n, u]) => `<a href="${u}">${esc(n)}</a>`).join(' › ')}</p>`;
  const itemZ = (name, L) => ({ '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: L.slice(0, 100).map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${Z(`/fairs/${f.slug}/`)}`, name: f.name })) });
  const yrZ = `${now.getFullYear()}–${now.getFullYear() + 1}`, zUrls = [];
  const pushZ = u => { urls.push(u); zUrls.push(u); };
  const arSet = new Set(urls.filter(hasZh));
  for (const f of fairs) {
    if (!arSet.has(`/fairs/${f.slug}/`)) continue;
    const x = f.x, cityN = cityZ(f.ci), cN = cZh(f.cc), venEn = f.ven ? en(VEN[f.ven]) : '', tZ = zh(TYPE[f.ti]);
    const addr = ADDR && ADDR[f.ven], url = Z(`/fairs/${f.slug}/`), days = Math.round((f.e - f.s) / 864e5) + 1;
    const descZ = `${f.name}${f.past ? '曾于' : '将于'}${fZ(f.s)}至${fZ(f.e)}在${cN}${cityN}${venEn ? '（' + venEn + '）' : ''}举办，是一场${tZ}领域的展会，为期${days}天。`;
    const descEn = x.desc ? en(x.desc) : '';
    const row = (a, v) => v == null || v === '' ? '' : `<dt>${a}</dt><dd>${v}</dd>`;
    const host = u => esc(new URL(u).hostname.replace('www.', ''));
    const eds = fairs.filter(g => g.ci === f.ci && g !== f && baseN(g.name) === baseN(f.name) && arSet.has(`/fairs/${g.slug}/`)).sort((a, b) => a.s - b.s);
    const Q = [[`${f.name}什么时候举办？`, `${f.name}${f.past ? '曾于' : '将于'}${fZ(f.s)}至${fZ(f.e)}举办，共${days}天${x.st === 2 ? '（已宣布取消）' : x.st === 1 ? '（已宣布延期）' : ''}。`],
      [`${f.name}在哪里举办？`, `${venEn ? `在${venEn}，` : ''}${cN}${cityN}${addr && addr[1] ? `，地址：${addr[1]}` : ''}。`]];
    if ([0, 1, 2].includes(x.aud) || [0, 1, 2].includes(x.fee)) Q.push([`谁可以参加${f.name}？需要门票吗？`, [[0, 1, 2].includes(x.aud) ? `观众类型：${audZ[x.aud]}` : '', [0, 1, 2].includes(x.fee) ? `入场：${feeZ[x.fee]}` : ''].filter(Boolean).join('；') + '。']);
    if (x.exh != null || x.vis != null || x.cty != null) Q.push([`${f.name}规模有多大？`, '根据最新公布的数据：' + [x.exh != null ? `${num(x.exh)} 家展商` : '', x.vis != null ? `${num(x.vis)} 名观众` : '', x.cty != null ? `来自 ${num(x.cty)} 个国家和地区` : ''].filter(Boolean).join('，') + (x.area != null ? `，展览面积 ${num(x.area)} 平方米` : '') + '。']);
    if (x.org) Q.push([`${f.name}的主办方是谁？`, `主办方：${en(x.org)}。`]);
    if (!f.past && x.st !== 2 && x.book !== 0) Q.push([`如何参观${f.name}？`, x.fee === 0 ? '根据主办方信息，免费入场且无需登记，开放时间内直接前往即可。出发前请查看主办方官网。' : x.fee === 1 ? '需购买门票。您可以在 Expo Atlas 提交参观申请，并通过官网链接购票。' : '您可以在 Expo Atlas 免费提交参观申请，并通过官网完成观众登记以领取入场证件。']);
    const city = near(fairs.filter(g => g !== f && g.ci === f.ci && !g.past && baseN(g.name) !== baseN(f.name) && arSet.has(`/fairs/${g.slug}/`)), f);
    const body = `${crumbZ([['首页', '/zh/'], [cN, Z(`/country/${f.cc}/`)], [cityN, Z(`/city/${f.ci}/`)]])}
<div class="card">${stZ(f)}<h1>${esc(f.name)}</h1><p>${esc(descZ)}</p>${descEn ? `<p lang="en" class="en">${esc(descEn)}</p>` : ''}
${f.past || x.st === 2 || x.book === 0 ? '' : x.fee === 0 ? '<p class="ok">✅ 免费入场，无需登记——开放时间内直接前往即可。出发前请查看主办方官网。</p>' : `<a class="cta" href="${appZ('f-' + f.slug)}">免费预约参观</a>`}</div>
<div class="card"><dl>
${row('行业', esc(tZ))}${row('日期', esc(`${fZ(f.s)} – ${fZ(f.e)}`))}${row('展期', `${days} 天`)}${row('城市', esc(`${cityN}，${cN}`))}${row('场馆', venEn ? esc(venEn) : null)}${row('地址', addr && addr[1] ? esc(addr[1]) : null)}
${row('开放时间', x.hrs ? esc(x.hrs) : f.h != null ? `${f.h}:00` : null)}${row('主办方', x.org ? esc(en(x.org)) : null)}${row('届次', x.ed != null ? `第 ${num(x.ed)} 届` : null)}${row('周期', x.cyc && cycZ[x.cyc] ? cycZ[x.cyc] : null)}
${row('观众类型', [0, 1, 2].includes(x.aud) ? audZ[x.aud] : null)}${row('入场', [0, 1, 2].includes(x.fee) ? feeZ[x.fee] : null)}${row('展品', x.prod ? esc(en(x.prod)) : null)}${row('展商数量', x.exh != null ? num(x.exh) : null)}${row('观众人数', x.vis != null ? num(x.vis) : null)}${row('参展国家和地区', x.cty != null ? num(x.cty) : null)}${row('展览面积', x.area != null ? num(x.area) + ' m²' : null)}
${row('官方网站', httpsOk(x.web) ? `<a href="${esc(x.web)}" rel="noopener">${host(x.web)}</a>` : null)}${row('观众登记', httpsOk(x.reg) ? `<a href="${esc(x.reg)}" rel="noopener">${host(x.reg)}</a>` : null)}${row('信息来源', httpsOk(f.src) ? `<a href="${esc(f.src)}" rel="noopener nofollow">${host(f.src)}</a>` : null)}
</dl><p><small>日期来自公开发布的信息，可能会有变动，出行前请查看主办方官网。</small></p>
${f.past || x.st === 2 ? '' : `<p>📅 添加到日历：<a href="/fairs/${f.slug}/event.ics" download>Apple / Outlook (.ics)</a></p>`}</div>
${eds.length ? `<div class="card"><h2>往届与下届</h2><ul class="l">${eds.map(g => `<li><a href="${Z(`/fairs/${g.slug}/`)}">${esc(g.name)}</a> <small>— ${esc(fZ(g.s))}</small></li>`).join('')}</ul></div>` : ''}
${city.length ? `<div class="card"><h2>${esc(cityN)}的其他展会</h2>${listZ(city, g => zh(TYPE[g.ti]))}</div>` : ''}
<div class="card faq"><h2>常见问题</h2>${Q.map(([q, a]) => `<h3 style="font-size:16px;line-height:1.5;margin:16px 0 4px">${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
<div class="card"><a href="${Z(`/city/${f.ci}/`)}">${esc(cityN)}全部展会</a> · <a href="${Z(`/industry/${indSlug(f.ti)}/`)}">全部${esc(tZ)}展会</a> · <a href="${Z(`/country/${f.cc}/`)}">${esc(cN)}展会</a></div>`;
    const ev = { '@context': 'https://schema.org', '@type': 'ExhibitionEvent', name: f.name, startDate: iso(f.s), endDate: iso(f.e), inLanguage: 'zh-CN',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/' + (x.st === 2 ? 'EventCancelled' : x.st === 1 ? 'EventPostponed' : 'EventScheduled'),
      description: descZ, url: SITE + url, image: [SITE + '/og.jpg'],
      location: { '@type': 'Place', name: venEn || en(CITY[f.ci]), address: { '@type': 'PostalAddress', streetAddress: addr && addr[1] || undefined, addressLocality: en(CITY[f.ci]), addressCountry: f.cc.toUpperCase() } } };
    if (x.org) ev.organizer = { '@type': 'Organization', name: en(x.org), url: httpsOk(x.web) ? x.web : undefined };
    if ([0, 2].includes(x.fee)) ev.isAccessibleForFree = true;
    out(url, PZ({ title: `${f.name} — ${cityN}，${cN} | ${fZ(f.s)} | Expo Atlas 展会地图`, desc: descZ.slice(0, 200), url, body,
      jsonld: [ev, crumbsLD([['Expo Atlas', '/zh/'], [cN, Z(`/country/${f.cc}/`)], [cityN, Z(`/city/${f.ci}/`)], [f.name, url]]),
        { '@context': 'https://schema.org', '@type': 'FAQPage', url: SITE + url, mainEntity: Q.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] }));
    pushZ(url);
  }
  for (const w of W) {
    const cN = cZh(w.k);
    for (const ci of w.c) {
      if (!arSet.has(`/city/${ci}/`)) continue;
      const L = fairs.filter(f => f.ci === ci).sort((a, b) => a.s - b.s), upC = L.filter(f => !f.past), past = L.filter(f => f.past).reverse(), cityN = cityZ(ci), url = Z(`/city/${ci}/`);
      out(url, PZ({ title: `${cityN}展会 ${yrZ} — ${cN}${cityN}展会时间表 | Expo Atlas 展会地图`, desc: `${cN}${cityN}即将举办的 ${upC.length} 场展会：准确日期、场馆、观众人数，可免费预约参观。`, url,
        body: `${crumbZ([['首页', '/zh/'], [cN, Z(`/country/${w.k}/`)]])}<div class="card"><h1>${esc(cityN)}即将举办的展会</h1><p>共 ${upC.length} 场即将举办</p><a class="cta" href="${appZ(`c-${w.k}-${ci}`)}">在 Expo Atlas 中打开</a></div>
<div class="card">${upC.length ? listZ(upC, f => zh(TYPE[f.ti])) : '<p>目前暂无即将举办的展会。</p>'}</div>${past.length ? `<div class="card"><h2>往期展会</h2>${listZ(past.slice(0, 30), f => zh(TYPE[f.ti]))}</div>` : ''}`,
        jsonld: [itemZ(`${cityN}展会`, upC), crumbsLD([['Expo Atlas', '/zh/'], [cN, Z(`/country/${w.k}/`)], [cityN, url]])] }));
      pushZ(url);
    }
    if (!arSet.has(`/country/${w.k}/`)) continue;
    const url = Z(`/country/${w.k}/`), upK = fairs.filter(f => f.cc === w.k && !f.past).sort((a, b) => a.s - b.s);
    const cities = w.c.filter(ci => arSet.has(`/city/${ci}/`)).map(ci => ({ ci, n: fairs.filter(f => f.ci === ci && !f.past).length }));
    out(url, PZ({ title: `${cN}展会 ${yrZ} — ${cN}展会时间表 | Expo Atlas 展会地图`, desc: `${cN}即将举办的 ${upK.length} 场展会，按城市和行业分类：${cities.map(c => cityZ(c.ci)).slice(0, 8).join('、')}。`, url,
      body: `${crumbZ([['首页', '/zh/']])}<div class="card"><h1>${esc(cN)}展会</h1><p>${cities.length} 个城市共 ${upK.length} 场即将举办</p><a class="cta" href="${appZ(`c-${w.k}`)}">在 Expo Atlas 中打开</a></div>
<div class="card"><h2>城市</h2><ul class="l">${cities.map(c => `<li><a href="${Z(`/city/${c.ci}/`)}"><b>${esc(cityZ(c.ci))}</b></a> <small>— ${c.n} 场即将举办</small></li>`).join('')}</ul></div>
<div class="card">${calBox(`/country/${w.k}/calendar.ics`, true).replace('Subscribe to this calendar', '订阅日历').replace(/new exhibitions appear in your calendar automatically, no sign-up/, '新展会会自动出现在您的日历中，无需注册')}</div>
<div class="card"><h2>即将举办的展会</h2>${listZ(upK.slice(0, 60))}</div>`,
      jsonld: [itemZ(`${cN}展会`, upK), crumbsLD([['Expo Atlas', '/zh/'], [cN, url]])] }));
    pushZ(url);
  }
  const indZ = [];
  TYPE.forEach((T, ti) => {
    const a = `/industry/${indSlug(ti)}/`; if (!arSet.has(a)) return;
    const L = up.filter(f => f.ti === ti), tZ = zh(T), url = Z(a), countries = [...new Set(L.map(f => f.cc))];
    const g = {}; L.forEach(f => (g[mKey(f.s)] = g[mKey(f.s)] || []).push(f));
    out(url, PZ({ title: `${tZ}展会 ${yrZ} — 全球${tZ}展会时间表 | Expo Atlas 展会地图`, desc: `全球 ${countries.length} 个国家和地区即将举办的 ${L.length} 场${tZ}展会，含准确日期、场馆和观众人数。`, url,
      body: `${crumbZ([['首页', '/zh/']])}<div class="card"><h1>全球即将举办的${esc(tZ)}展会</h1><p>${countries.length} 个国家和地区共 ${L.length} 场</p><a class="cta" href="${appZ('explore')}">搜索与筛选</a></div>
<div class="card">${Object.entries(g).map(([k, A]) => `<h2>${k.slice(0, 4)}年${+k.slice(5)}月</h2>${listZ(A)}`).join('')}</div>`,
      jsonld: itemZ(`${tZ}展会`, L) }));
    pushZ(url); indZ.push(`<li><a href="${url}">${esc(tZ)} (${L.length})</a></li>`);
  });
  const cRankZ = W.map(w => ({ k: w.k, n: up.filter(f => f.cc === w.k).length })).filter(c => c.n && arSet.has(`/country/${c.k}/`)).sort((a, b) => b.n - a.n);
  out('/zh/', PZ({ title: 'Expo Atlas 展会地图 — 全球展会一站汇集，日期准确', desc: `全球 ${cRankZ.length} 个国家和地区即将举办的 ${up.length} 场展会和贸易展：准确日期、场馆、观众人数，可免费预约参观，无需注册。`, url: '/zh/',
    body: `<div class="card"><h1>全球展会，一站汇集</h1><p>全球 ${cRankZ.length} 个国家和地区共 ${up.length} 场即将举办的展会和贸易展——准确日期（绝不写“待定”）、场馆、观众人数、可核实的信息来源，以及免费预约参观。无需注册，没有广告。</p><a class="cta" href="${appZ('explore')}">浏览全部展会</a></div>
<div class="card"><h2>最近的展会</h2>${listZ(up.filter(f => arSet.has(`/fairs/${f.slug}/`)).slice(0, 12))}</div>
<div class="card"><h2>按国家和地区</h2><ul class="chips">${cRankZ.map(c => `<li><a href="${Z(`/country/${c.k}/`)}">${esc(cZh(c.k))} (${c.n})</a></li>`).join('')}</ul></div>
<div class="card"><h2>按行业</h2><ul class="chips">${indZ.join('')}</ul></div>`,
    jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Expo Atlas 展会地图', alternateName: ['Expo Atlas', 'أطلس المعارض'], url: SITE + '/zh/', inLanguage: 'zh-CN' } }));
  pushZ('/zh/');
  console.log(`chinese edition: ${zUrls.length} pages`);
}

// RSS feed of upcoming exhibitions (aggregators and readers pick it up automatically)
fs.writeFileSync(path.join(ROOT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>أطلس المعارض · Expo Atlas — upcoming exhibitions</title><link>${SITE}/</link><description>Upcoming exhibitions worldwide</description>
${up.slice(0, 60).map(f => `<item><title>${esc(f.name)} — ${esc(en(CITY[f.ci]))}, ${esc(ctryEn(f.cc))} (${esc(fmtEn(f.s))})</title><link>${SITE}/fairs/${f.slug}/</link><guid>${SITE}/fairs/${f.slug}/</guid><description>${esc(f.x.desc ? en(f.x.desc) : en(TYPE[f.ti]))}</description></item>`).join('\n')}
</channel></rss>
`);

const today = iso(now);

// ---------- Home page: crawlable static block (the app itself renders with JavaScript) ----------
const cRank = W.map(w => ({ k: w.k, n: up.filter(f => f.cc === w.k).length })).filter(c => c.n).sort((a, b) => b.n - a.n);
const homeBody = `<!--SEO:BODY--><section class="band" id="browse"><div class="wrap"><style>#browse{background:#f1ede4}#browse h2{font-size:22px;margin:0 0 6px}#browse h3{font-size:17px;margin:22px 0 8px}#browse .ch{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0}#browse .ch a{display:inline-block;padding:6px 12px;border-radius:20px;background:#fff;border:1px solid #ddd8cc;color:#2a4a5e;text-decoration:none;font-size:14px}#browse .ch a:hover{border-color:var(--coral,#b0502b)}#browse .nx{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}#browse .nx a{display:block;background:#fff;border:1px solid #ddd8cc;border-radius:12px;padding:10px 12px;color:#1f2a33;text-decoration:none}#browse .nx small{color:#55616a}#browse summary{cursor:pointer;margin:12px 0 8px;color:#2a4a5e;font-weight:700}</style>
<h2>تصفّح المعارض · Browse exhibitions</h2><p>${up.length} معرض قادم في ${cRank.length} دولة · ${up.length} upcoming exhibitions in ${cRank.length} countries. <a href="/guide/">دليل المعارض · Guide</a></p>
<p><a href="/this-week/"><b>🟢 معارض هذا الأسبوع والجارية الآن (${onNow.length + soon.length})</b> · Exhibitions this week</a>${XL.length ? ` · <a href="/exhibitor-lists/">📋 قوائم العارضين المجانية (${XL.length}) · Free exhibitor lists</a>` : ''}</p>
<h3>أقرب المعارض · Next exhibitions</h3><ul class="nx">${up.slice(0, 12).map(f => `<li><a href="/fairs/${f.slug}/"><b>${esc(f.name)}</b><br><small>${esc(fmtAr(f.s))} · ${esc(where(f))}</small></a></li>`).join('')}</ul>
<h3>حسب الدولة · By country</h3>${(() => { const li = c => `<li><a href="/country/${c.k}/">${esc(ctryAr(c.k))} · ${esc(ctryEn(c.k))} (${c.n})</a></li>`; return `<ul class="ch">${cRank.slice(0, 24).map(li).join('')}</ul>${cRank.length > 24 ? `<details><summary>كل الدول (${cRank.length}) · All countries</summary><ul class="ch">${cRank.slice(24).map(li).join('')}</ul></details>` : ''}`; })()}
<h3>حسب القطاع · By industry</h3><ul class="ch">${indLinks.map(l => l.replace(/<\/?b>/g, '').replace(/ <small>— (\d+)<\/small>/, ' ($1)')).join('')}</ul>
<h3>حسب الشهر · By month</h3><ul class="ch">${monLinks.map(l => l.replace(/<\/?b>/g, '').replace(/ <small>— (\d+)<\/small>/, ' ($1)')).join('')}</ul>
</div></section><!--/SEO:BODY-->`;
const homeHead = `<!--SEO:HEAD-->${hreflang('/')}<script type="application/ld+json">${JSON.stringify([
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'أطلس المعارض · Expo Atlas', alternateName: 'Expo Atlas', url: SITE + '/', inLanguage: ['ar', 'en'] },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Expo Atlas', url: SITE + '/', logo: SITE + '/icon-512.png', email: 'hello@goexpoatlas.com', sameAs: ['https://x.com/goexpoatlas', 'https://www.linkedin.com/company/goexpoatlas'] },
]).replace(/</g, '\\u003c')}</script><!--/SEO:HEAD-->`;
let home = html;
const put = (h, re, blk, anchor) => re.test(h) ? h.replace(re, () => blk) : h.replace(anchor, m => blk + '\n' + m);
home = put(home, /<!--SEO:HEAD-->[\s\S]*?<!--\/SEO:HEAD-->/, homeHead, '</head>');
home = put(home, /<!--SEO:BODY-->[\s\S]*?<!--\/SEO:BODY-->/, homeBody, /<footer class="band">/);
// Pre-fill the empty Arabic hero text so crawlers see a heading (the app overwrites it per language).
home = home.replace('<h1 data-t="h1"></h1>', '<h1 data-t="h1">كل معارض العالم في مكان واحد</h1>');
if (home !== html) fs.writeFileSync(path.join(ROOT, 'index.html'), home);
newHash['/'] = fp(homeBody);
oldHash['/'] = oldHomeSeo ? fp(oldHomeSeo) : undefined;
const lastmod = u => (oldMod[u] && oldHash[u] && oldHash[u] === newHash[u]) ? oldMod[u] : today;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${lastmod(u)}</lastmod><changefreq>${u === '/' || /^\/(city|country|venue|organizer|show|exhibitor-lists|this-week|industry|month|guide\/)/.test(u) ? 'daily' : 'weekly'}</changefreq><priority>${u === '/' ? '1.0' : u.startsWith('/fairs') ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
// Duplicate report for the data agents (only rewritten when its content changes, no timestamps → no daily churn)
{ const fp2 = path.join(ROOT, 'agents', 'corrections', 'duplicates.md');
  const rows = DUPS.sort((a, b) => a[0].s - b[0].s || a[0].name.localeCompare(b[0].name)).map(([a, b]) => `- ${a.name} (${iso(a.s)}→${iso(a.e)}, /fairs/${a.slug}/) ⇄ ${b.name} (${iso(b.s)}→${iso(b.e)}, /fairs/${b.slug}/) — ${en(CITY[a.ci])}`);
  const txt = `# معارض يحتمل إنها مكررة · Probable duplicate listings\n\nيولّده build/gen.mjs تلقائياً: معارض قادمة في نفس المدينة، تواريخها متداخلة، وأسماؤها متقاربة. الرحّال يراجع كل سطر: إذا هي نفس الدورة احذف السطر المكرر من data.js وخلّ الأكمل؛ وإذا هي معارض مختلفة (مثل معارض مصاحبة بنفس المكان) أضف السطر في قسم «ليست مكررة» تحت عشان ما ينحسب مرة ثانية.\n\n${rows.length ? rows.join('\n') : '- (لا يوجد)'}\n`;
  const keep = fs.existsSync(fp2) ? (fs.readFileSync(fp2, 'utf8').split('## ليست مكررة')[1] || '') : '';
  const notDup = keep.split('\n').filter(l => l.startsWith('- '));
  const rows2 = rows.filter(r => !notDup.some(n => n.includes(r.match(/\/fairs\/([^/]+)\//)[1]) && n.includes(r.match(/⇄ .*?\/fairs\/([^/]+)\//)[1])));
  const final = txt.replace(rows.length ? rows.join('\n') : '- (لا يوجد)', rows2.length ? rows2.join('\n') : '- (لا يوجد)') + `\n## ليست مكررة\n${notDup.join('\n')}\n`;
  if (!fs.existsSync(fp2) || fs.readFileSync(fp2, 'utf8') !== final) fs.writeFileSync(fp2, final);
  console.log(`duplicates: ${rows2.length} probable pair(s) → agents/corrections/duplicates.md`);
}
// Organiser names that look like the same body but are not merged yet (idea 11) → agents/corrections/org-aliases.md for the data agents
{ const fp3 = path.join(ROOT, 'agents', 'corrections', 'org-aliases.md');
  const STOP = /\b(the|ltd|limited|llc|inc|co|company|corp|corporation|gmbh|ag|sa|srl|spa|s p a|plc|pte|pvt|private|fze|fzco|wll|kg|bv|gk|kk|est|group|holding|holdings|exhibitions?|events?|expos?|messe|fairs?|international|intl|organi[sz](ers|ing|ation)|management|services|and)\b/g;
  const okey = n => en(n).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').replace(STOP, ' ').replace(/\s+/g, ' ').trim();
  const cnt = {}; fairs.forEach(f => { if (f.x.org && typeof f.x.org === 'string') cnt[f.x.org] = (cnt[f.x.org] || 0) + 1; });
  const G = {}; Object.keys(cnt).forEach(n => { const k = okey(n); if (k.length >= 2) (G[k] = G[k] || []).push(n); });
  const rows = []; Object.keys(G).sort().forEach(k => { const L = G[k]; if (new Set(L.map(n => { const c = orgCanon(n); return typeof ORG_PARENT[c] === 'string' ? ORG_PARENT[c] : c; })).size < 2) return;
    rows.push(`- ${L.sort((a, b) => cnt[b] - cnt[a] || a.localeCompare(b)).map(n => `«${n}» (${cnt[n]}${orgCanon(n) !== n ? ` → ${orgCanon(n)}` : ''})`).join(' ⇄ ')}`); });
  const keep = fs.existsSync(fp3) ? (fs.readFileSync(fp3, 'utf8').split('## ليست نفس الجهة')[1] || '') : '';
  const notSame = keep.split('\n').filter(l => l.startsWith('- '));
  const rows2 = rows.filter(r => !notSame.some(n => n.trim() === r.trim()));
  const final = `# أسماء منظّمين يحتمل إنها نفس الجهة · Probable organiser name variants\n\nيولّده build/gen.mjs تلقائياً: أسماء منظّمين متقاربة (بعد حذف GmbH وLtd وGroup وما بين الأقواس…) وما هي مجموعة في ORG_ALIAS في data.js. الرقم بين القوسين = عدد المعارض. الرحّال يراجع كل سطر: إذا هي **نفس الجهة** أضف الاسم البديل في ORG_ALIAS (الاسم البديل ← الاسم الرسمي الأكثر استخداماً)؛ وإذا هي **فرع وشركته الأم** أضف الفرع في ORG_PARENT (الفرع ← الأم)؛ وإذا هي **جهات مختلفة** انقل السطر كما هو تحت «ليست نفس الجهة».\n\n${rows2.length ? rows2.join('\n') : '- (لا يوجد)'}\n\n## ليست نفس الجهة\n${notSame.join('\n')}\n`;
  if (!fs.existsSync(fp3) || fs.readFileSync(fp3, 'utf8') !== final) fs.writeFileSync(fp3, final);
  console.log(`organisers: ${orgKeys.length} pages, ${Object.keys(ORG_ALIAS).length} aliases, ${orgMoved.length} old URLs redirected, ${rows2.length} probable variant group(s) → agents/corrections/org-aliases.md`);
}
console.log(`generated ${fairs.length} fair pages, ${urls.length} urls`);
if (deadLinks.length) console.log(`unlinked ${deadLinks.length} dead internal link(s) in guides: ${[...new Set(deadLinks)].join(' ')}`);
