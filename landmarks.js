/* معالم الدول والمدن + خلفيات أنواع المعارض — رسومات أصلية بالـ SVG
   Landmark silhouettes for countries/cities and industry backgrounds — original SVG drawings.
   Every landmark is drawn on a 1200×300 canvas with the ground at y=300. */
(function () {
  const P = (d, o) => `<path d="${d}"${o ? ` opacity="${o}"` : ''}/>`;
  const R = (x, y, w, h, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${o ? ` opacity="${o}"` : ''}/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const tri = (x, w, h) => `M${x - w / 2} 300L${x} ${300 - h}L${x + w / 2} 300Z`;
  const minaret = (x, h, w = 14) => P(`M${x - w / 2} 300V${300 - h}L${x} ${300 - h - 34}L${x + w / 2} ${300 - h}V300Z`) + R(x - w / 2 - 4, 300 - h * 0.62, w + 8, 6);
  const dome = (x, y, r) => P(`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`) + P(`M${x - 2} ${y - r}V${y - r - 24}h4V${y - r}Z`);
  const onion = (x, y, r) => P(`M${x - r} ${y}C${x - r} ${y - r * 1.2} ${x} ${y - r * 1.3} ${x} ${y - r * 2.2}C${x} ${y - r * 1.3} ${x + r} ${y - r * 1.2} ${x + r} ${y}Z`);
  const lattice = (cx, h, base) => P(`M${cx - base} 300Q${cx - base * 0.45} ${300 - h * 0.35} ${cx - 14} ${300 - h * 0.72}L${cx - 4} ${300 - h}H${cx + 4}L${cx + 14} ${300 - h * 0.72}Q${cx + base * 0.45} ${300 - h * 0.35} ${cx + base} 300H${cx + base * 0.55}Q${cx} ${300 - h * 0.28} ${cx - base * 0.55} 300Z`) + R(cx - base * 0.42, 300 - h * 0.3, base * 0.84, 7) + R(cx - 20, 300 - h * 0.62, 40, 6);

  // Distant city skyline (back layer), deterministic
  const skyline = (seed = 7) => { let s = seed, out = ''; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let x = 0; x < 1200;) { const w = 30 + rnd() * 60, h = 40 + rnd() * 120; out += R(x, 300 - h, w - 4, h); x += w; } return out; };

  const L = {
    kingdom: P('M556 300L566 70Q600 -10 634 70L644 300Z M582 118Q600 64 618 118L616 132H584Z') + R(540, 250, 120, 50),
    burj: P('M540 300L548 224H560L566 164H578L584 104H592L596 44L600 0L604 44L608 104H616L622 164H634L640 224H652L660 300Z'),
    fountain: P('M597 300C590 200 596 80 600 0C604 80 610 200 603 300Z') + P('M560 300C580 230 600 200 600 160C600 200 620 230 640 300Z', .5) + P('M480 300Q600 250 720 300Z', .6),
    watertower: R(592, 120, 16, 180) + P('M530 130Q600 40 670 130Q600 160 530 130Z') + P('M596 60V20h8V60Z') + P('M450 300Q600 270 750 300Z', .6),
    prophet: R(420, 220, 360, 80) + dome(600, 220, 70) + minaret(430, 230, 16) + minaret(770, 230, 16) + minaret(520, 180, 12) + minaret(680, 180, 12),
    mudfort: P('M440 300V180L470 170V150H500V170L540 160V120H580V160L620 150V100H660V150L700 170V140H730V180L760 190V300Z'),
    zayed: R(380, 230, 440, 70) + dome(600, 230, 80) + dome(480, 230, 36) + dome(720, 230, 36) + minaret(390, 240) + minaret(810, 240),
    mosque: R(440, 220, 320, 80) + dome(600, 220, 90) + dome(500, 220, 34) + dome(700, 220, 34) + minaret(440, 220) + minaret(760, 220),
    istanbul: R(420, 220, 360, 80) + dome(600, 220, 100) + dome(470, 220, 40) + dome(730, 220, 40) + minaret(400, 250) + minaret(800, 250) + minaret(440, 210, 12) + minaret(760, 210, 12),
    pyramids: P(tri(520, 300, 170)) + P(tri(720, 260, 140)) + P(tri(880, 160, 90)),
    lighthouse: P('M570 300L580 170H620L630 300Z M584 170L588 110H612L616 170Z M592 110L594 70H606L608 110Z M596 70L600 30L604 70Z') + P('M400 300Q600 280 800 300Z', .6),
    brandenburg: R(420, 150, 360, 24) + R(440, 174, 320, 10) + [0, 1, 2, 3, 4, 5].map(i => R(450 + i * 58, 184, 20, 116)).join('') + P('M570 150L585 110H615L630 150Z'),
    cologne: P(tri(540, 80, 300)) + P(tri(660, 80, 300)) + R(510, 160, 180, 140) + P(tri(600, 50, 200)),
    munich: R(520, 120, 60, 180) + R(620, 120, 60, 180) + onion(550, 120, 30) + onion(650, 120, 30) + R(500, 200, 200, 100),
    eiffel: lattice(600, 300, 110),
    tokyotower: lattice(600, 280, 100),
    bigben: P('M570 300V90H630V300Z M576 90L600 20L624 90Z M600 0V20') + R(560, 130, 80, 70) + R(480, 230, 240, 70),
    sagrada: [480, 540, 600, 660, 720].map((x, i) => P(tri(x, 46, [180, 240, 300, 240, 180][i]))).join('') + R(460, 220, 280, 80),
    duomo: R(440, 150, 320, 150) + [440, 480, 520, 560, 600, 640, 680, 720, 760].map((x, i) => P(tri(x, 18, i === 4 ? 250 : 180))).join(''),
    alcala: R(440, 160, 320, 140) + P('M560 300V230A40 40 0 0 1 640 230V300Z M470 300V240A20 20 0 0 1 510 240V300Z M690 300V240A20 20 0 0 1 730 240V300Z', 0) + P('M580 160L600 120L620 160Z'),
    pearl: R(596, 30, 8, 270) + C(600, 210, 40) + C(600, 110, 28) + C(600, 60, 10) + P('M560 300L590 220M640 300L610 220', 0) + R(556, 250, 10, 50) + R(634, 250, 10, 50),
    canton: P('M570 300L588 160L584 80L598 0H602L616 80L612 160L630 300Z'),
    beijing: P('M400 300V230H800V300Z M420 230L460 200H740L780 230Z M470 200V170H730V200Z M490 170L520 145H680L710 170Z'),
    liberty: R(560, 200, 80, 100) + P('M580 200L590 110H610L620 200Z') + C(600, 98, 14) + P('M612 98L640 40L646 44L622 100Z') + P('M586 84L600 70L614 84Z'),
    empire: P('M560 300V150H575V110H585V80H592V40L600 0L608 40V80H615V110H625V150H640V300Z'),
    chicago: R(520, 60, 70, 240) + R(500, 120, 30, 180) + R(610, 30, 50, 270) + P('M620 30V0M650 30V0') + R(680, 140, 50, 160),
    lasvegas: R(592, 60, 16, 240) + P('M560 80H640L630 50H570Z') + P('M598 50V0h4V50Z') + R(450, 180, 100, 120) + R(660, 200, 120, 100),
    taj: R(440, 210, 320, 90) + onion(600, 210, 80) + onion(520, 210, 28) + onion(680, 210, 28) + minaret(420, 230) + minaret(780, 230),
    gateway: P('M500 300V150H700V300H640V220A40 40 0 0 0 560 220V300Z') + [520, 600, 680].map(x => onion(x, 150, 16)).join(''),
    singapore: R(500, 90, 50, 210) + R(575, 90, 50, 210) + R(650, 90, 50, 210) + P('M470 80H740L730 92H470Z'),
    petronas: R(510, 60, 60, 240) + R(630, 60, 60, 240) + P('M540 60L540 0M660 60L660 0', 0) + P('M536 60L540 0L544 60Z M656 60L660 0L664 60Z') + R(570, 160, 60, 10),
    pagoda: [0, 1, 2, 3, 4].map(i => P(`M${520 + i * 12} ${300 - i * 50}L${600} ${300 - i * 50 - 40}L${680 - i * 12} ${300 - i * 50}Z`)).join('') + P('M596 50V0h8V50Z'),
    wat: P('M480 300L520 220H680L720 300Z M530 220L560 160H640L670 220Z M570 160L590 90L600 20L610 90L630 160Z'),
    seoultower: R(594, 40, 12, 260) + P('M570 120H630L620 90H580Z') + P('M598 40V0h4V40Z') + P('M400 300Q600 220 800 300Z', .7),
    monas: P('M520 300V250H680V300Z M580 250L592 60H608L620 250Z') + P('M600 60C588 40 594 20 600 0C606 20 612 40 600 60Z'),
    sydney: P('M460 300C480 220 520 200 560 300Z M520 300C550 190 600 170 640 300Z M600 300C640 200 690 190 720 300Z') + R(440, 290, 300, 10),
    cntower: R(594, 40, 12, 260) + P('M566 120H634L624 90H576Z') + P('M598 40V0h4V40Z') + R(470, 220, 80, 80) + R(660, 200, 60, 100),
    redeemer: P('M380 300Q600 120 820 300Z') + P('M596 200V140H560V128H596V112H604V128H640V140H604V200Z'),
    stepped: [0, 1, 2, 3, 4].map(i => R(460 + i * 28, 300 - (i + 1) * 36, 280 - i * 56, 36)).join(''),
    acacia: P('M596 300V180L560 150M604 180L650 145') + P('M480 160Q600 100 720 160Q600 180 480 160Z') + R(594, 160, 12, 140),
    kremlin: R(470, 200, 260, 100) + onion(600, 200, 50) + onion(520, 200, 26) + onion(680, 200, 26) + R(592, 110, 16, 30),
    palace: P('M540 300V160H560V110H575V80H590V40L600 10L610 40V80H625V110H640V160H660V300Z'),
    windmill: R(580, 150, 40, 150) + P('M600 150L540 60M600 150L690 120M600 150L660 240M600 150L510 180', 0) + P('M598 150L520 70L532 62L604 146Z M602 146L688 112L692 126L604 154Z M602 152L668 236L656 244L596 156Z M598 154L508 188L504 174L594 146Z'),
    colonnade: R(420, 150, 360, 30) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => R(430 + i * 46, 180, 16, 120)).join('') + P('M420 150L600 100L780 150Z'),
    towers: R(440, 120, 70, 180) + R(530, 60, 80, 240) + R(630, 100, 60, 200) + R(710, 160, 70, 140) + P('M566 60V20h8V60Z'),
  };

  const CITY = { ruh: 'kingdom', jed: 'fountain', dmm: 'watertower', med: 'prophet', njr: 'mudfort', dxb: 'burj', auh: 'zayed', shj: 'mosque', cai: 'pyramids', alx: 'lighthouse', ist: 'istanbul', ank: 'mosque', izm: 'colonnade', ayt: 'colonnade', kya: 'mosque', gzt: 'mosque', ada: 'mosque', ber: 'brandenburg', fra: 'towers', muc: 'munich', dus: 'towers', cgn: 'cologne', han: 'towers', par: 'eiffel', lyo: 'colonnade', mad: 'alcala', bcn: 'sagrada', mil: 'duomo', blq: 'duomo', vrn: 'colonnade', flr: 'duomo', sha: 'pearl', can: 'canton', bjs: 'beijing', szx: 'towers', hkg: 'towers', las: 'lasvegas', nyc: 'liberty', chi: 'chicago', dtt: 'towers', orl: 'towers', ana: 'towers', lon: 'bigben', bhx: 'towers', ams: 'windmill', utc: 'windmill', rtm: 'towers', mst: 'windmill', vie: 'colonnade', szg: 'cologne', waw: 'palace', poz: 'colonnade', mow: 'kremlin', bts: 'colonnade', rix: 'cologne', tia: 'mosque', tyo: 'tokyotower', chb: 'tokyotower', ngo: 'pagoda', sel: 'seoultower', goy: 'seoultower', syd: 'sydney', mel: 'towers', del: 'gateway', bom: 'gateway', blr: 'towers', ccu: 'colonnade', noi: 'taj', sin: 'singapore', kul: 'petronas', lgk: 'pagoda', dac: 'mosque', pnh: 'wat', bkk: 'wat', jkt: 'monas', tgr: 'monas', sgn: 'pagoda', hanvn: 'pagoda', yto: 'cntower', ymq: 'towers', yyz: 'cntower', yyc: 'towers', uio: 'colonnade', gua: 'stepped', rio: 'redeemer', sao: 'towers', mex: 'stepped', gdl: 'colonnade', mty: 'towers', pbc: 'colonnade', jnb: 'towers', cpt: 'acacia', dur: 'acacia', los: 'towers', abj: 'towers', lfw: 'acacia', acc: 'acacia', nbo: 'acacia', swp: 'acacia', add: 'acacia' };
  const COUNTRY = { sa: 'kingdom', ae: 'burj', eg: 'pyramids', tr: 'istanbul', de: 'brandenburg', fr: 'eiffel', es: 'sagrada', it: 'duomo', cn: 'pearl', us: 'liberty', gb: 'bigben', nl: 'windmill', at: 'colonnade', pl: 'palace', ru: 'kremlin', jp: 'tokyotower', kr: 'seoultower', au: 'sydney', in: 'taj', sg: 'singapore', my: 'petronas', th: 'wat', kh: 'wat', id: 'monas', vn: 'pagoda', ca: 'cntower', br: 'redeemer', mx: 'stepped', gt: 'stepped', za: 'acacia', ke: 'acacia', ng: 'acacia', gh: 'acacia', et: 'acacia', na: 'acacia', tg: 'acacia', ci: 'acacia', qa: 'towers', kw: 'towers', bh: 'towers', om: 'mosque', jo: 'colonnade', ma: 'mosque', dz: 'mosque', tn: 'mosque', bd: 'mosque', al: 'mosque', hk: 'towers' };

  const svg = (key, seed) => `<svg class="lm" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="lm-back">${skyline(seed)}</g><g class="lm-front" fill-rule="evenodd">${L[key] || L.towers}</g></svg>`;
  window.landmarkFor = (cc, ci) => svg(CITY[ci] || COUNTRY[cc] || 'towers', (ci || cc || 'x').split('').reduce((a, c) => a + c.charCodeAt(0), 0));

  // ---- Industry backgrounds: one motif per exhibition type (index = type number) ----
  const I = [
    /* 0 tech */ '<rect x="14" y="14" width="36" height="36" rx="5"/><path d="M22 6v8M32 6v8M42 6v8M22 50v8M32 50v8M42 50v8M6 22h8M6 32h8M6 42h8M50 22h8M50 32h8M50 42h8"/><rect x="24" y="24" width="16" height="16" rx="2"/>',
    /* 1 food */ '<path d="M18 8v20a6 6 0 0 0 12 0V8M24 8v48M44 8c-8 6-8 20 0 24v24"/>',
    /* 2 furniture */ '<path d="M10 30h44v14H10zM14 44v10M50 44v10M14 30V18a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v12"/>',
    /* 3 perfume */ '<rect x="16" y="24" width="32" height="32" rx="8"/><path d="M26 24v-8h12v8M32 16V8M24 8h16"/>',
    /* 4 auto */ '<path d="M8 40l6-14h36l6 14v10H8z M16 26l6-10h20l6 10"/><circle cx="18" cy="50" r="5"/><circle cx="46" cy="50" r="5"/>',
    /* 5 real estate */ '<path d="M8 56V28l14-10v38M22 56V12h22v44M44 56V30h12v26M28 20h4M36 20h4M28 30h4M36 30h4M28 40h4M36 40h4"/>',
    /* 6 health */ '<path d="M26 8h12v18h18v12H38v18H26V38H8V26h18z"/>',
    /* 7 fashion */ '<path d="M32 12a5 5 0 1 0-5-5M32 12v4L8 40h48L32 16"/><path d="M14 40l-4 16h44l-4-16"/>',
    /* 8 books */ '<path d="M32 14C24 8 14 8 8 10v40c6-2 16-2 24 4 8-6 18-6 24-4V10c-6-2-16-2-24 4zM32 14v40"/>',
    /* 9 travel */ '<path d="M30 6l4 0 4 20 18 10v6l-18-4-2 14 6 4v4l-10-2-10 2v-4l6-4-2-14-18 4v-6l18-10z"/>',
    /* 10 energy */ '<path d="M36 4L12 36h18l-4 24 26-34H34z"/>',
    /* 11 education */ '<path d="M4 24L32 12l28 12-28 12z M16 30v12c8 8 24 8 32 0V30M58 24v16"/>',
    /* 12 industry */ '<circle cx="32" cy="32" r="10"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/><circle cx="32" cy="32" r="18"/>',
    /* 13 security */ '<path d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z M22 32l8 8 14-16"/>',
    /* 14 culture */ '<path d="M32 6c4 6 10 8 10 16a10 10 0 0 1-20 0c0-8 6-10 10-16zM20 34h24l-4 22H24z M14 56h36"/>',
    /* 15 sports */ '<circle cx="32" cy="32" r="24"/><path d="M32 8v48M8 32h48M14 16c10 8 10 24 0 32M50 16c-10 8-10 24 0 32"/>',
  ];
  window.industryBg = ti => {
    const g = I[ti] || I[12];
    const tile = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><g fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".09" transform="translate(16 16)">${g}</g></svg>`);
    const big = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".16">${g}</g></svg>`);
    return `background-image:url('data:image/svg+xml,${big}'),url('data:image/svg+xml,${tile}'),radial-gradient(500px 300px at 100% 0%,#b0502b40,transparent 60%),linear-gradient(160deg,#2a4a5e,#1f3a4d);background-repeat:no-repeat,repeat,no-repeat,no-repeat;background-position:right -40px bottom -40px,0 0,0 0,0 0;background-size:300px 300px,96px 96px,auto,auto`;
  };
  window.industryIcon = ti => `<svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${I[ti] || I[12]}</g></svg>`;
})();

