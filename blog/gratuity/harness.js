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
    g('grTbl').innerHTML = o.miles.map(function (x) { var c = x[1]; return '<tr' + (x[0] === cur ? ' class="on"' : '') + '><td>' + x[0] + ' yr' + (x[0] === 1 ? '' : 's') + '</td><td>' + (c.eligible ? '<span class="gok">Eligible</span>' : '<span class="gno">Not eligible</span>') + '</td><td>' + inr(c.payable) + '</td><td>' + inr(c.exempt) + '</td><td>' + (!c.eligible ? '&#8212;' : c.taxable ? '<span class="gtx">Taxable: ' + inr(c.taxable) + '</span>' : '<span class="gok">Fully tax-free</span>') + '</td></tr>'; }).join('');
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
      '<div class="grtiles"><div class="gt1"><span>Total gratuity payable</span><b>' + inr(r.recv) + '</b><small>' + (o.hasRecv ? 'Amount you received' : 'Calculated entitlement') + '</small></div>' +
      '<div class="gt2"><span>Tax-exempt gratuity</span><b>' + inr(r.exempt) + '</b><small>' + (o.gov ? 'Fully exempt (government)' : !r.eligible ? 'Not eligible yet' : 'Max ' + inr(r.left) + ' exemption') + '</small></div>' +
      '<div class="gt3"><span>Taxable gratuity</span><b>' + inr(r.taxable) + '</b><small>' + (r.taxable ? 'Excess over limit, taxed as salary' : 'Nothing taxable') + '</small></div></div>' +
      '<div class="grstat ' + (r.taxable ? 'tx' : 'ok') + '">' + (r.taxable ? 'Tax exemption status: partly taxable &#8211; ' + inr(r.taxable) + ' is added to your salary income' : r.eligible ? 'Tax exemption status: fully tax-free' : 'Tax exemption status: no gratuity due yet') + '</div>';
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
    g('grTbl').innerHTML = o.miles.map(function (x) { var c = x[1]; return '<tr' + (x[0] === cur ? ' class="on"' : '') + '><td>' + x[0] + ' yr' + (x[0] === 1 ? '' : 's') + '</td><td>' + (c.eligible ? '<span style="color:#15803d;font-weight:700">Eligible</span>' : '<span style="color:#b91c1c">Not eligible</span>') + '</td><td>' + inr(c.payable) + '</td><td>' + inr(c.exempt) + '</td><td>' + (c.taxable ? '<span style="color:#b45309">' + inr(c.taxable) + '</span>' : (c.eligible ? 'Fully tax-free' : '&#8212;')) + '</td></tr>'; }).join('');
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
    function grDoc() {
      var o = grState(), r = o.r, rs = function (n) { return 'Rs ' + Math.round(n).toLocaleString('en-IN'); };
      return { o: o, r: r, rs: rs, rows: [
        ['Employer covered by gratuity law', o.cov ? 'Covered (15/26)' : 'Not covered (15/30)'], ['Employment type', o.fte ? 'Fixed-term' : 'Permanent'], ['Employer type', o.gov ? 'Government' : 'Private / other'],
        [o.cov ? 'Last drawn Basic + DA per month' : 'Average Basic + DA (10 months)', rs(o.wages)], ['Service', o.yrs + ' years ' + o.mos + ' months'], ['Years counted', String(r.counted)], ['Eligible', r.eligible ? 'Yes' : 'No'],
        ['Total gratuity payable', rs(r.recv)], ['Tax-exempt gratuity', rs(r.exempt)], ['Taxable gratuity', rs(r.taxable)],
        ['Tax exemption status', r.taxable ? 'Partly taxable' : r.eligible ? 'Fully tax-free' : 'No gratuity due yet']],
        miles: o.miles.map(function (x) { var c = x[1]; return [x[0] + (x[0] === 1 ? ' yr' : ' yrs'), c.eligible ? 'Eligible' : 'Not eligible', rs(c.payable), rs(c.exempt), !c.eligible ? '-' : c.taxable ? 'Taxable: ' + rs(c.taxable) : 'Fully tax-free']; }) };
    }
    g('grPrint').addEventListener('click', function () {
      var d = grDoc(), td = function (a, h) { return '<tr>' + a.map(function (c) { return h ? '<th>' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; };
      var css = 'body{font:13px Arial,sans-serif;color:#14233D;margin:28px}h1{font-size:20px;color:#071A35;margin:0 0 4px}.k{display:flex;gap:10px;margin:14px 0}.k div{flex:1;border:1px solid #E2E8F3;border-radius:8px;padding:10px}.k b{display:block;font-size:18px;color:#071A35}.k small{color:#5B6B86}table{border-collapse:collapse;width:100%;margin:10px 0 16px}td,th{border:1px solid #E2E8F3;padding:6px 9px;text-align:left}th{background:#071A35;color:#fff}small.f{color:#5B6B86}';
      var html = '<html><head><title>Gratuity estimate</title><style>' + css + '</style></head><body><h1>Gratuity Calculator &#8211; India</h1><small class="f">Prepared on ' + new Date().toLocaleDateString('en-IN') + '</small>' +
        '<div class="k"><div>Total gratuity payable<b>' + d.rs(d.r.recv) + '</b><small>Calculated entitlement</small></div><div>Tax-exempt gratuity<b>' + d.rs(d.r.exempt) + '</b><small>Max Rs 20,00,000 lifetime</small></div><div>Taxable gratuity<b>' + d.rs(d.r.taxable) + '</b><small>Excess over limit</small></div></div>' +
        '<table>' + d.rows.map(function (x) { return td(x); }).join('') + '</table><h3>Gratuity across service milestones</h3><table>' + td(['Service', 'Status', 'Gratuity', 'Tax-exempt', 'Tax exemption status'], 1) + d.miles.map(function (x) { return td(x); }).join('') + '</table><small class="f">Estimate only. Check your employer&#8217;s policy. veeranjaneyulugogasani.blogspot.com</small></body></html>';
      var f = D.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; D.body.appendChild(f);
      f.contentDocument.open(); f.contentDocument.write(html); f.contentDocument.close();
      setTimeout(function () { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(function () { f.remove(); }, 2000); }, 300);
    });
    function grLoad(src) { return new Promise(function (ok, no) { var x = D.createElement('script'); x.src = src; x.onload = ok; x.onerror = no; D.head.appendChild(x); }); }
    g('grPdf').addEventListener('click', function () {
      var b = this; b.textContent = 'Preparing PDF\u2026';
      var go = function () {
        var d = grDoc(), J = window.jspdf.jsPDF, p = new J({ unit: 'pt', format: 'a4' });
        p.setFillColor(7, 26, 53); p.rect(0, 0, 595, 70, 'F'); p.setTextColor(255); p.setFontSize(18); p.text('Gratuity Calculator - India', 40, 42);
        p.setFontSize(9); p.text('Prepared on ' + new Date().toLocaleDateString('en-IN'), 40, 58);
        var k = [['Total gratuity payable', d.rs(d.r.recv), 'Calculated entitlement'], ['Tax-exempt gratuity', d.rs(d.r.exempt), 'Max Rs 20,00,000 lifetime'], ['Taxable gratuity', d.rs(d.r.taxable), 'Excess over limit']];
        k.forEach(function (t, i) { var x = 40 + i * 175; p.setDrawColor(226, 232, 243); p.setFillColor(i === 2 ? 255 : 243, i === 2 ? 247 : 246, i === 2 ? 235 : 252); p.roundedRect(x, 88, 165, 64, 6, 6, 'FD'); p.setTextColor(91, 107, 134); p.setFontSize(9); p.text(t[0], x + 10, 105); p.setTextColor(7, 26, 53); p.setFontSize(14); p.text(t[1], x + 10, 125); p.setTextColor(91, 107, 134); p.setFontSize(8); p.text(t[2], x + 10, 141); });
        p.autoTable({ startY: 168, body: d.rows, theme: 'grid', styles: { fontSize: 9 }, columnStyles: { 0: { fontStyle: 'bold', cellWidth: 230 } } });
        p.setTextColor(7, 26, 53); p.setFontSize(12); p.text('Gratuity across service milestones', 40, p.lastAutoTable.finalY + 26);
        p.autoTable({ startY: p.lastAutoTable.finalY + 34, head: [['Service', 'Status', 'Gratuity', 'Tax-exempt', 'Tax exemption status']], body: d.miles, theme: 'grid', styles: { fontSize: 9 }, headStyles: { fillColor: [7, 26, 53] } });
        p.setFontSize(8); p.setTextColor(91, 107, 134); p.text('Estimate only. Check your employer\'s policy. veeranjaneyulugogasani.blogspot.com', 40, p.lastAutoTable.finalY + 20);
        p.save('gratuity-estimate.pdf'); b.textContent = 'Download PDF';
      };
      if (window.jspdf && window.jspdf.jsPDF && window.jspdf.jsPDF.API.autoTable) return go();
      grLoad('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js').then(function () { return grLoad('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'); }).then(go, function () { b.textContent = 'Download PDF'; alert('Could not load the PDF tool. Please use Print and choose Save as PDF.'); });
    });
  })();

  

var dl=g('gratuity');var run=function(){setTimeout(gratuity,0)};dl.addEventListener('input',run);dl.addEventListener('change',run);
D.querySelector('[data-xg="grC"]').addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;[].forEach.call(this.querySelectorAll('.pill'),function(x){x.classList.toggle('on',x===b)});gratuity()});
window.__gr=gratuity;gratuity();})();