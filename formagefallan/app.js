/* Dialogverktyg — Learning Curve Approach: Förmågefällan som egen sida.
   Samma modell (shift/spel.js) och samma texter (C.spel i shift/content.js) som steg 0 i Shift.
   Veckovyn och diagrammen är kopierade från shift/app.js; ändras de där ska de ändras här i samma omgång.
   Statisk sida, all data stannar i webbläsaren. © Engströms Mickla AB 2026 */
(function () {
  'use strict';
  var F = window.FFC, SP = window.SHIFTC.spel, SIM = window.LCASpel;
  var KEY = 'lca.formagefallan.v1', AX = ['formaga', 'mandat', 'vilja'];
  var app = document.getElementById('app');
  var state = load() || { aktuell: null, val: { axel: null, tryck: false }, rundor: [] };
  var visa = {};

  function load() { try { var s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t, map) { return t.replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : m; }); }
  function lc(x) { x = String(x || ''); return /^[A-ZÅÄÖ][a-zåäö]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x; }
  function toast(msg) { var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function seg(attr, val, labels, cur) {
    return '<div class="seg" role="group">' + labels.map(function (l, i) { var v = val(i); return '<button ' + attr + '="' + v + '" aria-pressed="' + (cur === v) + '">' + esc(l) + '</button>'; }).join('') + '</div>';
  }
  function idag() { return new Date().toISOString().slice(0, 10); }

  /* ---------- rundan som spelas just nu, och en sparad runda ---------- */
  var G = null; // den runda som visas: state.aktuell eller en sparad runda
  function spel() { return G; }
  function spelAxel() { return G.axel; }
  function hogtTryck() { return !!G.tryck; }
  function spelSim(b) { return SIM.simulate(spelAxel(), b || spel().beslut, SP.handelser, { hogtTryck: hogtTryck() }); }
  function spelHandelse(w) { var ax = spelAxel(); return w === 5 && SP.handelser.vecka6[ax] ? SP.handelser.vecka6[ax] : SP.handelser.veckor[w]; }
  function spelKort() { var ax = spelAxel(); return SP.kort.filter(function (k) { return k.axel === 'alla' || k.axel === ax; }); }
  function spelMonster() { return SIM.monster(spelSim(), spel().beslut); }
  function spelTimmar() {
    var b = spel().beslut, m = b.length ? b.reduce(function (a, x) { return a + (x.t || 0); }, 0) / b.length : 8;
    return Math.max(4, Math.min(12, Math.round(m / 4) * 4));
  }
  function spelHypotes() {
    var H = SP.hypotes, ax = spelAxel() || 'mandat', mo = spelMonster(), vid = mo.indexOf('vidDolt') >= 0 || mo.indexOf('vidLyft') >= 0;
    return { om: fill(H.om[ax], { h: spelTimmar(), vid: vid ? H.vid : '' }), tror: H.tror[ax], forutsagelse: H.forutsagelse[ax], hinder: H.hinder[ax] };
  }
  function hypotesText() { var hy = spelHypotes(); return 'Om vi ' + hy.om + ' så tror vi att ' + hy.tror + '.'; }
  function axelNamn(ax) { return SP.axlar[ax].namn; }
  function tile(rubrik, niva, namn, cls, sub) {
    return '<div class="sp-tile ' + (cls || '') + '"><span class="lbl">' + esc(rubrik) + '</span><b class="sp-val lv' + niva + '">' + esc(namn) + '</b>' + (sub ? '<span class="small muted">' + esc(sub) + '</span>' : '') + '</div>';
  }
  function renderSpelVecka() {
    var g = spel(), w = g.beslut.length, sim = spelSim(), r = sim.rec, sist = r[w - 1], e = spelHandelse(w), v = g.val, S = SP.signaler;
    var h = '<div class="card sp-event"><div class="eyebrow">' + esc(fill(SP.vecka, { n: w + 1 })) + '</div><h3 style="margin:2px 0 4px">' + esc(e.rubrik) + '</h3><p class="small" style="margin:0">' + esc(e.text) + '</p></div>';
    var levN = sist ? SIM.leveransNiva(sist.gap) : 1, enN = SIM.energiNiva(sist ? sist.E : SIM.M.energi);
    var synligF = w < 3 ? sim.startF : r[w - 3].F;
    h += '<div class="eyebrow" style="margin-top:6px">' + esc(SP.lage) + '</div><div class="sp-tiles">' +
      tile(SP.leverans.rubrik, levN, SP.leverans.nivaer[levN], 'lev') + tile(SP.energi.rubrik, enN, SP.energi.nivaer[enN], 'en') +
      tile(SP.formaga.rubrik, SIM.formagaNiva(synligF, sim.startF), SP.formaga.nivaer[SIM.formagaNiva(synligF, sim.startF)], 'fog', SP.formaga.dimma) + '</div>';
    var sig = [];
    if (sist) {
      if (sist.tagen) sig.push(S.tagen);
      if (spelAxel() === 'vilja' && sist.t > 0 && sist.tEff < sist.t * 0.8) sig.push(S.halvhjartat);
      if (sist.ankom > 3) sig.push(S.ankom);
      if (sist.Rw > 14) sig.push(S.omarbete);
      if ((sist.kort === 'lyft' || sist.kort === 'ja') && sim.slut.lyft > 0 && r.filter(function (x) { return x.kort === 'lyft' || x.kort === 'ja'; }).length === 1) sig.push(S.lyft);
      if (w === 6 && sim.slut.stoppat > 0) sig.push(S.stoppat);
      if (sist.S > 0.5) sig.push(S.vidSidan);
    }
    if (sig.length) h += '<ul class="sp-sig">' + sig.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (w) h += '<div class="sp-hist" aria-label="' + esc(SP.historik) + '"><span class="lbl">' + esc(SP.historik) + '</span><div>' + r.map(function (x, i) { var n = SIM.leveransNiva(x.gap); return '<span class="lv' + n + '" title="Vecka ' + (i + 1) + ': ' + esc(SP.leverans.nivaer[n]) + '">' + (i + 1) + '</span>'; }).join('') + '</div></div>';
    h += '<div class="card"><h3 style="margin-top:0">' + esc(SP.beslutRubrik) + '</h3>';
    h += '<span class="lbl">' + esc(SP.tid.rubrik) + '</span>' + seg('data-spt', function (k) { return SP.tid.varden[k]; }, SP.tid.val, v.t) + '<p class="hint" style="margin-top:-2px">' + esc(SP.tid.hjalp) + '</p>';
    h += '<div class="two"><div><span class="lbl">' + esc(SP.genvag.rubrik) + '</span>' + seg('data-spgen', function (k) { return k; }, SP.genvag.val, v.gen ? 1 : 0) + '<p class="small muted">' + esc(SP.genvag.text) + '</p></div>' +
      '<div><span class="lbl">' + esc(SP.vidSidan.rubrik) + '</span>' + seg('data-spvid', function (k) { return k; }, SP.vidSidan.val, v.vid ? 1 : 0) + '<p class="small muted">' + esc(SP.vidSidan.text) + '</p></div></div>';
    var used = {}; g.beslut.forEach(function (b, i) { if (b.kort) used[b.kort] = i + 1; });
    h += '<span class="lbl">' + esc(SP.kortRubrik) + '</span><p class="small muted" style="margin:0 0 8px">' + esc(SP.kortText) + '</p><div class="sp-kort">';
    h += '<button class="choice" data-spkort="" aria-pressed="' + (!v.kort) + '"><span><b>' + esc(SP.ingetKort) + '</b></span></button>';
    spelKort().forEach(function (k) {
      var spent = used[k.id], kanLyfta = sim.slut.S > 0.5;
      var off = spent || (k.kraver === 'vid' && !kanLyfta);
      h += '<button class="choice' + (off ? ' off' : '') + '" data-spkort="' + k.id + '" aria-pressed="' + (v.kort === k.id) + '"' + (off ? ' disabled' : '') + '><span><b>' + esc(k.namn) + '</b><span class="small sp-kt">' + esc(spent ? fill(SP.spelat, { n: spent }) : k.text) + '</span></span></button>';
    });
    h += '</div><div class="actions" style="margin-top:14px"><button class="btn" data-act="spelkor">' + esc(w === SIM.VECKOR - 1 ? SP.korSista : fill(SP.kor, { n: w + 1 })) + ' →</button></div></div>';
    return h;
  }
  /* Kurvor utan tal: formen är poängen. Er väg är tjock och svart, jämförelsevägarna tunna och nedtonade,
     namnen står vid linjernas slut, och i leveransen visas ytan före och efter plan. */
  function spelKurva(serier, typ) {
    var sm = typeof window !== 'undefined' && window.innerWidth < 600, fs = sm ? 13 : 11;
    var W = sm ? 380 : 680, H = sm ? 270 : 250, L = sm ? 80 : 74, T = 16, R = sm ? 96 : 128, B = 36, w = W - L - R, hh = H - T - B, A = SP.avslojande, all = [];
    serier.forEach(function (s) { s.v.forEach(function (x) { all.push(x); }); });
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (typ === 'lev') { var m = Math.max(Math.abs(lo), Math.abs(hi), 10) * 1.1; lo = -m; hi = m; } else { var pad = Math.max(4, (hi - lo) * 0.12); lo -= pad; hi += pad; }
    function x(i) { return L + i / (SIM.VECKOR - 1) * w; } function y(v) { return T + hh - (v - lo) / (hi - lo) * hh; }
    var g = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" font-family="Helvetica, Arial, sans-serif" role="img" aria-label="' + esc(typ === 'lev' ? A.leveransFraga : A.formagaFraga) + '">';
    if (typ === 'lev') {
      g += '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="' + (y(0) - T) + '" fill="#e3ebfa"/><rect x="' + L + '" y="' + y(0) + '" width="' + w + '" height="' + (T + hh - y(0)) + '" fill="#fbe3da"/>';
      g += '<text x="' + (L - 8) + '" y="' + (T + 11) + '" font-size="' + fs + '" fill="#1e5fcc" font-weight="bold" text-anchor="end">' + esc(A.fore) + '</text><text x="' + (L - 8) + '" y="' + (T + hh - 2) + '" font-size="' + fs + '" fill="#d1431d" font-weight="bold" text-anchor="end">' + esc(A.efter) + '</text>';
      g += '<line x1="' + L + '" y1="' + y(0) + '" x2="' + (L + w) + '" y2="' + y(0) + '" stroke="#5c5c5c" stroke-dasharray="3 3"/><text x="' + (L - 8) + '" y="' + (y(0) + 4) + '" font-size="' + fs + '" fill="#5c5c5c" text-anchor="end">' + esc(A.ifas) + '</text>';
    } else {
      g += '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="' + hh + '" fill="#fff"/>';
      var s0 = serier[0].v0;
      if (s0 != null) g += '<line x1="' + L + '" y1="' + y(s0) + '" x2="' + (L + w) + '" y2="' + y(s0) + '" stroke="#5c5c5c" stroke-dasharray="3 3"/><text x="' + (L - 8) + '" y="' + (y(s0) + 4) + '" font-size="' + fs + '" fill="#5c5c5c" text-anchor="end">' + esc(A.start) + '</text>';
      g += '<text x="' + (L - 8) + '" y="' + (T + 11) + '" font-size="' + fs + '" fill="#1e5fcc" text-anchor="end" font-weight="bold">' + esc(A.starkare) + '</text><text x="' + (L - 8) + '" y="' + (T + hh - 2) + '" font-size="' + fs + '" fill="#d1431d" text-anchor="end" font-weight="bold">' + esc(A.svagare) + '</text>';
    }
    g += '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="' + hh + '" fill="none" stroke="#dcdcd8"/>';
    for (var i = 0; i < SIM.VECKOR; i++) g += '<text x="' + x(i) + '" y="' + (T + hh + 16) + '" font-size="' + fs + '" fill="#5c5c5c" text-anchor="middle">' + (i + 1) + '</text>';
    g += '<text x="' + (L + w / 2) + '" y="' + (H - 2) + '" font-size="' + fs + '" fill="#5c5c5c" text-anchor="middle">' + esc(A.vecka) + '</text>';
    serier.slice().reverse().forEach(function (s) {
      g += '<polyline points="' + s.v.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ') + '" fill="none" stroke="' + s.farg + '" stroke-width="' + (s.tjock ? 4.5 : 2) + '"' + (s.streck ? ' stroke-dasharray="' + s.streck + '" stroke-opacity=".75"' : '') + ' stroke-linejoin="round"/>';
      if (s.tjock) s.v.forEach(function (v, i) { g += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4" fill="' + s.farg + '"/>'; });
    });
    /* Svackan: den svagaste veckan på er väg medan ni lade tid på förbättring. */
    if (typ === 'lev' && serier[0].svacka != null) { var sv = serier[0].svacka, vy = y(serier[0].v[sv]); g += '<circle cx="' + x(sv) + '" cy="' + vy + '" r="10" fill="none" stroke="#141414" stroke-width="1.5"/><text x="' + x(sv) + '" y="' + (vy + 24) + '" font-size="' + fs + '" font-weight="bold" fill="#141414" text-anchor="middle">' + esc(A.svacka) + '</text>'; }
    /* Namn vid linjernas slut, med avstånd så att de inte krockar. */
    var ends = serier.map(function (s) { return { s: s, y: y(s.v[s.v.length - 1]) }; }).sort(function (a, b) { return a.y - b.y; });
    for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < fs + 4) ends[k].y = ends[k - 1].y + fs + 4;
    ends.forEach(function (e) { g += '<text x="' + (L + w + 10) + '" y="' + (e.y + 4) + '" font-size="' + (e.s.tjock ? fs + 2 : fs) + '" font-weight="' + (e.s.tjock ? 'bold' : 'normal') + '" fill="' + e.s.farg + '">' + esc(e.s.kort) + '</text>'; });
    return g + '</svg>';
  }
  function spelSims() { var ax = spelAxel(), o = { hogtTryck: hogtTryck() }; return { er: spelSim(), lev: SIM.referens(ax, 'leverans', SP.handelser, o), sk: SIM.referens(ax, 'skyddad', SP.handelser, o) }; }
  function spelSerier(falt) {
    var A = SP.avslojande, S = spelSims(), b = spel().beslut;
    function v(sim) { return sim.rec.map(function (r) { return r[falt]; }); }
    var er = { namn: A.erVag, kort: A.erKort, v: v(S.er), farg: '#141414', tjock: true, v0: S.er.startF };
    if (falt === 'gap') { var sv = null; S.er.rec.forEach(function (r, i) { if ((b[i] && b[i].t >= 4) && r.gap < -5 && (sv === null || r.gap < S.er.rec[sv].gap)) sv = i; }); er.svacka = sv; }
    return [er, { namn: A.leveransForst, kort: A.levKort, v: v(S.lev), farg: '#d1431d', streck: '6 4' }, { namn: A.skyddad, kort: A.skyddKort, v: v(S.sk), farg: '#1e5fcc', streck: '6 4' }];
  }
  /* Svaret på diagrammets fråga, i ord. */
  function spelSvar(typ) {
    var A = SP.avslojande, S = spelSims(), n = SIM.VECKOR - 1;
    if (typ === 'F') {
      var f = S.er.rec[n].F, d = f - S.er.startF, lage = d >= 8 ? A.svarStarkare : d <= -3 ? A.svarSvagare : A.svarSom;
      var dl = Math.abs(f - S.lev.rec[n].F), ds = Math.abs(f - S.sk.rec[n].F);
      return fill(A.svarFormaga, { lage: lage, narmast: ds < dl ? A.skyddKort : A.levKort });
    }
    var sv = spelSerier('gap')[0].svacka;
    return fill(A.svarLeverans, { lage: lc(SP.leverans.nivaer[SIM.leveransNiva(S.er.rec[n].gap)]) }) + (sv != null ? ' ' + fill(A.svarSvacka, { v: sv + 1 }) : '');
  }
  function spelDiagram() {
    var A = SP.avslojande;
    return '<div class="card tight chartcard spel-chart"><h4 class="chart-q">' + esc(A.formagaFraga) + '</h4><p class="chart-a">' + esc(spelSvar('F')) + '</p><div class="chart">' + spelKurva(spelSerier('F'), 'F') + '</div></div>' +
      '<div class="card tight chartcard spel-chart"><h4 class="chart-q">' + esc(A.leveransFraga) + '</h4><p class="chart-a">' + esc(spelSvar('lev')) + '</p><div class="chart">' + spelKurva(spelSerier('gap'), 'lev') + '</div></div>' + spelLegend();
  }
  function spelLegend() {
    var A = SP.avslojande;
    return '<p class="small muted chart-key"><b>' + esc(A.levKort) + ':</b> ' + esc(A.leveransForst) + '. <b>' + esc(A.skyddKort) + ':</b> ' + esc(A.skyddad) + '. ' + esc(A.formNot) + '</p>';
  }

  /* ---------- start: välj axel och tryck ---------- */
  function rubrik() { return '<div class="eyebrow">' + esc(F.eyebrow) + '</div><h1>' + esc(SP.namn) + '</h1><p class="lead">' + esc(SP.undertitel) + '</p>'; }
  function renderStart() {
    var v = state.val, h = rubrik() + '<p>' + esc(F.ingress) + '</p>';
    h += '<div class="note about-note"><b>Om ' + esc(SP.namn) + '.</b> ' + esc(SP.om) + ' <a href="../begrepp/#' + 'formagefallan" target="_blank" rel="noopener">Begrepp</a></div>';
    h += SP.intro.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    h += '<div class="card"><h3 style="margin-top:0">' + esc(F.axelRubrik) + '</h3><p class="small muted">' + esc(F.axelText) + '</p>' +
      seg('data-ax', function (k) { return AX[k]; }, AX.map(axelNamn), v.axel);
    if (v.axel) h += '<p class="small" style="margin:6px 0 0"><b>' + esc(F.axelForklaring[v.axel]) + '</b> ' + esc(SP.axlar[v.axel].text) + '</p>';
    h += '<h3>' + esc(F.tryckRubrik) + '</h3><p class="small muted">' + esc(F.tryckText) + '</p>' + seg('data-tryck', function (k) { return k; }, F.tryckVal, v.tryck ? 1 : 0) + '</div>';
    h += '<p class="note small">' + esc(SP.varning) + '</p>';
    h += '<div class="actions"><button class="btn" data-act="start"' + (v.axel ? '' : ' disabled') + '>' + esc(SP.starta) + ' →</button></div>';
    return h + rundorHTML();
  }
  /* ---------- en runda pågår ---------- */
  function renderRunda() {
    var h = '<div class="eyebrow">' + esc(SP.namn) + ' · ' + esc(axelNamn(G.axel)) + ', ' + esc(F.tryckOrd[G.tryck ? 'hog' : 'lag']) + ' tryck</div>';
    h += renderSpelVecka();
    return h + '<div class="actions"><button class="btn quiet" data-act="avbryt">' + esc(F.avbryt) + '</button></div>';
  }
  /* ---------- efter vecka 8 ---------- */
  function slutHTML(sparad) {
    var A = SP.avslojande, Mo = SP.monster, mo = spelMonster(), hy = spelHypotes();
    var h = '<div class="card summary"><div class="eyebrow">' + esc(Mo.rubrik) + '</div><p style="font-weight:600">' + esc(Mo[mo[0]]) + '</p>' + mo.slice(1).map(function (k) { return '<p class="small">' + esc(Mo[k]) + '</p>'; }).join('') + '</div>';
    h += '<h3>' + esc(A.rubrik) + '</h3>' + spelDiagram();
    h += '<div class="card next"><div class="eyebrow">' + esc(SP.hypotes.rubrik) + '</div><p style="margin-bottom:6px"><b>Om vi</b> ' + esc(hy.om) + ' <b>så tror vi att</b> ' + esc(hy.tror) + '.</p><p class="small muted" style="margin:0">' + esc(SP.hypotes.text) + '</p>' +
      (sparad ? '' : '<div class="actions" style="margin-top:10px"><button class="btn ghost" data-act="kopiera">' + esc(F.kopiera) + '</button></div>') + '</div>';
    h += '<h3>' + esc(SP.samtal.rubrik) + '</h3><p class="small muted">' + esc(SP.samtal.text.replace(/; svaren kommer med i rapporten\./, '.')) + '</p><div class="card">' +
      SP.samtal.fragor.map(function (q, i) { return '<label class="field"><span>' + esc(q) + '</span><textarea rows="2" data-samtal="' + i + '"' + (sparad ? ' readonly' : '') + '>' + esc(G.samtal[i] || '') + '</textarea></label>'; }).join('') + '</div>';
    return h;
  }
  function renderSlut() {
    var h = '<div class="eyebrow">' + esc(SP.namn) + ' · ' + esc(fill(F.runda, { n: state.rundor.length })) + ' · ' + esc(axelNamn(G.axel)) + ', ' + esc(F.tryckOrd[G.tryck ? 'hog' : 'lag']) + ' tryck</div><h1>' + esc(SP.namn) + '</h1>';
    h += slutHTML(false);
    h += '<div class="actions"><button class="btn" data-act="igen">' + esc(F.igenSamma) + '</button><button class="btn ghost" data-act="ny">' + esc(F.nyAxel) + '</button></div>';
    h += '<div class="card tight"><h3 style="margin-top:0">' + esc(F.tillShiftRubrik) + '</h3><p class="small">' + esc(F.tillShiftText) + '</p><a class="btn ghost" href="../shift/">' + esc(F.tillShift) + ' →</a></div>';
    return h + rundorHTML();
  }
  /* ---------- tidigare rundor ---------- */
  function rundorHTML() {
    var R = state.rundor; if (!R.length) return '';
    var h = '<h2 class="section">' + esc(F.rundorRubrik) + '</h2><p class="small muted">' + esc(F.rundorText) + '</p>';
    for (var i = R.length - 1; i >= 0; i--) {
      var r = R[i], spar = G; G = r;
      var mo = spelMonster();
      h += '<div class="card tight ff-runda"><div class="eyebrow">' + esc(fill(F.runda, { n: i + 1 })) + '</div><p class="small muted" style="margin:0 0 4px">' + esc(fill(F.rundaRad, { datum: r.datum, axel: axelNamn(r.axel), tryck: F.tryckOrd[r.tryck ? 'hog' : 'lag'] })) + '</p><p style="margin:0 0 4px;font-weight:600">' + esc(SP.monster[mo[0]]) + '</p><p class="small" style="margin:0">' + esc(hypotesText()) + '</p>' +
        '<button class="btn quiet small-btn" data-visa="' + i + '">' + esc(visa[i] ? F.dolj : F.visa) + '</button>' + (visa[i] ? '<div class="ff-detalj">' + slutHTML(true) + '</div>' : '') + '</div>';
      G = spar;
    }
    return h + '<div class="actions"><button class="btn quiet" data-act="rensa">' + esc(F.rensa) + '</button></div>';
  }

  function render() {
    var a = state.aktuell;
    if (a && a.status === 'pagar') { G = a; app.innerHTML = renderRunda(); }
    else if (a && a.status === 'klar') { G = a; app.innerHTML = renderSlut(); }
    else { G = null; app.innerHTML = renderStart(); }
  }
  function rerender() { var y = window.scrollY; render(); window.scrollTo(0, y); }
  function ny(axel, tryck) { state.aktuell = { status: 'pagar', axel: axel, tryck: !!tryck, beslut: [], val: { t: 0, gen: false, vid: false, kort: null }, samtal: ['', '', '', ''], datum: idag() }; save(); render(); window.scrollTo(0, 0); }

  app.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || t.disabled) return;
    var d = function (k) { return t.getAttribute(k); }, act = d('data-act');
    if (t.hasAttribute('data-ax')) { state.val.axel = d('data-ax'); save(); rerender(); return; }
    if (t.hasAttribute('data-tryck')) { state.val.tryck = d('data-tryck') === '1'; save(); rerender(); return; }
    if (act === 'start') { if (state.val.axel) ny(state.val.axel, state.val.tryck); return; }
    if (t.hasAttribute('data-spt')) { G.val.t = +d('data-spt'); save(); rerender(); return; }
    if (t.hasAttribute('data-spgen')) { G.val.gen = d('data-spgen') === '1'; save(); rerender(); return; }
    if (t.hasAttribute('data-spvid')) { G.val.vid = d('data-spvid') === '1'; save(); rerender(); return; }
    if (t.hasAttribute('data-spkort')) { G.val.kort = d('data-spkort') || null; save(); rerender(); return; }
    if (act === 'spelkor') {
      var g = state.aktuell, v = g.val; g.beslut.push({ t: v.t, gen: v.gen, vid: v.vid, kort: v.kort });
      g.val = { t: v.t, gen: v.gen, vid: v.vid, kort: null };
      if (g.beslut.length >= SIM.VECKOR) { g.status = 'klar'; state.rundor.push({ datum: g.datum, axel: g.axel, tryck: g.tryck, beslut: g.beslut.slice(), samtal: g.samtal }); }
      save(); render(); window.scrollTo(0, 0); return;
    }
    if (act === 'avbryt') { if (window.confirm(F.avbrytFraga)) { state.aktuell = null; save(); render(); window.scrollTo(0, 0); } return; }
    if (act === 'igen') { ny(state.aktuell.axel, state.aktuell.tryck); return; }
    if (act === 'ny') { state.aktuell = null; save(); render(); window.scrollTo(0, 0); return; }
    if (act === 'kopiera') { var txt = hypotesText(); if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast(F.kopierad); }, function () { toast(txt); }); else toast(txt); return; }
    if (t.hasAttribute('data-visa')) { var i = +d('data-visa'); visa[i] = !visa[i]; rerender(); return; }
    if (act === 'rensa') { if (window.confirm(F.rensaFraga)) { state.rundor = []; if (state.aktuell && state.aktuell.status === 'klar') state.aktuell = null; visa = {}; save(); render(); } return; }
  });
  app.addEventListener('input', function (e) {
    var t = e.target; if (!t.hasAttribute('data-samtal') || !state.aktuell) return;
    var i = +t.getAttribute('data-samtal'); state.aktuell.samtal[i] = t.value;
    var R = state.rundor; if (state.aktuell.status === 'klar' && R.length) R[R.length - 1].samtal = state.aktuell.samtal;
    save();
  });
  document.getElementById('brand').addEventListener('click', function (e) { e.preventDefault(); if (state.aktuell && state.aktuell.status === 'klar') { state.aktuell = null; save(); } render(); window.scrollTo(0, 0); });
  render();
  document.getElementById('footer').innerHTML = '<span class="maker"><img src="../img/mickla.png" alt="Mickla" width="22" height="22">' + esc(F.upphov) + '</span><span>' + esc(F.verktyg) + ' · ' + esc(F.version) + '</span>';
})();
