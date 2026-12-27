(function(){var D=document,g=function(i){return D.getElementById(i)};var RS='\u20b9';
function num(id){var e=g(id);if(!e)return 0;var v=parseFloat(e.value);return isFinite(v)&&v>0?v:0}
function inr(n){return RS+Math.round(+n||0).toLocaleString('en-IN')}
function rows(arr){return arr.map(function(a){return '<div'+(a[2]?' class="t"':'')+'><span>'+a[0]+'</span><b>'+a[1]+'</b></div>'}).join('')}
/* ---------- Gratuity (Code on Social Security, 2020) ---------- */
  var GR_CEIL = 2000000, grLast = null;
  function grL(n) { return n >= 1e7 ? '\u20b9' + (n / 1e7).toFixed(2) + ' Cr' : n >= 1e5 ? '\u20b9' + (n / 1e5).toFixed(2) + ' L' : inr(n); }
  function grCalc(o, yrs, mos, recvIn) {
    var months = yrs * 12 + mos, eligible = months >= (o.fte ? 12 : 60);
    var counted = o.cov ? yrs + (mos > 6 ? 1 : 0) : yrs;
    var formula = o.cov ? o.wages * 15 / 26 * counted : o.wages * 15 / 30 * counted;
    var cap = o.gov ? 2500000 : GR_CEIL, payable = eligible ? (o.gov ? Math.min(formula, cap) : formula) : 0;
    var recv = recvIn === null ? payable : recvIn, left = GR_CEIL - o.prior;
    var limit = o.cov ? formula : o.wages / 2 * yrs;
    var exempt = o.gov ? recv : (eligible ? Math.max(0, Math.min(recv, limit, left)) : 0);
    return { eligible: eligible, counted: counted, formula: formula, cap: cap, payable: payable, recv: recv, left: left, limit: limit, exempt: exempt, taxable: Math.max(0, recv - exempt) };
  }
  function grState() {
    var son = D.querySelector('[data-xg="grC"] .pill.on'), cov = !son || son.getAttribute('data-v') !== 'ncov';
    var o = { cov: cov, fte: g('grE').value === 'fte', gov: g('grG').value === 'gov', basic: num('grW'), total: num('grT2'), prior: Math.min(GR_CEIL, num('grP')) };
    o.wages = o.basic; o.wageNote = '';
    if (cov && o.total > o.basic && o.basic < o.total * 0.5) { o.wages = o.total * 0.5; o.wageNote = 'Raised to 50% of total pay (Code on Social Security rule).'; }
    o.yrs = Math.min(50, Math.floor(num('grY'))); o.mos = Math.min(11, Math.floor(num('grM')));
    o.hasRecv = g('grA').value !== ''; o.r = grCalc(o, o.yrs, o.mos, o.hasRecv ? num('grA') : null);
    o.miles = [];
    [1, 3, 5, 7, 10, 15, 20, 25, 30, 35, 40].forEach(function (y) { o.miles.push([y, grCalc(o, y, 0, null)]); });
    return o;
  }
  function gratuity() {
    var bad = [];
    ['grW', 'grY', 'grA', 'grT2', 'grP'].forEach(function (id) { var e = g(id), v = (e.value || '').trim(), n = +v; var b = (id === 'grW' && (v === '' || n <= 0)) || (v !== '' && (!isFinite(n) || n < 0)) || (id === 'grY' && n > 50); e.setAttribute('aria-invalid', b ? 'true' : 'false'); if (b) bad.push(id); });
    if (bad.length) { g('grOut').innerHTML = '<div class="grhl">Check the highlighted field</div><div class="grbig">&#8212;</div>'; g('grBk').innerHTML = ''; g('grTbl').innerHTML = ''; g('grMsg').innerHTML = ''; return; }
    var wr = g('grWr'), yr = g('grYr');
    if (D.activeElement !== wr) wr.value = Math.max(10000, Math.min(300000, num('grW')));
    if (D.activeElement !== yr) yr.value = Math.min(45, Math.floor(num('grY')));
    var o = grState(), r = o.r;
    g('grWl').textContent = o.cov ? 'Last drawn Basic + DA per month' : 'Average Basic + DA of the last 10 months';
    g('grRule').textContent = o.cov ? 'More than 6 months counts as a full year.' : 'Only completed years count; extra months are ignored.';
    var m = '';
    if (!r.eligible) m = (o.fte ? 'Fixed-term staff need at least 1 year of service.' : 'Permanent staff need at least 5 years of service.') + ' This does not apply on death or disablement.';
    else if (o.gov && r.formula > r.cap && !o.hasRecv) m = 'The formula gives ' + inr(r.formula) + '; government gratuity is limited to ' + inr(r.cap) + '.';
    else if (o.cov && r.formula > GR_CEIL && !o.hasRecv) m = 'The law makes ' + inr(GR_CEIL) + ' the maximum an employer must pay. The full ' + inr(r.formula) + ' is paid only if your employer\u2019s policy allows it. Only ' + inr(Math.min(r.formula, r.left)) + ' is tax-free; the balance of ' + inr(r.taxable) + ' is taxed as salary. If you got a different amount, enter it under More options &#8594; Gratuity received.';
    if (!o.cov && r.eligible) m += (m ? ' ' : '') + 'Not covered by the law: payment depends on your employer\u2019s policy or contract.';
    if (o.gov && r.eligible) m += (m ? ' ' : '') + 'Government gratuity follows its own service rules; use this as an estimate.';
    g('grMsg').innerHTML = m ? '<div class="xw">' + m + '</div>' : '';
    var tot = r.recv || 1, fp = r.recv ? r.exempt / tot * 100 : 0, tp = r.recv ? r.taxable / tot * 100 : 0;
    g('grOut').innerHTML = '<div class="grhl">' + (o.hasRecv ? 'Gratuity received' : 'Total gratuity (calculated entitlement)') + '</div><div class="grbig">' + inr(r.recv) + '</div>' +
      '<div class="grchips"><span class="grchip ' + (r.eligible ? 'ok">&#10003; Eligible' : 'no">&#10007; Not eligible yet') + '</span><span class="grchip">Service counted: ' + r.counted + ' yr' + (r.counted === 1 ? '' : 's') + '</span><span class="grchip">' + (o.cov ? '15/26 rule' : '15/30 rule') + '</span><span class="grchip">' + grL(r.recv) + '</span></div>' +
      '<div class="grbar" aria-hidden="true"><i class="f" style="width:' + fp + '%"></i><i class="t" style="width:' + tp + '%"></i></div>' +
      '<div class="grsplit"><div><em style="background:#22c55e"></em>Tax-free<b>' + inr(r.exempt) + '</b></div><div><em style="background:var(--gold)"></em>Taxable (as salary)<b>' + inr(r.taxable) + '</b></div><div>Monthly wages used<b>' + inr(o.wages) + '</b></div></div>';
    var rr = [
      [(o.cov ? 'Basic + DA per month' : 'Average Basic + DA (10 months)') + (o.wageNote ? ' *' : ''), inr(o.wages)],
      ['Years counted', r.counted + ' (' + o.yrs + 'y ' + o.mos + 'm)'],
      ['Basic pay &#215; ' + (o.cov ? '15/26' : '15/30') + ' &#215; ' + r.counted, inr(r.formula)]
    ];
    rr.push([o.gov ? 'Government maximum' : 'Maximum an employer must pay under the law', inr(o.gov ? r.cap : GR_CEIL)]);
    if (!o.gov) rr.push(['Tax-free limit available (&#8377;20 lakh lifetime' + (o.prior ? ' less ' + inr(o.prior) + ' used' : '') + ')', inr(r.left)]);
    if (!o.cov && !o.gov) rr.push(['Half-month average pay &#215; ' + o.yrs + ' completed years', inr(r.limit)]);
    rr.push([o.gov ? 'Tax: fully exempt for government employees' : 'Taxable = amount &#8722; least of the tax-free limits', inr(r.taxable), 1]);
    g('grBk').innerHTML = rows(rr) + (o.wageNote ? '<div><span>* ' + o.wageNote + '</span><b></b></div>' : '');
    var cur = o.yrs + (o.cov && o.mos > 6 ? 1 : 0);
    g('grTbl').innerHTML = o.miles.map(function (x) { var c = x[1]; return '<tr' + (x[0] === cur ? ' class="on"' : '') + '><td>' + x[0] + ' yr' + (x[0] === 1 ? '' : 's') +  + '</td><td>' + (c.eligible ? '<span style="color:#15803d;font-weight:700">Eligible</span>' : '<span style="color:#b91c1c">Not eligible</span>') + '</td><td>' + inr(c.payable) + '</td><td>' + inr(c.exempt) + '</td><td>' + (c.taxable ? '<span style="color:#b45309">' + inr(c.taxable) + '</span>' : (c.eligible ? 'Fully tax-free' : '&#8212;')) + '</td></tr>'; }).join('');
  }
  function grText(sep) {
    var o = grState(), r = o.r, L = [];
    L.push(['Gratuity estimate', 'Veeranjaneyulu Gogasani blog']);
    L.push(['Law', o.cov ? 'Covered (15/26)' : 'Not covered (15/30)']);
    L.push(['Employment', o.fte ? 'Fixed-term' : 'Permanent']); L.push(['Employer', o.gov ? 'Government' : 'Private / other']);
    L.push(['Monthly wages used', Math.round(o.wages)]); L.push(['Service', o.yrs + ' years ' + o.mos + ' months']); L.push(['Years counted', r.counted]);
    L.push(['Eligible', r.eligible ? 'Yes' : 'No']); L.push([o.hasRecv ? 'Gratuity received' : 'Gratuity', Math.round(r.recv)]);
    L.push(['Tax-free', Math.round(r.exempt)]); L.push(['Taxable', Math.round(r.taxable)]);
    if (sep === ',') { L.push([]); L.push(['Service (years)', 'Gratuity', 'Tax-free', 'Taxable']); o.miles.forEach(function (x) { L.push([x[0], Math.round(x[1].payable), Math.round(x[1].exempt), Math.round(x[1].taxable)]); }); }
    return L.map(function (a) { return a.map(function (c) { c = String(c); return sep === ',' && /[",]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(sep === ',' ? ',' : ': '); }).join('\r\n');
  }
  (function () {
    var dl = g('gratuity'); if (!dl) return;
    dl.addEventListener('input', function (e) { if (e.target.id === 'grWr') g('grW').value = e.target.value; if (e.target.id === 'grYr') g('grY').value = e.target.value; }, true);
    g('grCopy').addEventListener('click', function () { var b = this, t = grText(': '); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied \u2713'; setTimeout(function () { b.textContent = 'Copy summary'; }, 1600); }, function () { window.prompt('Copy the summary:', t); }); });
    g('grCsv').addEventListener('click', function () { var u = URL.createObjectURL(new Blob(['\ufeff' + grText(',')], { type: 'text/csv' })), a = D.createElement('a'); a.href = u; a.download = 'gratuity-estimate.csv'; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); });
    g('grPrint').addEventListener('click', function () {
      var w = window.open('', '_blank'); if (!w) return;
      var css = 'body{font:14px Arial,sans-serif;color:#14233D;margin:32px}h1{font-size:20px;color:#071A35}table{border-collapse:collapse;width:100%;margin:14px 0}td,th{border:1px solid #E2E8F3;padding:7px 10px;text-align:right}td:first-child,th:first-child{text-align:left}th{background:#071A35;color:#fff}.big{font-size:28px;font-weight:700;color:#071A35}small{color:#5B6B86}';
      w.document.write('<html><head><title>Gratuity estimate</title><style>' + css + '</style></head><body><h1>Gratuity Calculator \u2013 India</h1><div class="big">' + g('grOut').querySelector('.grbig').textContent + '</div><table>' + [].map.call(g('grBk').children, function (d) { return '<tr><td>' + d.children[0].innerHTML + '</td><td>' + (d.children[1] ? d.children[1].innerHTML : '') + '</td></tr>'; }).join('') + '</table><h3>Service milestones</h3><table><tr><th>Service</th><th>Status</th><th>Gratuity</th><th>Tax-free</th><th>Taxable</th></tr>' + g('grTbl').innerHTML + '</table><small>Estimate only. veeranjaneyulugogasani.blogspot.com</small></body></html>');
      w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 300);
    });
  })();

  

var dl=g('gratuity');var run=function(){setTimeout(gratuity,0)};dl.addEventListener('input',run);dl.addEventListener('change',run);
D.querySelector('[data-xg="grC"]').addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;[].forEach.call(this.querySelectorAll('.pill'),function(x){x.classList.toggle('on',x===b)});gratuity()});
window.__gr=gratuity;gratuity();})();