/* itx: slab staircase under the tax computation, WhatsApp / copy summary, Income-tax Act PDF card */
(function () {
  var R = document.getElementById('itc'); if (!R || !window.ITC) return;
  var $ = function (s, c) { return (c || R).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || R).querySelectorAll(s)); };
  var RS = '\u20b9', PAGE = 'https://veeranjaneyulugogasani.blogspot.com/p/payroll-income-tax-calculator-india.html';
  var ACT_VIEW = 'https://github.com/Veera-Gogasani/Veera-Gogasani/blob/main/docs/Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf';
  var ACT_DL = 'https://github.com/Veera-Gogasani/Veera-Gogasani/raw/main/docs/Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf';
  function inr(x) { return RS + Math.round(x).toLocaleString('en-IN'); }
  function lakh(x) { var l = x / 100000; return (l % 1 ? l.toFixed(1) : l.toFixed(0)) + ' L'; }
  function sk(x) { var v; if (x >= 100000) { v = (x / 100000).toFixed(2).replace(/\.?0+$/, ''); return RS + v + 'L'; } v = (x / 1000).toFixed(1).replace(/\.0$/, ''); return RS + v + 'K'; }
  function num(t) { return +(String(t || '').replace(/[^0-9.]/g, '')) || 0; }
  function oldSlabs(age) { if (age === '80') return [[500000, 0], [1000000, 0.20], [Infinity, 0.30]]; var b = age === '60' ? 300000 : 250000; return [[b, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]]; }
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zm0-21.6C5.5.2.2 5.5.2 12c0 2.1.5 4.1 1.6 5.9L.1 23.9l6.2-1.6c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.8-5.3 11.8-11.8S18.5.2 12 .2z"/></svg>';
  var CP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>';

  /* ---------- slab staircases for both regimes (replaces the annual tax comparison bars) ---------- */
  var view = null; /* regime shown on small screens; defaults to the regime selected in input 1 */
  function selReg() { var b = $('[data-seg="regime"] button.on'); return b ? b.getAttribute('data-v') : 'new'; }
  function panel(rg, ti, age, best, sel) {
    var slabs = rg === 'new' ? ITC.RULES.newSlabs : oldSlabs(age), T = ITC.taxOn(ti, rg, age);
    var maxRate = 0.30, prev = 0, cols = '', labs = '', top = 0;
    slabs.forEach(function (s, i) {
      var cap = s[0], rate = s[1], used = Math.max(0, Math.min(ti, cap) - prev);
      var frac = cap === Infinity ? (used > 0 ? 1 : 0) : used / (cap - prev), st = frac >= 1 ? 'full' : frac > 0 ? 'part' : 'none';
      if (used > 0) top = i;
      var h = 12 + rate / maxRate * 150, fill = st === 'full' ? 100 : st === 'part' ? Math.max(6, frac * 100) : 0;
      cols += '<div class="itx-c ' + st + '" data-i="' + i + '"><div class="itx-rt">' + Math.round(rate * 100) + '%</div><div class="itx-b" style="height:' + h.toFixed(0) + 'px">' + (fill ? '<div class="itx-f" style="height:' + fill.toFixed(1) + '%"></div>' : '') + '</div></div>';
      labs += '<div>' + (cap === Infinity ? lakh(prev) + '+' : (prev ? lakh(prev).replace(' L', '') : '0') + '\u2013' + lakh(cap)) + '<b>' + (used > 0 && rate > 0 ? '<span class="fl">' + inr(used * rate) + '</span><span class="sk">' + sk(used * rate) + '</span>' : '\u2013') + '</b></div>';
      prev = cap;
    });
    cols = cols.replace('data-i="' + top + '"', 'data-i="' + top + '" data-cur="1"');
    var topRate = ti > 0 ? Math.round(slabs[top][1] * 100) : 0, nm = rg === 'new' ? 'New regime' : 'Old regime';
    var parts = 'Slab tax ' + inr(T.slabTax) + (T.rebate ? ' \u2212 rebate ' + inr(T.rebate) : '') + (T.marginal ? ' \u2212 marginal relief ' + inr(T.marginal) : '') + (T.surcharge ? ' + surcharge ' + inr(T.surcharge) : '') + ' + cess ' + inr(T.cess);
    return '<div class="itx-p' + (best === rg ? ' best' : '') + '" data-rg="' + rg + '" role="img" aria-label="' + nm + ' slab staircase: taxable income ' + inr(ti) + ' reaches the ' + topRate + '% slab; total tax ' + inr(T.total) + '">' +
      '<div class="itx-ph"><div><b>' + nm + '</b>' + (best === rg ? '<span class="itx-bd lo">\u2713 Lower tax</span>' : '') + (sel === rg ? '<span class="itx-bd">Your selection</span>' : '') + '</div><div class="itx-tt">' + inr(T.total) + '<small>a year</small></div></div>' +
      '<div class="itx-sc"><div class="itx-row">' + cols + '</div><div class="itx-lb">' + labs + '</div></div>' +
      '<p class="itx-note">Taxable ' + inr(ti) + ' reaches the <b>' + topRate + '% slab</b>. ' + parts + ' = <b>' + inr(T.total) + '</b>.</p></div>';
  }
  function stair() {
    var box = document.getElementById('itc-cmp'); if (!box) return;
    var vc = $('.vchart', box); if (!vc || $('.itx-st', box)) return;
    var regs = $$('.cmp .reg', box); if (regs.length < 2) return;
    var tiOf = function (r) { var dd = r.querySelector('dl dd'); return dd ? num(dd.textContent) : 0; };
    var age = ($('[data-seg="age"] button.on') || { getAttribute: function () { return 'below'; } }).getAttribute('data-v');
    var tn = tiOf(regs[0]), to = tiOf(regs[1]), Tn = ITC.taxOn(tn, 'new', age), To = ITC.taxOn(to, 'old', age);
    var best = Tn.total < To.total ? 'new' : To.total < Tn.total ? 'old' : null, sel = selReg(), diff = Math.abs(Tn.total - To.total);
    if (!view) view = sel;
    var el = document.createElement('div'); el.className = 'itx-st';
    el.innerHTML = '<div class="itx-sh"><b>Slab staircase \u2013 new vs old regime</b><span>Bar height = slab rate \u00b7 <i>fill = your income in that slab</i></span></div>' +
      '<div class="itx-tg noprint" role="tablist" aria-label="Show regime"><button type="button" role="tab" data-itxv="new">New regime</button><button type="button" role="tab" data-itxv="old">Old regime</button></div>' +
      '<div class="itx-dual">' + panel('new', tn, age, best, sel) + panel('old', to, age, best, sel) + '</div>' +
      '<div class="itx-lg"><span><i style="background:#0E9384"></i>Slab fully used</span><span><i style="background:#C9A24B"></i>Slab partly used</span><span><i style="background:#EEF2F7;border:1px solid #DDE4EE"></i>Not reached</span>' + (best ? '<em>\u2605 ' + (best === 'new' ? 'New' : 'Old') + ' regime saves ' + inr(diff) + ' a year</em>' : '<em>Same tax in both regimes</em>') + '</div>';
    vc.parentNode.replaceChild(el, vc); setView(view);
  }
  function setView(v) {
    view = v; var st = $('#itc-cmp .itx-st'); if (!st) return;
    $$('.itx-p', st).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-rg') === v); });
    $$('[data-itxv]', st).forEach(function (b) { var on = b.getAttribute('data-itxv') === v; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
  }
  R.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-itxv]'); if (b) { setView(b.getAttribute('data-itxv')); return; }
    var rb = e.target.closest && e.target.closest('[data-seg="regime"] button'); if (rb) view = rb.getAttribute('data-v');
  }, true);

  /* ---------- share summary ---------- */
  function kv(cls) { var e = $('.kpi.' + cls + ' .kv'); return e ? e.textContent.trim() : ''; }
  function strip(label) { var out = ''; $$('.kstrip > div').forEach(function (d) { var s = d.querySelector('span'), b = d.querySelector('b'); if (s && b && s.textContent.trim().indexOf(label) === 0) out = b.textContent.trim(); }); return out; }
  function summary() {
    if (!$('.kpi.k4')) return '';
    var rgEl = $('.kpi.k4 .kc b'), rg = rgEl ? rgEl.textContent.trim() : '', ty = ($('[data-ty]') || {}).textContent || '';
    var mini = $$('a.mini > span').map(function (s) { return [s.querySelector('i').textContent.trim(), s.querySelector('b').textContent.trim()]; });
    var best = $('a.mini em'), L = [];
    L.push('*Income tax estimate \u2013 Tax Year ' + ty.trim() + '*');
    L.push('Regime: ' + rg);
    var g = strip('Annual gross salary'); if (g) L.push('Annual gross salary: ' + g);
    var t = strip('Taxable income'); if (t) L.push('Taxable income: ' + t);
    L.push('Total tax: *' + kv('k4') + '* (TDS ' + kv('k3') + ' a month)');
    L.push('Effective tax rate: ' + kv('k2'));
    L.push('Monthly take-home: ' + kv('k1'));
    if (mini.length === 2) L.push(mini[0][0] + ' ' + mini[0][1] + ' vs ' + mini[1][0] + ' ' + mini[1][1] + (best ? ' \u2013 ' + best.textContent.replace(/[\u2605\u2192]/g, '').trim() : ''));
    L.push('');
    L.push('Estimate only. Name and PAN are not shared.');
    L.push('Calculate yours: ' + PAGE);
    return L.join('\n');
  }
  function shareBar() {
    return '<div class="itx-share noprint"><p>Share a summary of this calculation. Your name and PAN are never included.</p>' +
      '<button class="btn wa" type="button" data-itx="wa">' + WA + 'Share on WhatsApp</button><button class="btn cp" type="button" data-itx="copy">' + CP + 'Copy summary</button><span class="itx-ok" aria-live="polite"></span></div>';
  }
  function addShare() {
    var acts = $('.hero .acts'); if (acts && !$('[data-itx="wa"]', acts)) acts.insertAdjacentHTML('beforeend', '<button class="btn wa" type="button" data-itx="wa">' + WA + 'Share on WhatsApp</button>');
    var pc = document.getElementById('itc-pdfcard'); if (pc && !$('.itx-share', pc)) pc.insertAdjacentHTML('beforeend', shareBar());
  }
  R.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-itx]'); if (!b) return;
    var s = summary(), ok = b.parentNode.querySelector('.itx-ok');
    if (!s) { if (ok) ok.textContent = 'Enter your salary first.'; return; }
    if (b.getAttribute('data-itx') === 'wa') { window.open('https://wa.me/?text=' + encodeURIComponent(s), '_blank', 'noopener'); return; }
    var done = function () { if (ok) { ok.textContent = 'Summary copied \u2713'; setTimeout(function () { ok.textContent = ''; }, 2500); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () { fallback(s); done(); }); else { fallback(s); done(); }
  });
  function fallback(s) { var t = document.createElement('textarea'); t.value = s; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (x) {} t.remove(); }

  /* ---------- Income-tax Act PDF card ---------- */
  function addAct() {
    if ($('.itx-act')) return; var pc = document.getElementById('itc-pdfcard'); if (!pc) return;
    var s = document.createElement('section'); s.className = 'card noprint itx-act'; s.id = 'itc-act';
    s.innerHTML = '<span class="itx-ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5M8 7h8M8 11h6"/></svg></span>' +
      '<div class="itx-at"><div class="h2">Income-tax Act, 2025 \u2013 full text</div><p>As amended by the Finance Act, 2026 \u00b7 in force from 1 April 2026 \u00b7 686 pages \u00b7 PDF, 3.3 MB</p></div>' +
      '<div class="itx-ab"><a class="btn" href="#act-reader" data-pv-open="1" role="button">Read online</a><a class="btn pri" href="' + ACT_DL + '" data-pv-dl="1" rel="noopener">Download PDF</a></div>';
    pc.parentNode.insertBefore(s, pc.nextSibling);
    s.addEventListener('click', function (e) { var o = e.target.closest('[data-pv-open]'), d = e.target.closest('[data-pv-dl]'); if (o) { e.preventDefault(); pvOpen(true); } else if (d) { e.preventDefault(); pvDownload(d); } });
  }

  /* ---------- tax table: tax at every Rs 1 lakh of taxable income ---------- */
  var ageNow = function () { var b = $('[data-seg="age"] button.on'); return b ? b.getAttribute('data-v') : 'below'; };
  var showAll = false;
  function ttab() {
    var card = document.getElementById('itc-ttab');
    if (!card) { var gd = document.getElementById('itc-guide'); if (!gd) return; card = document.createElement('div'); card.className = 'card'; card.id = 'itc-ttab'; gd.insertBefore(card, gd.firstChild);
      card.innerHTML = '<div class="h2">Tax table \u2013 Tax Year 2026\u201327</div><p class="sub">Total tax (incl. rebate, surcharge with marginal relief and 4% cess) for every \u20b91 lakh of <b>taxable income</b>, i.e. after deductions. Tap a row to copy it.</p>' +
        '<div class="itx-tk"><div><b>\u20b912 lakh</b><span>Nil tax up to this taxable income (new regime)</span></div><div><b>\u20b95 lakh</b><span>Nil tax up to this in the old regime</span></div><div><b>30%</b><span>Top slab \u2013 above \u20b924 lakh (new) / \u20b910 lakh (old)</span></div><div><b>4% cess</b><span>On tax plus surcharge, in both regimes</span></div></div><div class="itx-tf noprint"><label for="itx-find">Find your taxable income</label><input id="itx-find" type="text" inputmode="decimal" placeholder="e.g. 2500000 or 25" autocomplete="off"><span class="itx-fh" aria-live="polite"></span></div><div class="tw itx-tw"><table class="gt itx-tt"><thead><tr><th>Taxable income</th><th class="r">New regime</th><th class="r">Old regime</th><th class="r">Which saves</th><th class="r">Monthly tax</th></tr></thead><tbody></tbody></table></div><div class="itx-more noprint"><button class="btn" type="button" data-itx="ttmore">Show all up to \u20b91 crore</button></div><p class="itx-ok itx-ttok" aria-live="polite"></p>'; }
    var age = ageNow(), rows = [], mine = 0, tiEl = $('#itc-cmp .cmp .reg dl dd'); if (tiEl) mine = num(tiEl.textContent);
    for (var l = 1; l <= 100; l++) rows.push(l * 100000);
    if (mine > 0 && rows.indexOf(mine) < 0) { rows.push(mine); rows.sort(function (a, b) { return a - b; }); }
    var maxT = 1; rows.forEach(function (ti) { if (ti > 3000000 && !showAll && ti !== mine) return; maxT = Math.max(maxT, ITC.taxOn(ti, 'old', age).total, ITC.taxOn(ti, 'new', age).total); });
    var band = function (t, cls) { return '<tr class="itx-band ' + cls + '"><td colspan="5">' + t + '</td></tr>'; }, h = '', b1 = 0, b2 = 0, b3 = 0;
    rows.forEach(function (ti) {
      var N = ITC.taxOn(ti, 'new', age), O = ITC.taxOn(ti, 'old', age), n = N.total, o = O.total, d = o - n, far = ti > 3000000 && ti !== mine && !showAll;
      if (!far) {
        if (!b1 && ti <= 1200000) { b1 = 1; h += band('\u2713 Nil tax under the new regime up to \u20b912,00,000 \u2013 Sec 156 rebate (formerly 87A)', 'z'); }
        if (!b2 && ti > 1200000) { b2 = 1; h += band('Slab tax applies \u2013 marginal relief keeps tax low just above \u20b912,00,000', 's'); }
        if (!b3 && ti > 5000000) { b3 = 1; h += band('Surcharge zone \u2013 10% above \u20b950 lakh, 15% above \u20b91 crore (with marginal relief)', 'c'); }
      }
      var top = function (T) { var r = T.rows.length ? T.rows[T.rows.length - 1].rate : 0; return Math.round(r * 100); };
      var cell = function (T, lo, cls) { return '<td class="r' + (lo ? ' lo' : '') + '"><span class="itx-dv"><b>' + inr(T.total) + '</b><small>' + (T.taxable ? (T.total / T.taxable * 100).toFixed(1) : '0.0') + '% eff. \u00b7 ' + top(T) + '% slab</small></span><i class="itx-db ' + cls + '" style="width:' + (T.total / maxT * 100).toFixed(1) + '%"></i></td>'; };
      h += '<tr data-ti="' + ti + '" tabindex="0"' + (ti === mine ? ' class="mine"' : '') + (far ? ' hidden' : '') + '><td><b>' + inr(ti) + '</b>' + (ti === mine ? '<small>your taxable income (new regime)</small>' : '<small>' + lakh(ti) + '</small>') + '</td>' + cell(N, d > 0, 'n') + cell(O, d < 0, 'o') + '<td class="r">' + (d === 0 ? '<span class="itx-eq">Same</span>' : '<span class="itx-sv ' + (d > 0 ? 'n' : 'o') + '">' + (d > 0 ? 'New' : 'Old') + ' saves ' + inr(Math.abs(d)) + '</span>') + '</td><td class="r itx-mo2">' + inr(n / 12) + '<small>a month (new)</small></td></tr>';
    });
    $('tbody', card).innerHTML = h; var vis = $$('thead th', card).filter(function (th) { return getComputedStyle(th).display !== 'none'; }).length || 5; $$('tr.itx-band td', card).forEach(function (td) { td.colSpan = vis; }); var mb = $('.itx-more', card); if (mb) mb.hidden = showAll;
  }
  function ttLine(tr) { var ti = +tr.getAttribute('data-ti'), age = ageNow(), n = ITC.taxOn(ti, 'new', age).total, o = ITC.taxOn(ti, 'old', age).total; return 'Taxable income ' + inr(ti) + ' \u2192 tax ' + inr(n) + ' (new regime) \u00b7 ' + inr(o) + ' (old regime), Tax Year 2026\u201327 \u2013 ' + PAGE; }
  function copyText(s, ok, lab) { var done = function () { if (ok) { ok.textContent = 'Copied \u2713 ' + (lab || s.split(' \u2013 ')[0]); setTimeout(function () { ok.textContent = ''; }, 3000); } }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () { fallback(s); done(); }); else { fallback(s); done(); } }
  R.addEventListener('click', function (e) {
    var tr = e.target.closest && e.target.closest('#itc-ttab tbody tr[data-ti]'); if (tr) { $$('#itc-ttab tr.sel').forEach(function (x) { x.classList.remove('sel'); }); tr.classList.add('sel'); copyText(ttLine(tr), $('#itc-ttab .itx-ttok')); return; }
    var m = e.target.closest && e.target.closest('[data-itx="ttmore"]'); if (m) { showAll = true; ttab(); }
  });
  R.addEventListener('keydown', function (e) { var tr = e.target.closest && e.target.closest('#itc-ttab tbody tr[data-ti]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tr.click(); } });
  R.addEventListener('input', function (e) {
    if (e.target.id !== 'itx-find') return; var raw = e.target.value.trim().toLowerCase(), v = parseFloat(raw.replace(/[^0-9.]/g, '')), hint = $('#itc-ttab .itx-fh');
    if (!v) { hint.textContent = ''; return; }
    if (/cr/.test(raw)) v *= 1e7; else if (/l|lakh|lac/.test(raw) || v <= 100) v *= 1e5;
    var near = Math.max(100000, Math.min(1e7, Math.round(v / 100000) * 100000));
    if (near > 3000000 && !showAll) { showAll = true; ttab(); }
    var tr = $('#itc-ttab tr[data-ti="' + near + '"]'); if (!tr) return;
    $$('#itc-ttab tr.sel').forEach(function (x) { x.classList.remove('sel'); }); tr.classList.add('sel');
    var age = ageNow(); hint.textContent = inr(near) + ': new ' + inr(ITC.taxOn(near, 'new', age).total) + ' \u00b7 old ' + inr(ITC.taxOn(near, 'old', age).total);
    var tw = $('#itc-ttab .itx-tw'); tw.scrollTop = tr.offsetTop - tw.clientHeight / 2;
  });

  /* ---------- advance tax calculator (Sec 403-408, interest Sec 424 / 425) ---------- */
  var P = { rg: null, tax: null, tds: null, inst: [0, 0, 0, 0], date: '2027-07-31', edited: false };
  var DUE = [['15 Jun 2026', '15 June 2026', 0.15, 3, 0.12], ['15 Sep 2026', '15 September 2026', 0.45, 3, 0.36], ['15 Dec 2026', '15 December 2026', 0.75, 3, 0], ['15 Mar 2027', '15 March 2027', 1, 1, 0]];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function regTax(rg) { var regs = $$('#itc-cmp .cmp .reg .t'); return regs.length === 2 ? num(regs[rg === 'new' ? 0 : 1].textContent) : num(kv('k4')); }
  function fromCalc(rg) {
    var total = regTax(rg), extra = num(strip('Extra tax on other income'));
    return { tax: total, tds: Math.max(0, Math.min(total, total - extra)) };
  }
  function fmt(x) { return x ? Math.round(x).toLocaleString('en-IN') : ''; }
  function monthsTo(d) { var p = String(d || '').split('-'); if (p.length < 3) return 0; var y = +p[0], m = +p[1]; if (y < 2027 || (y === 2027 && m < 4)) return 0; return (y - 2027) * 12 + (m - 4) + 1; }
  function badge(cls, t) { return '<span class="itx-st-b ' + cls + '">' + t + '</span>'; }
  function planner() {
    var card = document.getElementById('itc-advtax'); if (!card) return;
    var box = $('.itx-pl', card);
    if (!box) {
      box = document.createElement('div'); box.className = 'itx-pl noprint'; var sub = $('.sub', card); card.insertBefore(box, sub ? sub.nextSibling : card.firstChild);
      box.innerHTML =
        '<div class="itx-plh"><div><b>Advance tax calculator</b><span>Auto-filled from your Calculator tab results \u2013 change any amount</span></div><div class="itx-rgt" role="group" aria-label="Regime"><button type="button" data-plrg="new">New regime</button><button type="button" data-plrg="old">Old regime</button></div></div>' +
        '<div class="itx-step"><i>1</i><b>Your tax and payments</b></div>' +
        '<div class="itx-pg"><label>Total tax for the year<input data-pl="tax" inputmode="numeric" type="text"></label><label>Less: TDS / TCS for the year<input data-pl="tds" inputmode="numeric" type="text"></label><label>Date you will pay the balance<input data-pl="date" type="date" min="2027-04-01" max="2030-03-31"><small>Sec 424 interest runs up to this date (e.g. when you file)</small></label></div>' +
        '<div class="itx-ig">' + DUE.map(function (d, i) { return '<label><span>Paid on or before <b>' + d[0] + '</b></span><input data-pi="' + i + '" inputmode="numeric" type="text" placeholder="0"></label>'; }).join('') + '</div>' +
        '<div class="itx-tiles"></div>' +
        '<div class="itx-pmsg"></div>' +
        '<div class="itx-body"><div class="itx-step"><i>2</i><b>Instalment schedule</b><span>Sec 408 (formerly 211)</span></div><div class="itx-tl"></div>' +
        '<div class="tw"><table class="gt itx-pt"><thead><tr><th>Instalment</th><th class="r">Cumulative due</th><th class="r">Paid (cumulative)</th><th class="r">Shortfall / excess</th><th>Status</th><th class="r">Sec 425 interest</th></tr></thead><tbody></tbody><tfoot></tfoot></table></div>' +
        '<div class="itx-step"><i>3</i><b>Interest under Sec 425 and Sec 424</b></div><div class="itx-ints"></div></div>' +
        '<details class="itx-law"><summary>Legal basis \u2013 Income-tax Act, 2025</summary><div class="tw"><table class="gt"><thead><tr><th>Section</th><th>Rule for Tax Year 2026\u201327</th></tr></thead><tbody>' +
        '<tr><td><b>Sec 403</b><small>formerly 207</small></td><td>Advance tax is payable on current income. A resident aged 60 or more with no business or professional income is not liable.</td></tr>' +
        '<tr><td><b>Sec 404</b><small>formerly 208</small></td><td>Payable only if the tax for the year is \u20b910,000 or more.</td></tr>' +
        '<tr><td><b>Sec 405</b><small>formerly 209</small></td><td>Advance tax = tax on estimated income minus TDS/TCS on that income.</td></tr>' +
        '<tr><td><b>Sec 408</b><small>formerly 211</small></td><td>15% by 15 June, 45% by 15 September, 75% by 15 December, 100% by 15 March. Presumptive-income cases pay 100% by 15 March. Anything paid by 31 March counts for the year.</td></tr>' +
        '<tr><td><b>Sec 425</b><small>formerly 234C</small></td><td>1% a month on the shortfall: 3 months for each of the first three instalments, 1 month for the last. No interest if 12% is paid by 15 June and 36% by 15 September. No interest on a shortfall caused by capital gains, lottery-type income, first-year business income or dividends, if the tax on them is paid in the remaining instalments.</td></tr>' +
        '<tr><td><b>Sec 424</b><small>formerly 234B</small></td><td>If advance tax paid is less than 90% of the assessed tax (tax less TDS/TCS), 1% a month or part of a month on the shortfall, from 1 April 2027 to the date the balance is paid or the tax is assessed.</td></tr>' +
        '</tbody></table></div></details>' +
        '<div class="itx-pa"><button class="btn" type="button" data-itx="plreset">Refill from calculator</button><button class="btn wa" type="button" data-itx="plwa">' + WA + 'Share plan on WhatsApp</button><button class="btn" type="button" data-itx="plcopy">' + CP + 'Copy plan</button><span class="itx-ok" aria-live="polite"></span></div>';
    }
    if (!P.rg) P.rg = selReg();
    if (!P.edited || P.tax === null) { var f = fromCalc(P.rg); P.tax = f.tax; P.tds = f.tds; }
    var ae = document.activeElement, set = function (sel, v) { var el = $(sel, box); if (el && el !== ae) el.value = v; };
    set('[data-pl="tax"]', Math.round(P.tax || 0).toLocaleString('en-IN')); set('[data-pl="tds"]', Math.round(P.tds || 0).toLocaleString('en-IN')); set('[data-pl="date"]', P.date);
    P.inst.forEach(function (v, i) { set('[data-pi="' + i + '"]', fmt(v)); });
    $$('[data-plrg]', box).forEach(function (b) { var on = b.getAttribute('data-plrg') === P.rg; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var net = Math.max(0, P.tax - P.tds), age = ageNow(), senior = age === '60' || age === '80', need = net >= 10000 && !senior;
    var cum = 0, i425 = 0, rows = '', tl = '', work = [];
    DUE.forEach(function (d, i) {
      cum += +P.inst[i] || 0; var req = net * d[2], diff = cum - req, safe = d[4] && cum >= net * d[4], short = Math.max(0, req - cum), intr = need && !safe ? Math.round(short * d[3] / 100) : 0;
      i425 += intr; if (intr) work.push([d[0], short, d[3], intr]);
      var st = diff >= 0 ? (diff > 0.5 ? badge('ex', '\u2191 Excess') : badge('ok', '\u2713 On track')) : safe ? badge('ok', '\u2713 Safe limit') : badge('sh', '\u26a0 Short');
      rows += '<tr><td><b>' + ['1st', '2nd', '3rd', '4th'][i] + ' \u00b7 ' + d[0] + '</b><small>' + Math.round(d[2] * 100) + '% cumulative</small></td><td class="r">' + inr(req) + '</td><td class="r">' + inr(cum) + '</td><td class="r ' + (diff < 0 ? 'neg' : 'pos') + '">' + (diff < 0 ? '(' + inr(-diff) + ')' : inr(diff)) + '</td><td>' + st + '</td><td class="r' + (intr ? ' due' : '') + '">' + (intr ? inr(intr) + '<small>' + d[3] + '% \u00d7 ' + inr(short) + '</small>' : '\u2013') + '</td></tr>';
      var pct = req ? Math.min(100, cum / req * 100) : 100;
      tl += '<div class="itx-ts ' + (diff >= 0 || safe ? 'ok' : 'sh') + '"><div class="itx-td"><b>' + d[0] + '</b><span>' + Math.round(d[2] * 100) + '%</span></div><div class="itx-tb"><i style="width:' + pct.toFixed(1) + '%"></i></div><div class="itx-tv">' + inr(cum) + ' <small>of ' + inr(req) + '</small></div></div>';
    });
    var paid = cum, assessed = net, base424 = need && paid < 0.9 * assessed ? assessed - paid : 0, mths = monthsTo(P.date), i424 = Math.round(base424 * mths / 100);
    var tiles = [['Tax for the year', inr(P.tax), ''], ['Less TDS / TCS', inr(P.tds), ''], ['Advance tax payable', inr(net), 'k'], ['Paid so far', inr(paid), paid >= net && net ? 'g' : ''], ['Interest Sec 425', inr(need ? i425 : 0), i425 && need ? 'r' : ''], ['Interest Sec 424', inr(need ? i424 : 0), i424 && need ? 'r' : ''], ['Total interest', inr(need ? i425 + i424 : 0), (i425 + i424) && need ? 'r k2' : 'k2']];
    $('.itx-tiles', box).innerHTML = tiles.map(function (t) { return '<div class="itx-ti ' + t[2] + '"><span>' + t[0] + '</span><b>' + t[1] + '</b></div>'; }).join('');
    var msg = $('.itx-pmsg', box);
    if (net < 10000) { msg.className = 'itx-pmsg good'; msg.innerHTML = '\u2713 <b>No advance tax needed.</b> Tax payable after TDS/TCS is ' + inr(net) + ', below \u20b910,000 (Sec 404). Pay any balance as self-assessment tax before filing your return.'; }
    else if (senior) { msg.className = 'itx-pmsg good'; msg.innerHTML = '\u2713 <b>Senior citizen:</b> a resident aged 60 or more with no business or professional income does not pay advance tax (Sec 403(3)). Pay ' + inr(net) + ' as self-assessment tax before filing. The schedule applies only if you have business income.'; }
    else if (i425 + i424 === 0 && paid >= net) { msg.className = 'itx-pmsg good'; msg.innerHTML = '\u2713 <b>All instalments paid on time.</b> No interest under Sec 424 or Sec 425.'; }
    else if (paid >= net) { msg.className = 'itx-pmsg'; msg.innerHTML = '\u2713 <b>Full advance tax paid</b>, but one or more instalments were late or short \u2013 interest under Sec 425 is <b>' + inr(i425) + '</b>. Pay it with your self-assessment tax before filing.'; }
    else { msg.className = 'itx-pmsg'; msg.innerHTML = 'Pay <b>' + inr(net) + '</b> in four instalments on the income tax portal (e-Pay Tax \u2192 Advance Tax): ' + DUE.map(function (d, i) { return '<b>' + inr(net * d[2] - (i ? net * DUE[i - 1][2] : 0)) + '</b> by ' + d[0]; }).join(', ') + '.'; }
    $('.itx-body', box).hidden = !need;
    $('.itx-tl', box).innerHTML = tl;
    $('tbody', box).innerHTML = rows;
    $('tfoot', box).innerHTML = '<tr><td><b>Total</b></td><td class="r"><b>' + inr(net) + '</b></td><td class="r"><b>' + inr(paid) + '</b></td><td class="r ' + (paid < net ? 'neg' : 'pos') + '"><b>' + (paid < net ? '(' + inr(net - paid) + ')' : inr(paid - net)) + '</b></td><td></td><td class="r"><b>' + inr(i425) + '</b></td></tr>';
    var c425 = '<div class="itx-ic"><div class="itx-ih"><span><b>Sec 425</b> \u2013 deferment of instalments</span><em>' + inr(i425) + '</em></div>' + (work.length ? '<ul>' + work.map(function (w) { return '<li><span>' + w[0] + '</span>' + w[2] + '% \u00d7 ' + inr(w[1]) + ' <b>' + inr(w[3]) + '</b></li>'; }).join('') + '</ul>' : '<p>\u2713 No instalment is short \u2013 no interest.</p>') + '</div>';
    var months = '', y = 2027, m = 3; for (var k = 0; k < Math.min(mths, 36); k++) { months += '<i>' + MON[m] + ' ' + String(y).slice(2) + '</i>'; m++; if (m > 11) { m = 0; y++; } }
    var c424 = '<div class="itx-ic"><div class="itx-ih"><span><b>Sec 424</b> \u2013 shortfall in advance tax</span><em>' + inr(i424) + '</em></div>' +
      (base424 ? '<p>Advance tax paid ' + inr(paid) + ' is below 90% of the assessed tax (' + inr(0.9 * assessed) + '). Interest = 1% \u00d7 ' + inr(base424) + ' \u00d7 <b>' + mths + ' month' + (mths === 1 ? '' : 's') + '</b> (part month counts as full).</p>' + (mths ? '<div class="itx-mo">' + months + '</div>' : '<p>Choose the date you will pay the balance to work out the months.</p>') : '<p>\u2713 At least 90% of the assessed tax is paid by 31 March 2027 \u2013 no Sec 424 interest.</p>') + '</div>';
    $('.itx-ints', box).innerHTML = c425 + c424;
    P.summary = function () {
      var L = ['*Advance tax plan \u2013 Tax Year 2026\u201327* (' + (P.rg === 'new' ? 'New' : 'Old') + ' regime)', 'Tax for the year: ' + inr(P.tax) + ' \u00b7 TDS/TCS: ' + inr(P.tds), 'Advance tax payable: *' + inr(net) + '*'];
      if (need) { DUE.forEach(function (d, i) { L.push(d[0] + ': pay ' + inr(net * d[2] - (i ? net * DUE[i - 1][2] : 0)) + ' (cumulative ' + inr(net * d[2]) + ')'); }); if (paid) L.push('Paid so far: ' + inr(paid) + ' \u00b7 Interest Sec 425: ' + inr(i425) + ' \u00b7 Sec 424: ' + inr(i424)); }
      else L.push(net < 10000 ? 'No advance tax needed (below \u20b910,000).' : 'Senior citizen without business income: no advance tax (Sec 403).');
      L.push('', 'Estimate only. Plan yours: ' + PAGE + '#advance-tax'); return L.join('\n');
    };
  }
  R.addEventListener('input', function (e) {
    var t = e.target; if (!t.getAttribute) return; var k = t.getAttribute('data-pl'), pi = t.getAttribute('data-pi'); if (k === null && pi === null) return;
    if (pi !== null) P.inst[+pi] = num(t.value); else if (k === 'date') P.date = t.value; else { P[k] = num(t.value); P.edited = true; }
    clearTimeout(P.t); P.t = setTimeout(planner, 300);
  });
  R.addEventListener('change', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-pl') === 'date') { P.date = e.target.value; planner(); } });
  R.addEventListener('focusout', function (e) { var t = e.target; if (t.getAttribute && (t.hasAttribute('data-pi') || t.getAttribute('data-pl') === 'tax' || t.getAttribute('data-pl') === 'tds')) setTimeout(planner, 0); });
  R.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-plrg],[data-itx="plreset"],[data-itx="plwa"],[data-itx="plcopy"]'); if (!b) return;
    if (b.hasAttribute('data-plrg')) { P.rg = b.getAttribute('data-plrg'); P.edited = false; planner(); return; }
    var a = b.getAttribute('data-itx');
    if (a === 'plreset') { P.edited = false; P.rg = selReg(); P.inst = [0, 0, 0, 0]; P.date = '2027-07-31'; planner(); return; }
    var s = P.summary ? P.summary() : ''; if (!s) return;
    if (a === 'plwa') window.open('https://wa.me/?text=' + encodeURIComponent(s), '_blank', 'noopener');
    else copyText(s, b.parentNode.querySelector('.itx-ok'), 'Plan copied to clipboard');
  });

  /* ---------- deductions filter ---------- */
  R.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dedf]'); if (!b) return; var f = b.getAttribute('data-dedf');
    $$('#itc-ded [data-dedf]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('#itc-ded tbody tr').forEach(function (tr) { var r = tr.getAttribute('data-reg'); tr.hidden = !(f === 'all' || (f === 'new' && r === 'both') || (f === 'old' && r === 'old')); });
  });


  /* ---------- tax slabs: all assessees ---------- */
  function ladder(rows, max) { return '<div class="itx-ld">' + rows.map(function (r) { return '<div class="itx-lr"><span>' + r[0] + '</span><div class="itx-lt"><i style="width:' + Math.max(3, r[1] / (max || 35) * 100).toFixed(1) + '%;--h:' + Math.max(5, r[1] / (max || 35) * 100).toFixed(1) + '%"></i></div><b>' + (r[2] || (r[1] + '%')) + '</b></div>'; }).join('') + '</div>'; }
  function slabs() {
    if (document.getElementById('itc-slabs')) return; var gd = document.getElementById('itc-guide'); if (!gd) return;
    var c = document.createElement('div'); c.className = 'card'; c.id = 'itc-slabs';
    var card = function (cls, icon, t, sub, body, foot) { return '<div class="itx-sc2 ' + cls + '"><div class="itx-sch"><span class="itx-si">' + icon + '</span><div><b>' + t + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div></div>' + body + (foot ? '<p class="itx-sf">' + foot + '</p>' : '') + '</div>'; };
    var rate = function (r, sub) { return '<div class="itx-big">' + r + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; };
    var sur = function (rows) { return '<table class="itx-sur"><tbody>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table>'; };
    c.innerHTML = '<div class="h2">Tax slabs \u2013 all taxpayers, Tax Year 2026\u201327</div><p class="sub">Income-tax Act, 2025 and the Finance Act, 2026 (rates unchanged from last year). Health &amp; education cess of 4% is added on tax plus surcharge for everyone.</p>' +
      '<div class="itx-jump">' + [['ind', '\ud83d\udc64 Individuals &amp; HUF'], ['biz', '\ud83c\udfe2 Firms &amp; companies'], ['coop', '\ud83e\udd1d Co-operatives'], ['cg', '\ud83d\udcc8 Capital gains'], ['sc', '\u2795 Surcharge']].map(function (j) { return '<a href="#itx-s-' + j[0] + '">' + j[1] + '</a>'; }).join('') + '</div>' +
      '<h3 class="itx-sh3" id="itx-s-ind">\ud83d\udc64 Individuals, HUF, AOP, BOI</h3><div class="itx-sg g1">' +
      card('n', '\u2605', 'New regime \u2013 Sec 202', 'Default for everyone \u00b7 formerly 115BAC', ladder([['Up to \u20b94 lakh', 0, 'Nil'], ['\u20b94 \u2013 8 lakh', 5], ['\u20b98 \u2013 12 lakh', 10], ['\u20b912 \u2013 16 lakh', 15], ['\u20b916 \u2013 20 lakh', 20], ['\u20b920 \u2013 24 lakh', 25], ['Above \u20b924 lakh', 30]], 30), 'Rebate Sec 156: tax nil up to \u20b912 lakh taxable income (up to \u20b960,000), with marginal relief just above. Standard deduction \u20b975,000 for salary.') +
      '</div><div class="itx-sg g3" style="margin-top:12px">' +
      card('o', '60\u2212', 'Old regime \u2013 below 60', 'And HUF, AOP, BOI', ladder([['Up to \u20b92.5 lakh', 0, 'Nil'], ['\u20b92.5 \u2013 5 lakh', 5], ['\u20b95 \u2013 10 lakh', 20], ['Above \u20b910 lakh', 30]], 30)) +
      card('o', '60+', 'Senior citizen', 'Resident, 60 to 79', ladder([['Up to \u20b93 lakh', 0, 'Nil'], ['\u20b93 \u2013 5 lakh', 5], ['\u20b95 \u2013 10 lakh', 20], ['Above \u20b910 lakh', 30]], 30)) +
      card('o', '80+', 'Super senior', 'Resident, 80 and above', ladder([['Up to \u20b95 lakh', 0, 'Nil'], ['\u20b95 \u2013 10 lakh', 20], ['Above \u20b910 lakh', 30]], 30)) +
      '<p class="itx-sf wide">Old regime rebate Sec 156: up to \u20b912,500 if taxable income is \u20b95 lakh or less (residents). Standard deduction \u20b950,000.</p></div>' +
      '<h3 class="itx-sh3" id="itx-s-biz">\ud83c\udfe2 Firms, LLPs and companies</h3><div class="itx-sg g4">' +
      card('b', '\ud83e\udd1d', 'Firm / LLP', 'Partnership firms and LLPs', rate('30%', 'flat'), 'Surcharge 12% above \u20b91 crore.') +
      card('b', '\ud83c\udfdb', 'Local authority', '', rate('30%', 'flat'), 'Surcharge 12% above \u20b91 crore.') +
      card('b', '\ud83c\udfe2', 'Domestic company', 'Normal provisions', ladder([['Turnover up to \u20b9400 cr (TY 2024\u201325)', 25], ['Any other domestic company', 30]], 35), 'Surcharge 7% above \u20b91 crore, 12% above \u20b910 crore.') +
      card('b', '22', 'Domestic company \u2013 Sec 200', 'Optional \u00b7 formerly 115BAA', rate('22%', 'no deductions or incentives'), 'Surcharge flat 10%. Effective rate 25.17% with cess.') +
      card('b', '15', 'New manufacturing company \u2013 Sec 201', 'Optional \u00b7 formerly 115BAB', rate('15%', 'on manufacturing income'), 'Surcharge flat 10%. Other income taxed at 22%; conditions apply.') +
      card('b', '25', 'Manufacturing company \u2013 Sec 199', 'Optional \u00b7 formerly 115BA', rate('25%', 'set up on or after 1 Mar 2016'), 'Surcharge 7% above \u20b91 crore, 12% above \u20b910 crore.') +
      card('b', '\ud83c\udf10', 'Foreign company', '', rate('35%', 'flat'), 'Surcharge 2% above \u20b91 crore, 5% above \u20b910 crore.') +
      '</div>' +
      '<h3 class="itx-sh3" id="itx-s-coop">\ud83e\udd1d Co-operative societies</h3><div class="itx-sg g3">' +
      card('c', '\ud83e\udd1d', 'Co-operative society', 'Normal provisions', ladder([['Up to \u20b910,000', 10], ['\u20b910,001 \u2013 20,000', 20], ['Above \u20b920,000', 30]], 30), 'Surcharge 7% above \u20b91 crore, 12% above \u20b910 crore.') +
      card('c', '22', 'Co-operative \u2013 Sec 203', 'Optional \u00b7 formerly 115BAD', rate('22%', 'no deductions'), 'Surcharge flat 10%.') +
      card('c', '15', 'New manufacturing co-operative \u2013 Sec 204', 'Optional \u00b7 formerly 115BAE', rate('15%', 'set up on or after 1 Apr 2023'), 'Surcharge flat 10%. Conditions apply.') +
      '</div>' +
      '<h3 class="itx-sh3" id="itx-s-cg">\ud83d\udcc8 Capital gains on shares and funds</h3><div class="itx-sg g3">' +
      card('g', 'ST', 'Short-term \u2013 Sec 196', 'Listed equity, equity funds, business trust units (STT paid) \u00b7 formerly 111A', rate('20%'), '') +
      card('g', 'LT', 'Long-term \u2013 Sec 198', 'Listed equity and equity funds (STT paid) \u00b7 formerly 112A', rate('12.5%', 'on gains above \u20b91.25 lakh a year'), '') +
      card('g', 'LT', 'Other long-term gains \u2013 Sec 197', 'Property, gold, unlisted shares \u00b7 formerly 112', rate('12.5%', 'without indexation'), 'Land or building bought before 23 July 2024: resident individuals/HUF pay the lower of 12.5% without or 20% with indexation.') +
      '</div><p class="itx-sf wide">Other short-term gains are added to income and taxed at slab rates. Rebate under Sec 156 does not apply to these special-rate gains.</p>' +
      '<h3 class="itx-sh3" id="itx-s-sc">\u2795 Surcharge on tax \u2013 individuals, HUF, AOP, BOI</h3><div class="itx-sg g2">' +
      card('s', '%', 'Surcharge by total income', '', sur([['Up to \u20b950 lakh', 'Nil'], ['\u20b950 lakh \u2013 1 crore', '10%'], ['\u20b91 \u2013 2 crore', '15%'], ['\u20b92 \u2013 5 crore', '25%'], ['Above \u20b95 crore', '37% (old regime) \u00b7 25% (new regime)']]), 'Marginal relief: the extra tax and surcharge cannot exceed the income above each threshold.') +
      card('s', '!', 'Caps and cess', '', sur([['New regime', 'Surcharge capped at 25%'], ['Capital gains on shares (Sec 196/198), other LTCG (Sec 197) and dividends', 'Surcharge capped at 15%'], ['AOP with only companies as members', 'Surcharge capped at 15%'], ['Health &amp; education cess', '4% of tax + surcharge']]), '') +
      '</div><p class="note" style="font-size:12.5px;color:var(--mut);margin-top:12px">Slab and special rates from the Income-tax Act, 2025 (Secs 156, 196\u2013204); firm, company and co-operative rates and surcharge from the Finance Act, 2026, First Schedule. Verify for your facts with a tax adviser.</p>';
    var ded = document.getElementById('itc-ttab'); gd.insertBefore(c, ded ? ded.nextSibling : gd.firstChild);
    c.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.itx-jump a'); if (!a) return; e.preventDefault(); e.stopPropagation(); var t = document.querySelector(a.getAttribute('href')); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); });
  }

  /* ---------- tabs: calculator and reference sections shown one at a time ---------- */
  var TABS = [['calc', 'calculator', '\ud83e\uddee', 'Calculator'], ['ttab', 'tax-table', '\ud83d\udccb', 'Tax Table'], ['slabs', 'tax-slabs', '\ud83c\udff7\ufe0f', 'Tax Slabs'], ['adv', 'advance-tax', '\ud83d\udcb0', 'Advance Tax'], ['ded', 'deductions', '\ud83d\udcc2', 'Deductions'], ['due', 'due-dates', '\ud83d\udcc5', 'ITR Due Dates'], ['faq', 'faqs', '\u2753', 'FAQs']];
  var curTab = 'calc';
  function panelOf(el) {
    var id = el.id;
    if (id === 'itc-ttab') return 'ttab'; if (id === 'itc-slabs') return 'slabs'; if (id === 'itc-advtax') return 'adv'; if (id === 'itc-ded') return 'ded'; if (id === 'itc-due') return 'due'; if (id === 'itc-faq' || id === 'itc-related') return 'faq';
    return 'calc';
  }
  function setTab(k, scroll) {
    curTab = k; var bar = document.getElementById('itx-tabs'); if (!bar) return;
    $$('[data-itxt]', bar).forEach(function (b) { var on = b.getAttribute('data-itxt') === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var calc = k === 'calc';
    [$('.modes'), document.getElementById('itc-ws'), $('main.itc-res')].forEach(function (e) { if (e) e.classList.toggle('itx-hide', !calc); });
    var gd = document.getElementById('itc-guide'); if (gd) { [].forEach.call(gd.children, function (c) { c.classList.toggle('itx-hide', panelOf(c) !== k && !(calc && c.id === 'itc-faq')); }); }
    var fq = document.getElementById('itc-faq'); if (fq) { faqToggle(fq); fq.classList.toggle('itx-col', calc); if (!calc) fq.classList.remove('itx-open'); faqLabel(fq); }
    var t = TABS.filter(function (x) { return x[0] === k; })[0];
    if (scroll) try { history.replaceState(null, '', calc ? location.pathname + location.search : '#' + t[1]); } catch (x) {}
    if (scroll) { var top = bar.getBoundingClientRect().top + window.scrollY - 76; if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' }); }
    if (k === 'adv') planner(); if (k === 'ttab') ttab();
  }
  function faqToggle(fq) {
    if (fq.querySelector('.itx-fqt')) return; var n = fq.querySelectorAll('details').length, h = fq.querySelector('.h2');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'itx-fqt'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('data-n', n);
    if (h) h.parentNode.insertBefore(b, h.nextSibling); else fq.insertBefore(b, fq.firstChild);
    b.addEventListener('click', function () { fq.classList.toggle('itx-open'); faqLabel(fq); if (!fq.classList.contains('itx-open')) { var t = fq.getBoundingClientRect().top; if (t < 0) window.scrollTo({ top: t + window.scrollY - 80, behavior: 'smooth' }); } });
  }
  function faqLabel(fq) { var b = fq.querySelector('.itx-fqt'); if (!b) return; var open = fq.classList.contains('itx-open'); b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.innerHTML = '<span>' + (open ? 'Hide questions' : 'Show all ' + b.getAttribute('data-n') + ' questions') + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'; }
  function tabs() {
    if (document.getElementById('itx-tabs')) return; var hero = $('.hero'); if (!hero) return;
    var bar = document.createElement('nav'); bar.id = 'itx-tabs'; bar.className = 'itx-tabs noprint'; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', 'Calculator and tax reference');
    bar.innerHTML = TABS.map(function (t) { return '<button type="button" role="tab" data-itxt="' + t[0] + '" aria-selected="false"><span class="ti" aria-hidden="true">' + t[2] + '</span><span>' + t[3] + '</span></button>'; }).join('');
    hero.parentNode.insertBefore(bar, hero.nextSibling);
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-itxt]'); if (b) setTab(b.getAttribute('data-itxt'), true); });
    bar.addEventListener('keydown', function (e) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; var bs = $$('[data-itxt]', bar), i = bs.indexOf(document.activeElement); if (i < 0) return; var n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); n.click(); });
    /* section bar inside the calculator: drop links to sections that now live in other tabs */
    var nav = document.getElementById('itc-snav'); if (nav) $$('a', nav).forEach(function (a) { var h = a.getAttribute('href'); if (h === '#itc-guide' || h === '#itc-faq') a.remove(); });
    /* buttons and links that point into the calculator switch back to it first */
    R.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-act="gopdf"],[data-act="print"],a[href^="#itc-"]'); if (!a || curTab === 'calc') return; var h = a.getAttribute('href'); if (h) { var t = document.querySelector(h); if (t && document.getElementById('itc-guide').contains(t)) { setTab(panelOf(t.closest('#itc-guide > *') || t), true); return; } } setTab('calc', false); }, true);
    var hsh = (location.hash || '').slice(1), start = TABS.filter(function (t) { return t[1] === hsh; })[0];
    setTab(start ? start[0] : 'calc', false);
  }

  /* ---------- input checks: green = valid, amber = zero / worth a look, red = over the legal limit (cap applied) ---------- */
  var VRAW = {}, VSKIP = 0, RS2 = '\u20b9';
  function vAge() { var b = R.querySelector('[data-seg=age] button.on'); return b ? b.getAttribute('data-v') : 'below'; }
  function vChk(k) { var e = R.querySelector('input[data-k=' + k + ']'); return !!(e && e.checked); }
  function vSeg(k) { var b = R.querySelector('[data-seg=' + k + '] button.on'); return b ? b.getAttribute('data-v') : ''; }
  function vVal(k) { var e = R.querySelector('input[data-k=' + k + ']'); return e ? num(e.value) : 0; }
  function vCap(k) {
    var sr = vAge() !== 'below';
    switch (k) {
      case 'd80C': return [150000, 'Sec 123'];
      case 'd80CCD1B': return [50000, 'Sec 124(1B)'];
      case 'd80Dself': return [sr ? 50000 : 25000, 'Sec 126'];
      case 'd80Dpar': return [vChk('parSr') ? 50000 : 25000, 'Sec 126'];
      case 'd80DD': return [vChk('ddSevere') ? 125000 : 75000, 'Sec 127', 1];
      case 'd80DDB': return [vChk('ddbSr') ? 100000 : 40000, 'Sec 128'];
      case 'd80U': return [vChk('uSevere') ? 125000 : 75000, 'Sec 152', 1];
      case 'd24b': return [200000, 'Sec 22'];
      case 'd80EE': return [50000, 'Sec 130'];
      case 'd80EEA': return [150000, 'Sec 131'];
      case 'd80EEB': return [150000, 'Sec 132'];
      case 'intSav': return sr ? [50000, 'Sec 154'] : [10000, 'Sec 153'];
      case 'intFD': return sr ? [Math.max(0, 50000 - vVal('intSav')), 'Sec 154'] : [0, 'Sec 154'];
      case 'otherAllow': var oR = window.__itcOR; return oR != null && oR >= 0 ? [oR, 'special allowance'] : null;
      case 'oldTotal': var gA = window.__itcGA || 0; return gA > 0 ? [gA, 'gross salary'] : null;
    }
    return null;
  }
  var VOPT = { dOther: 1, d80E: 1, d80G: 1, lta: 1, rent: 1, oldTotal: 1 };
  function vRule(k, v, el) {
    var c = vCap(k), raw = VRAW[k];
    if (c) {
      if (k === 'otherAllow' && !v && !(raw > 0)) return null;
      if (raw != null && raw > c[0] && v === c[0]) {
        if (k === 'otherAllow') return ['r', 'Over the limit: other allowances cannot exceed ' + inr(c[0]) + ' a month (the special allowance left after basic and HRA), so ' + inr(c[0]) + ' is applied'];
        if (k === 'intFD' && vAge() === 'below') return ['r', 'Allowed only at age 60+ (Sec 154), so ' + RS2 + '0 is applied'];
        if (k === 'oldTotal') return ['r', 'Over the limit: total deductions cannot exceed your gross salary of ' + inr(c[0]) + ', so ' + inr(c[0]) + ' is applied'];
        return ['r', 'Over the limit: the ' + c[1] + ' cap of ' + inr(c[0]) + ' applied'];
      }
      if (v > c[0]) return ['r', k === 'oldTotal' ? 'More than your gross salary of ' + inr(c[0]) + '; only ' + inr(c[0]) + ' is used in the calculation' : 'Above the ' + c[1] + ' limit of ' + inr(c[0]) + (k === 'otherAllow' ? ' a month' : '') + '; only ' + inr(c[0]) + ' is used'];
      if (k === 'oldTotal' && v) return ['g', 'Within your gross salary of ' + inr(c[0])];
      if (k === 'otherAllow') return v > c[0] ? ['r', 'More than the ' + inr(c[0]) + ' a month left after basic and HRA; only ' + inr(c[0]) + ' is used'] : ['g', 'Within the ' + inr(c[0]) + ' a month available \u2013 reduces the special allowance; gross stays the same'];
      if (!v) return ['a', RS2 + '0 \u2013 not claimed. Leave it if it does not apply'];
      if (c[2]) return ['g', 'Fixed deduction of ' + inr(c[0]) + ' allowed (' + c[1] + ')'];
      if (v >= c[0]) return ['g', 'At the full ' + c[1] + ' limit of ' + inr(c[0])];
      var extra = k === 'd80C' && vChk('pfIn80C') ? '. Employee PF also counts in this limit' : '';
      return ['g', 'Within limit \u2013 ' + inr(v) + ' of ' + inr(c[0]) + ' (' + c[1] + ')' + extra];
    }
    if (VOPT[k]) {
      if (!v) return ['a', RS2 + '0 \u2013 not claimed. Leave it if it does not apply'];
      if (k === 'rent' && v > 100000) return ['a', 'Rent above ' + RS2 + '1 lakh a year: give your employer the landlord\u2019s PAN'];
      if (k === 'd80E') return ['g', 'No upper limit; allowed for up to 8 years'];
      return ['g', 'Entered \u2013 ' + inr(v)];
    }
    switch (k) {
      case 'amount':
        if (!v) return ['r', 'Required \u2013 enter your salary to see the calculation'];
        if (vSeg('basis') === 'ctc' && v < 60000) return ['a', 'This looks like a monthly figure. Switch to \u201cMonthly gross\u201d or enter the annual CTC'];
        if (vSeg('basis') === 'gross' && v > 2500000) return ['a', 'This looks like an annual figure. Switch to \u201cAnnual CTC\u201d or enter the monthly gross'];
        return ['g', 'Looks right'];
      case 'target': return v ? ['g', 'Looks right'] : ['r', 'Required \u2013 enter the tax amount to work back from'];
      case 'othInc': return v ? ['g', 'Taxed at your slab rate in both regimes'] : null;
      case 'otherAllow': return v ? ['g', 'Fully taxable allowance'] : null;
      case 'erNPS': return v ? ['g', 'Deduction capped at 14% of basic (new regime) or 10% (old)'] : null;
      case 'basicPct':
        if (v < 50) return ['a', 'Below 50%: under the Labour Codes, wages (basic + DA) should be at least 50% of pay, which affects PF and gratuity'];
        return ['g', 'Meets the 50% wage rule'];
      case 'pfPct':
        if (v > 100) return ['r', 'Cannot exceed 100% of basic'];
        if (v < 12) return ['a', 'Below the statutory 12% employee PF rate'];
        return ['g', v > 12 ? 'Above 12%: the extra is voluntary PF (VPF)' : 'Statutory 12% rate'];
      case 'pfAmt': return v ? ['g', 'Fixed yearly PF amount'] : ['a', RS2 + '0 \u2013 check the PF amount'];
      case 'ptManual':
        if (v > 300) return ['r', 'Too high: professional tax cannot exceed ' + RS2 + '2,500 a year (about ' + RS2 + '208 a month)'];
        return v ? ['g', 'Within the ' + RS2 + '2,500 a year ceiling'] : ['a', RS2 + '0 \u2013 correct only if your state has no PT'];
    }
    return null;
  }
  function vHost(el) { var m = el.closest('.money'); return m || el; }
  function vPaint(el, res) {
    var host = vHost(el), inDed = el.parentNode && el.parentNode.classList.contains('ded'), note;
    host.classList.remove('itx-vg', 'itx-va', 'itx-vr'); if (host !== el) el.classList.remove('itx-vg', 'itx-va', 'itx-vr');
    if (inDed) { var lb = el.previousElementSibling; note = lb && lb.querySelector('.itx-vn'); if (!note && lb) { note = document.createElement('span'); note.className = 'itx-vn'; lb.appendChild(note); } }
    else { note = el.__vn; if (!note) { note = document.createElement('div'); note.className = 'itx-vn'; var an = el.closest('.range') || host; if (an !== host && an.nextElementSibling && an.nextElementSibling.classList.contains('hint')) an = an.nextElementSibling; an.parentNode.insertBefore(note, an.nextSibling); el.__vn = note; } }
    if (!res) { if (note) { note.className = 'itx-vn'; note.textContent = ''; } return; }
    var cls = { g: 'itx-vg', a: 'itx-va', r: 'itx-vr' }[res[0]];
    host.classList.add('itx-v', cls); el.classList.add('itx-v', cls);
    if (note) { note.className = 'itx-vn on ' + cls; note.innerHTML = '<i aria-hidden="true">' + ({ g: '\u2713', a: '!', r: '\u2715' })[res[0]] + '</i><b></b>'; note.querySelector('b').textContent = res[1]; note.setAttribute('role', res[0] === 'r' ? 'alert' : 'status'); }
  }
  function vPan() {
    var p = document.getElementById('itc-ppan'), n = document.getElementById('itc-pname');
    if (p) { var v = p.value.trim().toUpperCase(); vPaint(p, !v ? null : (/^[A-Z]{3}[PCHFATBLJG][A-Z][0-9]{4}[A-Z]$/.test(v) ? ['g', 'Valid PAN format'] : (v.length < 10 ? ['a', 'PAN has 10 characters \u2013 ' + v.length + ' entered'] : ['r', 'Not a valid PAN format (e.g. ABCDE1234F)']))); }
    if (n) vPaint(n, n.value.trim() ? ['g', 'Shown on the PDF'] : null);
  }
  function vAll() {
    $$('input[data-k]', R).forEach(function (el) {
      if (el.type === 'checkbox' || el.type === 'range') return;
      var k = el.getAttribute('data-k'), v = num(el.value);
      if (el.closest('.hide,[hidden]')) { vPaint(el, null); return; }
      if (VRAW[k] != null) {
        var c = vCap(k);
        /* a limit went up (age, senior parents, severe disability ticked): bring back what was typed, up to the new limit */
        if (c && VRAW[k] > v && c[0] > v) { var nv = Math.min(VRAW[k], c[0]); VSKIP = 1; el.value = nv.toLocaleString('en-IN'); el.dispatchEvent(new Event('input', { bubbles: true })); VSKIP = 0; v = nv; }
        if (!c || v !== c[0]) delete VRAW[k];
      }
      vPaint(el, vRule(k, v, el));
    });
    vPan();
    var ok = R.querySelectorAll('.itx-vn.on.itx-vg').length, am = R.querySelectorAll('.itx-vn.on.itx-va').length, rd = R.querySelectorAll('.itx-vn.on.itx-vr').length, lg = document.getElementById('itx-vleg');
    if (lg) lg.querySelector('.itx-vc').innerHTML = '<span class="g">' + ok + ' valid</span><span class="a">' + am + ' to check</span><span class="r">' + rd + ' over the limit</span>';
  }
  var vT = 0; function vQueue() { clearTimeout(vT); vT = setTimeout(vAll, 30); }
  function checks() {
    if (R.__itxv) return; R.__itxv = 1;
    /* remember what was typed before the calculator trims it to the legal limit */
    R.addEventListener('input', function (e) { var el = e.target, k = el.getAttribute && el.getAttribute('data-k'); if (VSKIP) return; if (k && vCap(k)) VRAW[k] = num(el.value); vQueue(); }, true);
    R.addEventListener('change', vQueue, true); R.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-seg],[data-act]')) vQueue(); }, true);
    R.addEventListener('focusout', vQueue, true);
    var od = document.getElementById('itc-olddet'), host = od ? od.querySelector('summary') : null;
    var lg = document.createElement('div'); lg.id = 'itx-vleg'; lg.className = 'itx-vleg noprint';
    lg.innerHTML = '<div class="itx-vk"><span class="g"><i></i>Valid</span><span class="a"><i></i>Zero or worth a second look</span><span class="r"><i></i>Over the legal limit \u2013 cap applied</span></div><div class="itx-vc"></div>';
    var ws = document.getElementById('itc-ws') || (R.querySelector('[data-k=amount]') || {}).closest && R.querySelector('[data-k=amount]').closest('.card');
    if (host) host.parentNode.insertBefore(lg, host.nextSibling); else if (ws) ws.insertBefore(lg, ws.firstChild);
    vAll();
  }

  /* ---------- mini results bar: while the inputs are on screen and the results are not, keep the answer in view ---------- */
  function mbar() {
    if (document.getElementById('itx-mbar') || !window.IntersectionObserver) return;
    var res = $('#itc-ws .sum') || $('.itc-res'), ws = document.getElementById('itc-ws'); if (!res || !ws) return;
    var b = document.createElement('div'); b.id = 'itx-mbar'; b.className = 'noprint'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Result summary');
    b.innerHTML = '<div class="mb-c"><span>Total tax <i data-mb="rg"></i></span><b data-mb="tax">-</b></div><div class="mb-c"><span>Take-home a month</span><b data-mb="th">-</b></div><button type="button" class="mb-go"><span>See results</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>';
    document.body.appendChild(b);
    var resVis = true, wsVis = false;
    function txt(sel) { var e = $(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : '-'; }
    function upd() {
      b.querySelector('[data-mb=tax]').textContent = txt('.kpi.k4 .kv'); b.querySelector('[data-mb=th]').textContent = txt('.kpi.k1 .kv');
      var rb = $('[data-seg=regime] button.on'); b.querySelector('[data-mb=rg]').textContent = rb && rb.getAttribute('data-v') === 'old' ? '(old regime)' : '(new regime)';
      var show = curTab === 'calc' && wsVis && !resVis; b.classList.toggle('on', show); document.body.classList.toggle('itx-mbon', show);
    }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target === res) resVis = e.isIntersecting; else wsVis = e.isIntersecting; }); upd(); }, { threshold: [0, 0.12] });
    io.observe(res); io.observe(ws);
    b.querySelector('.mb-go').addEventListener('click', function () { var t = res.getBoundingClientRect().top + window.scrollY - 76; window.scrollTo({ top: t, behavior: 'smooth' }); });
    R.addEventListener('input', function () { setTimeout(upd, 450); }); R.addEventListener('click', function () { setTimeout(upd, 450); });
    window.__itxMb = upd; upd();
  }
  /* ---------- left sidebar: on wide screens keep it in view while the long calculator scrolls ---------- */
  function sideStick() {
    var ls = document.querySelector('.wrap > .lside'); if (!ls) return;
    function set() { var top = Math.min(84, window.innerHeight - ls.offsetHeight - 16); ls.style.setProperty('--itx-lst', top + 'px'); }
    set(); window.addEventListener('resize', set); if (window.ResizeObserver) new ResizeObserver(set).observe(ls); window.addEventListener('load', set);
  }

  /* ---------- Income-tax Act reader: opens on this page (PDF.js), no redirect ---------- */
  var ACT_SRC = 'https://cdn.jsdelivr.net/gh/Veera-Gogasani/Veera-Gogasani@main/docs/Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf';
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var PV = null;
  function loadScript(u) { return new Promise(function (ok, no) { var x = document.createElement('script'); x.src = u; x.onload = ok; x.onerror = no; document.head.appendChild(x); }); }
  function pvDownload(a) {
    var lab = a.textContent; a.textContent = 'Preparing\u2026';
    fetch(ACT_SRC).then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(function (b) {
      var u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = 'Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); a.textContent = lab;
    }).catch(function () { a.textContent = lab; window.location.href = ACT_DL; });
  }
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  function pvBuild() {
    var m = document.createElement('div'); m.id = 'itx-pdfv'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Income-tax Act, 2025 \u2013 full text'); m.hidden = true;
    m.innerHTML = '<div class="pv-bar"><div class="pv-t"><b>Income-tax Act, 2025</b><span>As amended by the Finance Act, 2026 \u00b7 686 pages</span></div>' +
      '<div class="pv-c"><div class="pv-g"><button type="button" data-pv="prev" aria-label="Previous page">' + SVG('M15 6l-6 6 6 6') + '</button><label class="pv-pg">Page <input data-pv="pg" inputmode="numeric" value="1" aria-label="Page number"> <span>of <i data-pv="n">686</i></span></label><button type="button" data-pv="next" aria-label="Next page">' + SVG('M9 6l6 6-6 6') + '</button></div>' +
      '<div class="pv-g pv-z"><button type="button" data-pv="out" aria-label="Zoom out">' + SVG('M6 12h12') + '</button><span data-pv="zl">100%</span><button type="button" data-pv="in" aria-label="Zoom in">' + SVG('M6 12h12M12 6v12') + '</button></div>' +
      '<button type="button" class="pv-b" data-pv="find" aria-label="Search the Act">' + SVG('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4') + '<span>Search</span></button>' +
      '<button type="button" class="pv-b pv-dl" data-pv="dl" aria-label="Download PDF">' + SVG('M12 4v11M7 10l5 5 5-5M5 20h14') + '<span>Download</span></button>' +
      '<button type="button" class="pv-b pv-x" data-pv="x" aria-label="Close">' + SVG('M6 6l12 12M18 6L6 18') + '</button></div></div>' +
      '<div class="pv-find" hidden><div class="pv-fi"><input type="search" data-pv="q" placeholder="Search the Act \u2013 e.g. section 202, standard deduction, advance tax" aria-label="Search the Act"><button type="button" class="pv-go" data-pv="go">Search</button></div><div class="pv-fs" aria-live="polite"></div><div class="pv-res"></div></div>' +
      '<div class="pv-body" tabindex="0"><div class="pv-pages"></div><div class="pv-load"><span class="pv-spin"></span>Opening the Act\u2026</div></div>';
    document.body.appendChild(m);
    return m;
  }
  function pvOpen(push) {
    if (!PV) PV = { m: pvBuild(), doc: null, z: 1, w0: 408, h0: 624, pages: [], rendered: [], text: {}, cur: 1, sq: 0 };
    var m = PV.m; m.hidden = false; document.documentElement.classList.add('itx-pvon');
    if (push && location.hash !== '#act-reader') history.pushState({ itxpv: 1 }, '', '#act-reader');
    setTimeout(function () { m.querySelector('[data-pv=x]').focus(); }, 30);
    if (!PV.bound) pvBind();
    if (PV.doc) { pvLayout(); return; }
    var load = window.pdfjsLib ? Promise.resolve() : loadScript(PDFJS + 'pdf.min.js');
    load.then(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
      return window.pdfjsLib.getDocument({ url: ACT_SRC, cMapUrl: PDFJS + 'cmaps/', cMapPacked: true, standardFontDataUrl: PDFJS + 'standard_fonts/' }).promise;
    }).then(function (doc) {
      PV.doc = doc; m.querySelector('[data-pv=n]').textContent = doc.numPages;
      return doc.getPage(1).then(function (p) { var v = p.getViewport({ scale: 1 }); PV.w0 = v.width; PV.h0 = v.height; });
    }).then(function () {
      var wrap = m.querySelector('.pv-pages'), html = '';
      for (var i = 1; i <= PV.doc.numPages; i++) html += '<div class="pv-p" data-p="' + i + '"><span class="pv-pn">' + i + '</span></div>';
      wrap.innerHTML = html; PV.pages = [].slice.call(wrap.children);
      m.querySelector('.pv-load').remove(); pvLayout();
      PV.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) pvRender(+e.target.getAttribute('data-p')); }); }, { root: m.querySelector('.pv-body'), rootMargin: '900px 0px' });
      PV.pages.forEach(function (p) { PV.io.observe(p); });
    }).catch(function () {
      var l = m.querySelector('.pv-load'); if (l) l.innerHTML = 'The reader could not open here. <a href="' + ACT_VIEW + '" target="_blank" rel="noopener">Open the PDF</a> instead.';
    });
  }
  function pvClose(fromPop) {
    if (!PV || PV.m.hidden) return; PV.m.hidden = true; document.documentElement.classList.remove('itx-pvon'); PV.sq++;
    if (!fromPop && location.hash === '#act-reader') history.back();
    var b = $('[data-pv-open]'); if (b) b.focus();
  }
  function pvWidth() { var b = PV.m.querySelector('.pv-body'); return Math.round(Math.min(b.clientWidth - 24, 920) * PV.z); }
  function pvLayout() {
    if (!PV.pages.length) return; var w = pvWidth(), h = Math.round(w * PV.h0 / PV.w0), keep = PV.cur;
    PV.pw = w; PV.ph = h;
    PV.pages.forEach(function (p) { p.style.width = w + 'px'; p.style.height = h + 'px'; var c = p.querySelector('canvas'); if (c) c.remove(); p.classList.remove('done'); });
    PV.rendered = []; PV.m.querySelector('[data-pv=zl]').textContent = Math.round(PV.z * 100) + '%';
    pvGo(keep, true);
    var b = PV.m.querySelector('.pv-body'); PV.pages.forEach(function (p) { var r = p.getBoundingClientRect(), br = b.getBoundingClientRect(); if (r.bottom > br.top - 900 && r.top < br.bottom + 900) pvRender(+p.getAttribute('data-p')); });
  }
  function pvRender(n) {
    var p = PV.pages[n - 1]; if (!p || p.classList.contains('done') || p.classList.contains('busy')) return; p.classList.add('busy');
    var w = PV.pw;
    PV.doc.getPage(n).then(function (pg) {
      if (w !== PV.pw) { p.classList.remove('busy'); return; }
      var dpr = Math.min(window.devicePixelRatio || 1, 2), v = pg.getViewport({ scale: w / PV.w0 * dpr }), c = document.createElement('canvas');
      c.width = Math.floor(v.width); c.height = Math.floor(v.height); c.setAttribute('aria-label', 'Page ' + n);
      return pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () {
        p.classList.remove('busy'); if (w !== PV.pw) return; p.appendChild(c); p.classList.add('done'); PV.rendered.push(n);
        if (PV.rendered.length > 16) { PV.rendered.sort(function (a, b) { return Math.abs(b - PV.cur) - Math.abs(a - PV.cur); }); var far = PV.rendered.shift(), fp = PV.pages[far - 1], fc = fp && fp.querySelector('canvas'); if (fc) { fc.width = 0; fc.remove(); } if (fp) fp.classList.remove('done'); }
      });
    }).catch(function () { p.classList.remove('busy'); });
  }
  function pvGo(n, instant) {
    if (!PV.doc) return; n = Math.max(1, Math.min(PV.doc.numPages, n | 0)); var b = PV.m.querySelector('.pv-body'), p = PV.pages[n - 1]; if (!p) return;
    b.scrollTo({ top: p.offsetTop - 12, behavior: instant ? 'auto' : 'smooth' }); PV.cur = n; PV.m.querySelector('[data-pv=pg]').value = n;
  }
  function pvFind(q) {
    var m = PV.m, fs = m.querySelector('.pv-fs'), res = m.querySelector('.pv-res'), id = ++PV.sq, hits = 0, i = 1;
    q = q.trim().toLowerCase().replace(/\s+/g, ' '); res.innerHTML = ''; if (q.length < 2 || !PV.doc) { fs.textContent = q.length ? 'Type at least 2 letters.' : ''; return; }
    var N = PV.doc.numPages;
    function txt(n) { if (PV.text[n] != null) return Promise.resolve(PV.text[n]); return PV.doc.getPage(n).then(function (pg) { return pg.getTextContent(); }).then(function (tc) { var t = tc.items.map(function (x) { return x.str; }).join(' ').replace(/\s+/g, ' '); PV.text[n] = t; return t; }); }
    function step() {
      if (id !== PV.sq) return; if (i > N || hits >= 60) { fs.textContent = hits ? hits + (hits >= 60 ? '+' : '') + ' match' + (hits === 1 ? '' : 'es') + ' \u2013 tap one to jump to the page' : 'No matches for \u201c' + q + '\u201d.'; return; }
      var batch = []; for (var k = 0; k < 6 && i <= N; k++, i++) batch.push(i);
      fs.textContent = 'Searching\u2026 page ' + batch[0] + ' of ' + N + (hits ? ' \u00b7 ' + hits + ' found' : '');
      Promise.all(batch.map(txt)).then(function (ts) {
        if (id !== PV.sq) return;
        ts.forEach(function (t, j) { var low = t.toLowerCase(), at = low.indexOf(q); if (at < 0 || hits >= 60) return; hits++;
          var a = Math.max(0, at - 60), sn = (a ? '\u2026' : '') + t.slice(a, at) + '<mark></mark>' + t.slice(at + q.length, at + q.length + 80) + '\u2026';
          var it = document.createElement('button'); it.type = 'button'; it.className = 'pv-hit'; it.setAttribute('data-go', batch[j]);
          it.innerHTML = '<b>Page ' + batch[j] + '</b><span></span>'; var sp = it.querySelector('span'); var parts = sn.split('<mark></mark>'); sp.appendChild(document.createTextNode(parts[0])); var mk = document.createElement('mark'); mk.textContent = t.substr(at, q.length); sp.appendChild(mk); sp.appendChild(document.createTextNode(parts[1]));
          res.appendChild(it); });
        setTimeout(step, 0);
      }).catch(function () { setTimeout(step, 0); });
    }
    step();
  }
  function pvBind() {
    PV.bound = 1; var m = PV.m, b = m.querySelector('.pv-body'), t = 0;
    m.addEventListener('click', function (e) {
      var k = e.target.closest('[data-pv]'), h = e.target.closest('.pv-hit'); if (h) { pvGo(+h.getAttribute('data-go')); if (window.innerWidth < 760) m.querySelector('.pv-find').hidden = true; return; }
      if (!k) return; var a = k.getAttribute('data-pv');
      if (a === 'x') pvClose(); else if (a === 'prev') pvGo(PV.cur - 1); else if (a === 'next') pvGo(PV.cur + 1);
      else if (a === 'in' || a === 'out') { PV.z = Math.max(0.6, Math.min(2.5, Math.round((PV.z + (a === 'in' ? 0.2 : -0.2)) * 10) / 10)); pvLayout(); }
      else if (a === 'find') { var f = m.querySelector('.pv-find'); f.hidden = !f.hidden; if (!f.hidden) m.querySelector('[data-pv=q]').focus(); }
      else if (a === 'go') pvFind(m.querySelector('[data-pv=q]').value);
      else if (a === 'dl') pvDownload(k.querySelector('span') || k);
    });
    m.querySelector('[data-pv=q]').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pvFind(this.value); } });
    var pg = m.querySelector('[data-pv=pg]');
    pg.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pvGo(+pg.value.replace(/\D/g, '')); pg.blur(); } });
    pg.addEventListener('focus', function () { pg.select(); });
    b.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { if (!PV.ph) return; var n = Math.floor((b.scrollTop + Math.min(120, b.clientHeight * 0.25)) / (PV.ph + 14)) + 1; n = Math.max(1, Math.min(PV.pages.length, n)); PV.cur = n; if (document.activeElement !== pg) pg.value = n; }, 80); }, { passive: true });
    document.addEventListener('keydown', function (e) { if (m.hidden) return; if (e.key === 'Escape') { e.preventDefault(); pvClose(); } });
    window.addEventListener('resize', function () { if (!m.hidden) { clearTimeout(PV.rt); PV.rt = setTimeout(pvLayout, 200); } });
    window.addEventListener('popstate', function () { if (location.hash !== '#act-reader') pvClose(true); else if (m.hidden) pvOpen(false); });
  }

  addShare(); addAct(); stair(); ttab(); slabs(); planner(); tabs(); checks(); mbar(); sideStick();
  if (location.hash === '#act-reader') setTimeout(function () { pvOpen(false); }, 300);
  var cm = document.getElementById('itc-cmp'); if (cm && window.MutationObserver) new MutationObserver(function () { stair(); ttab(); planner(); vQueue(); if (window.__itxMb) window.__itxMb(); }).observe(cm, { childList: true });
})();
