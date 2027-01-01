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

  addShare(); addAct(); stair();
  var cm = document.getElementById('itc-cmp'); if (cm && window.MutationObserver) new MutationObserver(function () { stair(); }).observe(cm, { childList: true });
})();
