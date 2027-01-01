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
      '<div class="itx-ab"><a class="btn" href="' + ACT_VIEW + '" target="_blank" rel="noopener">Read online</a><a class="btn pri" href="' + ACT_DL + '" rel="noopener">Download PDF</a></div>';
    pc.parentNode.insertBefore(s, pc.nextSibling);
  }

  /* ---------- tax table: tax at every Rs 1 lakh of taxable income ---------- */
  var ageNow = function () { var b = $('[data-seg="age"] button.on'); return b ? b.getAttribute('data-v') : 'below'; };
  var showAll = false;
  function ttab() {
    var card = document.getElementById('itc-ttab');
    if (!card) { var gd = document.getElementById('itc-guide'); if (!gd) return; card = document.createElement('div'); card.className = 'card'; card.id = 'itc-ttab'; gd.insertBefore(card, gd.firstChild);
      card.innerHTML = '<div class="h2">Tax table \u2013 Tax Year 2026\u201327</div><p class="sub">Total tax (incl. rebate, surcharge with marginal relief and 4% cess) for every \u20b91 lakh of <b>taxable income</b>, i.e. after deductions. Tap a row to copy it.</p>' +
        '<div class="itx-tf noprint"><label for="itx-find">Find your taxable income</label><input id="itx-find" type="text" inputmode="decimal" placeholder="e.g. 2500000 or 25" autocomplete="off"><span class="itx-fh" aria-live="polite"></span></div><div class="tw itx-tw"><table class="gt itx-tt"><thead><tr><th>Taxable income</th><th class="r">New regime</th><th class="r">Old regime</th><th class="r">Lower by</th></tr></thead><tbody></tbody></table></div><div class="itx-more noprint"><button class="btn" type="button" data-itx="ttmore">Show all up to \u20b91 crore</button></div><p class="itx-ok itx-ttok" aria-live="polite"></p>'; }
    var age = ageNow(), rows = [], mine = 0, tiEl = $('#itc-cmp .cmp .reg dl dd'); if (tiEl) mine = num(tiEl.textContent);
    for (var l = 1; l <= 100; l++) rows.push(l * 100000);
    if (mine > 0 && rows.indexOf(mine) < 0) { rows.push(mine); rows.sort(function (a, b) { return a - b; }); }
    var h = rows.map(function (ti) {
      var n = ITC.taxOn(ti, 'new', age).total, o = ITC.taxOn(ti, 'old', age).total, d = o - n, far = ti > 3000000 && ti !== mine && !showAll;
      return '<tr data-ti="' + ti + '" tabindex="0"' + (ti === mine ? ' class="mine"' : '') + (far ? ' hidden' : '') + '><td><b>' + inr(ti) + '</b>' + (ti === mine ? '<small>your taxable income (new regime)</small>' : '') + '</td><td class="r' + (d > 0 ? ' lo' : '') + '">' + inr(n) + '</td><td class="r' + (d < 0 ? ' lo' : '') + '">' + inr(o) + '</td><td class="r">' + (d === 0 ? 'Same' : (d > 0 ? 'New ' : 'Old ') + inr(Math.abs(d))) + '</td></tr>';
    }).join('');
    $('tbody', card).innerHTML = h; var mb = $('.itx-more', card); if (mb) mb.hidden = showAll;
  }
  function ttLine(tr) { var ti = +tr.getAttribute('data-ti'), age = ageNow(), n = ITC.taxOn(ti, 'new', age).total, o = ITC.taxOn(ti, 'old', age).total; return 'Taxable income ' + inr(ti) + ' \u2192 tax ' + inr(n) + ' (new regime) \u00b7 ' + inr(o) + ' (old regime), Tax Year 2026\u201327 \u2013 ' + PAGE; }
  function copyText(s, ok) { var done = function () { if (ok) { ok.textContent = 'Copied \u2713 ' + s.split(' \u2013 ')[0]; setTimeout(function () { ok.textContent = ''; }, 3000); } }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, function () { fallback(s); done(); }); else { fallback(s); done(); } }
  R.addEventListener('click', function (e) {
    var tr = e.target.closest && e.target.closest('#itc-ttab tbody tr'); if (tr) { $$('#itc-ttab tr.sel').forEach(function (x) { x.classList.remove('sel'); }); tr.classList.add('sel'); copyText(ttLine(tr), $('#itc-ttab .itx-ttok')); return; }
    var m = e.target.closest && e.target.closest('[data-itx="ttmore"]'); if (m) { showAll = true; ttab(); }
  });
  R.addEventListener('keydown', function (e) { var tr = e.target.closest && e.target.closest('#itc-ttab tbody tr'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tr.click(); } });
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

  /* ---------- advance tax planner ---------- */
  var P = { tax: null, tds: null, paid: [0, 0, 0, 0], edited: false };
  var DUE = [['15 June 2026', 0.15, 0.03, 0.12], ['15 September 2026', 0.45, 0.03, 0.36], ['15 December 2026', 0.75, 0.03, 0], ['15 March 2027', 1, 0.01, 0]];
  function fromCalc() {
    var t = num(kv('k4')), k3 = $('.kpi.k3 .kc'), tds = k3 ? num((k3.textContent.match(/\u20b9[\d,]+/) || [''])[0]) : 0;
    return { tax: t, tds: Math.min(tds, t) };
  }
  function fmt(x) { return x ? Math.round(x).toLocaleString('en-IN') : ''; }
  function planner() {
    var card = document.getElementById('itc-advtax'); if (!card) return;
    var box = $('.itx-pl', card);
    if (!box) { box = document.createElement('div'); box.className = 'itx-pl noprint'; var sub = $('.sub', card); card.insertBefore(box, sub ? sub.nextSibling : card.firstChild);
      box.innerHTML = '<div class="itx-plh"><b>Advance tax planner</b><span>Filled in from your Calculator tab results \u2013 change any amount</span></div>' +
        '<div class="itx-pg"><label>Total tax for the year<input data-pl="tax" inputmode="numeric" type="text"></label><label>TDS / TCS for the year<input data-pl="tds" inputmode="numeric" type="text"></label><div class="itx-net"><span>Advance tax payable</span><b data-pl="net"></b></div></div>' +
        '<div class="itx-pmsg"></div><div class="tw"><table class="gt itx-pt"><thead><tr><th>Due date</th><th class="r">Pay by then (cumulative)</th><th class="r">This instalment</th><th class="r">Paid so far <small>cumulative</small></th><th class="r">Sec 425 interest</th></tr></thead><tbody></tbody><tfoot></tfoot></table></div>' +
        '<p class="itx-pn"></p><div class="itx-pa"><button class="btn" type="button" data-itx="plreset">Refill from calculator</button></div>';
    }
    if (!P.edited || P.tax === null) { var f = fromCalc(); P.tax = f.tax; P.tds = f.tds; }
    var tIn = $('[data-pl="tax"]', box), dIn = $('[data-pl="tds"]', box);
    if (document.activeElement !== tIn) tIn.value = fmt(P.tax); if (document.activeElement !== dIn) dIn.value = fmt(P.tds);
    var net = Math.max(0, P.tax - P.tds), msg = $('.itx-pmsg', box), age = ageNow(), rows = '', tot = 0, prevReq = 0;
    $('[data-pl="net"]', box).textContent = inr(net);
    var senior = age === '60' || age === '80';
    if (net < 10000) { msg.className = 'itx-pmsg good'; msg.innerHTML = '\u2713 <b>No advance tax needed.</b> Tax payable after TDS/TCS is below \u20b910,000 (Sec 404, formerly 208). Pay any balance as self-assessment tax before filing your return.'; }
    else if (senior) { msg.className = 'itx-pmsg good'; msg.innerHTML = '\u2713 <b>Senior citizen:</b> a resident aged 60 or more with no business or professional income does not have to pay advance tax (Sec 403(3), formerly 207). Pay the balance as self-assessment tax before filing. The schedule below applies only if you have business income.'; }
    else { msg.className = 'itx-pmsg'; msg.innerHTML = 'Pay <b>' + inr(net) + '</b> in four instalments on the income tax portal (e-Pay Tax \u2192 Advance Tax). Enter what you have paid to see any interest.'; }
    DUE.forEach(function (d, i) {
      var req = net * d[1], inst = req - prevReq, paid = P.paid[i] || 0, short = Math.max(0, req - paid), safe = d[3] && paid >= net * d[3], intr = net >= 10000 && !senior && !safe ? short * d[2] : 0;
      tot += intr; prevReq = req;
      rows += '<tr><td><b>' + d[0] + '</b><small>' + Math.round(d[1] * 100) + '% of the year</small></td><td class="r">' + inr(req) + '</td><td class="r">' + inr(inst) + '</td><td class="r"><input data-pi="' + i + '" inputmode="numeric" type="text" value="' + fmt(paid) + '" placeholder="0" aria-label="Advance tax paid by ' + d[0] + '"></td><td class="r' + (intr ? ' due' : '') + '">' + (intr ? inr(intr) + '<small>' + Math.round(d[2] * 100) + '% on ' + inr(short) + '</small>' : (short && safe ? '<small>Nil \u2013 ' + Math.round(d[3] * 100) + '% paid</small>' : '\u2713 Nil')) + '</td></tr>';
    });
    $('tbody', box).innerHTML = rows; var need = net >= 10000 && !senior; $('.itx-pt', box).closest('.tw').hidden = !need; $('.itx-pn', box).hidden = !need;
    $('tfoot', box).innerHTML = '<tr><td colspan="4"><b>Estimated interest under Sec 425</b> (formerly 234C)</td><td class="r"><b>' + inr(tot) + '</b></td></tr>';
    var paidAll = Math.max.apply(null, P.paid.map(function (x) { return +x || 0; })), short90 = net >= 10000 && !senior && paidAll < 0.9 * net ? net - paidAll : 0;
    $('.itx-pn', box).innerHTML = short90 ? '<b>Sec 424</b> (formerly 234B): advance tax paid by 31 March 2027 (' + inr(paidAll) + ') is below 90% of ' + inr(net) + '. Interest of 1% a month runs on ' + inr(short90) + ' from 1 April 2027 \u2013 about <b>' + inr(short90 * 0.04) + '</b> if you pay with your return in July 2027 (4 months).' : 'Sec 424 (formerly 234B) interest does not apply once at least 90% of the tax is paid by 31 March 2027.';
  }
  R.addEventListener('input', function (e) {
    var t = e.target, k = t.getAttribute && (t.getAttribute('data-pl') || t.getAttribute('data-pi')); if (k === null || k === undefined) return;
    var v = num(t.value);
    if (t.hasAttribute('data-pi')) { var i = +t.getAttribute('data-pi'); P.paid[i] = v; for (var j = i + 1; j < 4; j++) if ((P.paid[j] || 0) < v) P.paid[j] = v; }
    else { P[k] = v; P.edited = true; }
    clearTimeout(P.t); P.t = setTimeout(function () { var a = document.activeElement, id = a && (a.getAttribute('data-pi') || a.getAttribute('data-pl')), pos = a && a.selectionStart; planner(); if (a && a.hasAttribute('data-pi')) { var n = $('#itc-advtax [data-pi="' + id + '"]'); if (n) { n.focus(); try { n.setSelectionRange(n.value.length, n.value.length); } catch (x) {} } } }, 350);
  });
  R.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-itx="plreset"]'); if (b) { P.edited = false; P.paid = [0, 0, 0, 0]; planner(); } });

  /* ---------- deductions filter ---------- */
  R.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dedf]'); if (!b) return; var f = b.getAttribute('data-dedf');
    $$('#itc-ded [data-dedf]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('#itc-ded tbody tr').forEach(function (tr) { var r = tr.getAttribute('data-reg'); tr.hidden = !(f === 'all' || (f === 'new' && r === 'both') || (f === 'old' && r === 'old')); });
  });

  /* ---------- tabs: calculator and reference sections shown one at a time ---------- */
  var TABS = [['calc', 'calculator', '\ud83e\uddee', 'Calculator'], ['ttab', 'tax-table', '\ud83d\udccb', 'Tax Table'], ['adv', 'advance-tax', '\ud83d\udcb0', 'Advance Tax'], ['slab', 'tax-guide', '\ud83d\udcd6', 'Tax Guide'], ['ded', 'deductions', '\ud83d\udcc2', 'Deductions'], ['due', 'due-dates', '\ud83d\udcc5', 'ITR Due Dates'], ['faq', 'faqs', '\u2753', 'FAQs']];
  var curTab = 'calc';
  function panelOf(el) {
    var id = el.id;
    if (id === 'itc-ttab') return 'ttab'; if (id === 'itc-advtax') return 'adv'; if (id === 'itc-ded') return 'ded'; if (id === 'itc-due') return 'due'; if (id === 'itc-faq' || id === 'itc-related') return 'faq';
    if (id === 'itc-glance') return 'calc';
    var h = el.querySelector('.h2'); if (h && /does not cover/i.test(h.textContent)) return 'calc';
    return 'slab';
  }
  function setTab(k, scroll) {
    curTab = k; var bar = document.getElementById('itx-tabs'); if (!bar) return;
    $$('[data-itxt]', bar).forEach(function (b) { var on = b.getAttribute('data-itxt') === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var calc = k === 'calc';
    [$('.modes'), document.getElementById('itc-ws'), $('main.itc-res')].forEach(function (e) { if (e) e.classList.toggle('itx-hide', !calc); });
    var gd = document.getElementById('itc-guide'); if (gd) { [].forEach.call(gd.children, function (c) { c.classList.toggle('itx-hide', panelOf(c) !== k); }); }
    var t = TABS.filter(function (x) { return x[0] === k; })[0];
    if (scroll) try { history.replaceState(null, '', calc ? location.pathname + location.search : '#' + t[1]); } catch (x) {}
    if (scroll) { var top = bar.getBoundingClientRect().top + window.scrollY - 76; if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' }); }
    if (k === 'adv') planner(); if (k === 'ttab') ttab();
  }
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

  addShare(); addAct(); stair(); ttab(); planner(); tabs();
  var cm = document.getElementById('itc-cmp'); if (cm && window.MutationObserver) new MutationObserver(function () { stair(); ttab(); planner(); }).observe(cm, { childList: true });
})();