/* ---- صور حقيقية (Unsplash — مجانية الاستخدام) للمعالم وأنواع المعارض، مع حركة تفاعلية ---- */
(function () {
  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=70`;
const LP={"ruh":["1694018359679-49465b4c0d61","1506795213373-430e921fe2ed"],"jed":["1586715065342-98d1f6016fd1","1781762258140-fae77c26ae5b"],"dmm":["1654416419250-7f1f998b4616","1578895101408-1a36b834405b"],"dxb":["1512453979798-5ea266f8880c","1788129114206-a7069503007f"],"auh":["1512632578888-169bbbc64f33","1590075865003-e48277faa558"],"shj":["1778067217860-971b430b84c6","1566555108172-f8a02274a3d3"],"cai":["1568322445389-f64ac2515020","1600520611035-84157ad4084d"],"ist":["1623439844752-524658b16ce6","1564407727371-3eece6c58961"],"par":["1511739001486-6bfe10ce785f","1774084930616-fce8eba59264"],"mil":["1610016302534-6f67f1c968d8","1520440229-6469a149ac59"],"bcn":["1770323169830-703c8c80a758","1558560354-c17a5af844d6"],"tyo":["1513407030348-c983a97b98d8","1787762323980-1c1d9f163b5c"],"sha":["1538428494232-9c0d8a3ab403","1545893835-abaa50cbe628"],"jnb":["1636706519609-988babca3dd5","1577948000111-9c970dfe3743"],"nbo":["1741991110666-88115e724741","1741991109902-98bf764fb35d"],"dus":["1600081926664-b4224c1abc0d","1653559082653-3cba57090b69"],"mad":["1570698473651-b2de99bae12f","1551792343-d9c6f7255970"],"lon":["1454793147212-9e7e57e89a4f","1486299267070-83823f5448dd"],"del":["1587474260584-136574528ed5","1705927122615-02dcef3b1465"],"los":["1618828665347-d870c38c95c7","1618828665011-0abd973f7bb8"],"fra":["1626447637943-4c9d412fa8cf","1774112168823-63b5842067a1"],"cgn":["1608322460360-009ddc765b99","1773311583232-0a5765cf08ac"],"blq":["1635469019177-7264fc1e013c","1765191739520-be9e96d58eeb"],"mow":["1596484552834-6a58f850e0a1","1547448415-e9f5b28e570d"],"bkk":["1613672803979-a6edfc5a179b","1563492065599-3520f775eeed"],"sao":["1764444218574-d7458950bf4c","1554168848-228452c09d60"],"cpt":["1626894169601-482d26b23f35","1588455471455-4b28e9ab3cd5"],"muc":["1655644068192-4acc0fb73c84","1692726781304-fa1d2f1cc4c5"],"poz":["1712333423902-4c19b21ead6c","1656006319773-055beac4ec45"],"waw":["1607078486875-a697a8a38e87","1739181733691-4b01e4ee94b9"],"sin":["1525625293386-3f8f99389edd","1628221680019-f28a2716e727"],"las":["1772314323794-1480138dd3f9","1581351721010-8cf859cb14a4"],"chi":["1477959858617-67f85cf4f1df","1776238133864-ec648b403dd0"],"abj":["1648770664367-54d43741edf1","1785095617583-e408f4b451ca"],"hel":["1578054320992-0986d8c8a033","1641237608414-f90192f9b380"],"ams":["1534351590666-13e3e96b5017","1512470876302-972faa2aa9a4"],"rix":["1685470934582-3636319a3be9","1683730796330-06e60e3438d8"],"can":["1563090162-6b4c2a20d658","1657516967038-2efe4bd6d3ce"],"hkg":["1620015092538-e33c665fc181","1536599018102-9f803c140fc1"],"sel":["1570191913384-7b4ff11716e7","1765375783767-6f48d65d336c"],"jkt":["1635924201021-e8ae80c2bdc0","1662808782878-941ea16adbdc"],"yto":["1509118796018-30cc4ce216f1","1632857997897-9418428d7368"],"ber":["1587330979470-3595ac045ab0","1597932552386-ad91621e4c8a"],"han":["1715439008680-a02afc9afcca","1550788283-95dbc75d2b63"],"vie":["1573599852326-2d4da0bbe613","1615232867241-ebf770bc68b5"],"syd":["1506973035872-a4ec16b8e8d9","1624138784614-87fd1b6528f8"],"kul":["1597148543182-830ef7bbb904","1472017053394-b29fded587cd"],"nyc":["1503572327579-b5c6afe5c5c5","1605130284535-11dd9eedc58a"],"taj":["1564507592333-c60657eea523","1587135941948-670b381f08ce"],"vn":["1643029891412-92f9a81a8c16","1764645859246-8c6db98330a7"],"kh":["1566706546199-a93ba33ce9f7","1768904532098-7ac5bcee6b65"],"rio":["1683331404237-64c763c70f5b","1775958489123-2101d2be03d4"],"mx":["1568402102990-bc541580b59f","1518638150340-f706e86654de"],"gt":["1775132678892-54a608a85766","1637966201771-b0b251baa2ef"],"gh":["1759448540391-fef2fa3bb158","1630386226447-af0a955c1009"],"et":["1775743241025-5d354dcefcd6","1734865934450-719ef6f59a37"],"na":["1696894134220-cfc38c3bf7a1","1563985336376-568060942b80"],"tg":["1734868198180-645349d586f4"],"bd":["1706640254398-3b04782e8c76","1653932133705-851f4547eb2b"],"al":["1759731578292-8de79f6174e7","1632353913765-9b56b7b4bd55"],"tpe":["1470004914212-05527e49370b","1598935898639-81586f7d2129"],"bog":["1633624474879-62d10ff6baf3","1738474429313-239cbf1687fd"],"mnl":["1535498730771-e735b998cd64","1581216340441-d47cad9210a4"],"tas":["1654861857666-1e8c438cbe4a","1695220858703-4ab11b4caed7"],"prg":["1600623471616-8c1966c91ff6","1535723129303-6a7635e28cd3"],"akl":["1600208669687-f19af3638cb9","1677557769726-565a3034fa2c"],"buh":["1730120257566-9f4b7f37f20d","1587974136497-289fd6e9c54f"],"ala":["1659651117607-d2b397cf100f","1777058590996-da3052085799"],"mel":["1595434971780-79d5c20c5090","1757657395048-bf8b4765efd6"],"gdl":["1657516334049-3e3e4f9b6157","1664410251458-b290870d15fd"],"bru":["1548092304-e0205cb0031b","1575845664732-ee40fdc525a3"],"doh":["1759731929108-2e55ad429042","1766858667583-4a95a30cac12"],"alg":["1652614706616-a49396a2ee29","1642215104060-86e252b2cb69"],"bue":["1589909202802-8f4aadce1849","1764066531687-e82bd31024aa"],"msq":["1597986775867-1d871fad81fc","1591509352193-c3e6676f71c2"],"sto":["1508189860359-777d945909ef","1588653818221-2651ec1a6423"],"bud":["1616432902940-b7a1acbc60b3","1555958493-1380d49ac1ef"],"beg":["1776714679072-973ae3e5279a","1777833186416-74c17ea426a6"],"evn":["1718488978074-b42e0264067c","1713464128780-a0a079cbd01e"],"cas":["1758899183465-6810516a3d0b","1706203644187-a719449587bb"],"orl":["1609184889233-eff6dd93def4","1696426961662-16ddb8af49a1"],"nue":["1590651639672-5f0178aa4812","1769231523404-f0a815b594d7"],"lis":["1585208798174-6cedd86e019a","1606215767711-263080a6b4b9"],"bhx":["1548860258-be5cfff4f165","1602230986242-b0e2b80e1ce5"],"izm":["1701428588034-5893b2512a68","1719688550640-e27dda479c57"],"lju":["1773658088032-87e28148ea1b","1716831313996-307f651b18c6"],"fru":["1690269788335-81ed655aaef2","1629340038197-191832a53546"]};
const LCA={"yyz":"yto","rio":"rio","acc":"gh","add":"et","swp":"na","lfw":"tg","dac":"bd","tia":"al","pnh":"kh","sgn":"vn","hanvn":"vn","mex":"mx","gua":"gt","noi":"taj"};
const LCC={"sa":"ruh","ae":"dxb","eg":"cai","tr":"ist","de":"ber","fr":"par","es":"bcn","it":"mil","cn":"sha","us":"nyc","gb":"lon","nl":"ams","at":"vie","pl":"waw","ru":"mow","jp":"tyo","kr":"sel","au":"syd","in":"taj","sg":"sin","my":"kul","th":"bkk","kh":"kh","id":"jkt","vn":"vn","ca":"yto","br":"rio","mx":"mx","gt":"gt","za":"cpt","ke":"nbo","ng":"los","gh":"gh","et":"et","na":"na","tg":"tg","ci":"abj","fi":"hel","lv":"rix","hk":"hkg","bd":"bd","al":"al"};

  window.cityPhotos = ci => { const k = LP[ci] ? ci : LCA[ci]; return (LP[k] || []).map(U); };
  window.landmarkPhotos = (cc, ci) => { const k = (ci && (LP[ci] ? ci : LCA[ci])) || LCC[cc]; return (LP[k] || []).map(U); };
  const PH = [
    ['1518770660439-4636190af475', '1562408590-e32931084e23', '1505373877841-8d25f7d46678'],
    ['1550989460-0adf9ea622e2', '1488459716781-31db52582fe9', '1542838132-92c53300491e'],
    ['1687180498602-5a1046defaa4', '1760611656148-063d3b9a8dbc', '1687180497278-ca4d736ecc99'],
    ['1615634260167-c8cdede054de', '1775210727581-1fda6b9f1170', '1718466044521-d38654f3ba0a'],
    ['1692406069831-0bb7ea297645', '1764013290175-2b76e9a00b2e', '1788178243401-854e12eeb8b1'],
    ['1602497485099-e41a116a272c', '1741023705492-48561fc75bab', '1759044814280-e2b98b9609a6'],
    ['1532187863486-abf9dbad1b69', '1606206591513-adbfbdd7a177', '1518152006812-edab29b069ac'],
    ['1441984904996-e0b6ba687e04', '1532453288672-3a27e9be9efd', '1489987707025-afc232f7ea0f'],
    ['1603058817990-2b9a9abbce86', '1709924168698-620ea32c3488', '1625053376622-e462848c453f'],
    ['1436491865332-7a61a109cc05', '1779699566895-1fa744a1e418', '1519666336592-e225a99dcd2f'],
    ['1509391366360-2e959784a276', '1508514177221-188b1cf16e9d', '1768839722298-0491a671634d'],
    ['1627556704290-2b1f5853ff78', '1590012314607-cda9d9b699ae', '1639765766830-d829d2fe4219'],
    ['1496247749665-49cf5b1022e9', '1716191299980-a6e8827ba10b', '1647427060118-4911c9821b82'],
    ['1496368077930-c1e31b4e5b44', '1618482914248-29272d021005', '1589935447067-5531094415d1'],
    ['1518998053901-5348d3961a04', '1780933333107-903b8c065b4d', '1554907984-15263bfd63bd'],
    ['1489944440615-453fc2b6a9a9', '1522778119026-d647f0596c20', '1762013315117-1c8005ad2b41'],
  ];
  window.industryPhotos = ti => (PH[ti] || PH[12]).map(U);
  const css = `.badge.ph{background:#1f3a4d!important;isolation:isolate}
.badge.ph:before{z-index:2}
.bph{position:absolute!important;inset:0;z-index:0;overflow:hidden;border-radius:inherit}
.bph .im{position:absolute;inset:-6%;background-size:cover;background-position:center;opacity:0;transform:scale(1.08) translate3d(var(--px,0),var(--py,0),0);transition:opacity 1.4s ease,transform .6s cubic-bezier(.2,.7,.2,1);will-change:transform,opacity}
.bph .im.on{opacity:1;animation:kb 14s ease-in-out infinite alternate}
@keyframes kb{to{background-position:60% 40%;scale:1.08}}
.badge .bph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#14283833 0%,#14283822 18%,#1f3a4dcc 34%,#1f3a4dee 55%,#142838 100%),radial-gradient(600px 300px at 100% 0%,#b0502b40,transparent 60%)}
.scene .bph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#14283899 0%,transparent 40%,transparent 60%,#142838aa 100%),linear-gradient(270deg,#142838cc 0%,transparent 55%)}
[dir=ltr] .scene .bph:after{background:linear-gradient(180deg,#14283899 0%,transparent 40%,transparent 60%,#142838aa 100%),linear-gradient(90deg,#142838cc 0%,transparent 55%)}
.badge.ph>*:not(.bph){position:relative;z-index:1}
.scene.ph{height:clamp(240px,34vw,380px);background:#1f3a4d}
.scene.ph:before,.scene.ph:after{display:none}
.scene.ph .sc-t{z-index:2}
.scene .bph .im{background-position:50% 22%}.scene .bph .im.on{animation-name:kbs}
@keyframes kbs{to{background-position:56% 30%;scale:1.06}}
.bdots{position:absolute!important;top:16px;inset-inline-start:18px;z-index:3!important;display:flex;gap:7px}
.scene .bdots{top:auto;bottom:16px}
.bdots button{width:10px;height:10px;padding:0;border-radius:99px;border:0;background:#ffffff66;cursor:pointer;transition:width .3s,background .3s}
.bdots button.on{width:26px;background:#e7c08a}
.badge.ph{padding-top:170px}.badge.ph h2{text-shadow:0 2px 18px #000a}
@media(max-width:600px){.badge.ph{padding-top:130px}.scene.ph{height:240px}}
@media(prefers-reduced-motion:reduce){.bph .im.on{animation:none}.bph .im{transition:opacity .4s}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const live = new Set();
  const setP = (el, x, y) => el._w.style.cssText = `--px:${(x * 18).toFixed(1)}px;--py:${(y * 18).toFixed(1)}px`;
  addEventListener('scroll', () => live.forEach(el => { if (!el.isConnected) return live.delete(el); const r = el.getBoundingClientRect(); setP(el, 0, Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight))); }), { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; live.forEach(el => el.isConnected ? setP(el, -Math.max(-1, Math.min(1, e.gamma / 30)), -Math.max(-1, Math.min(1, (e.beta - 45) / 30))) : live.delete(el)); });
  function bind(b) {
    if (b.dataset.phOn) return;
    const L = b.dataset.ph ? b.dataset.ph.split(' ').filter(Boolean) : industryPhotos(+b.dataset.ti);
    if (!L.length) return; b.dataset.phOn = 1;
    const wrap = document.createElement('div'); wrap.className = 'bph'; wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = L.map((u, i) => `<div class="im${i ? '' : ' on'}" style="background-image:url('${u}')"></div>`).join('');
    b.classList.add('ph'); if (b.classList.contains('badge')) b.removeAttribute('style');
    b.querySelector('.lm')?.remove(); b.prepend(wrap); b._w = wrap; live.add(b);
    if (L.length < 2) return;
    const dots = document.createElement('div'); dots.className = 'bdots';
    dots.innerHTML = L.map((_, i) => `<button type="button" aria-label="${i + 1}" class="${i ? '' : 'on'}"></button>`).join('');
    b.prepend(dots);
    const ims = wrap.children, ds = dots.children; let cur = 0, timer;
    const show = i => { cur = (i + L.length) % L.length; [...ims].forEach((e, k) => e.classList.toggle('on', k === cur)); [...ds].forEach((e, k) => e.classList.toggle('on', k === cur)); };
    const auto = () => { clearInterval(timer); timer = setInterval(() => { if (!b.isConnected) return clearInterval(timer); show(cur + 1); }, 6000); };
    [...ds].forEach((d, k) => d.addEventListener('click', e => { e.stopPropagation(); show(k); auto(); }));
    let sx = null; b.addEventListener('touchstart', e => { sx = e.touches[0].clientX }, { passive: true });
    b.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) { show(cur + (dx < 0 ? 1 : -1)); auto(); } }, { passive: true });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); setP(b, -((e.clientX - r.left) / r.width - .5), -((e.clientY - r.top) / r.height - .5)); });
    b.addEventListener('pointerleave', () => setP(b, 0, 0));
    auto();
  }
  const scan = () => document.querySelectorAll('.badge[data-ti],.scene[data-ph]').forEach(bind);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('DOMContentLoaded', scan);
})();
