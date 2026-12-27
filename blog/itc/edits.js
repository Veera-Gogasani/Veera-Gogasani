// Each edit: [find, replace]; each find must occur exactly once.
var TIP = function (t) { return '<span class="tip" tabindex="0" data-tip="' + t + '" role="button" aria-label="More information">i</span>'; };
var OTH_CARD = '\n  <div class="sub-card" data-show="direct" id="itc-othcard">\n' +
'    <div class="h4"><span class="hi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></span>Other income (Interest, Freelance, Dividend) ' + TIP('Income other than salary earned during the tax year (1 April to 31 March). It is added to your salary and taxed at your slab rate in both regimes. Your employer deducts TDS only on salary unless you declare this income, so any extra tax is paid as advance tax or when you file your return.') + '</div>\n' +
'    <div class="hint" style="margin-top:0">Annual amounts for the year. Optional – leave 0 if you have none.</div>\n' +
'    <div class="ded">\n' +
'      <div class="lb">Savings account interest ' + TIP('Interest credited to all your savings bank accounts during the year (see your bank statement or AIS). Old regime: up to ₹10,000 is deductible – Sec 153 (Formerly 80TTA); for age 60+, up to ₹50,000 with deposit interest – Sec 154 (Formerly 80TTB).') + '<small>All savings bank accounts</small></div><input type="text" inputmode="numeric" data-k="intSav" value="0" aria-label="Savings account interest">\n' +
'      <div class="lb">Fixed / recurring deposit interest ' + TIP('Interest earned on fixed deposits, recurring deposits and post office deposits during the year, even if it is reinvested or not yet paid out. TDS already deducted by the bank counts towards your tax. Old regime, age 60+: included in the ₹50,000 limit – Sec 154 (Formerly 80TTB).') + '<small>FD, RD, post office deposits</small></div><input type="text" inputmode="numeric" data-k="intFD" value="0" aria-label="Fixed and recurring deposit interest">\n' +
'      <div class="lb">Dividends from shares &amp; mutual funds ' + TIP('Dividends received from shares and mutual funds during the year. They are added to your income and taxed at slab rates. TDS deducted by the company or fund counts towards your tax. Do not enter profit from selling shares or funds – that is capital gains, taxed at special rates.') + '<small>Taxed at your slab rate</small></div><input type="text" inputmode="numeric" data-k="divInc" value="0" aria-label="Dividend income">\n' +
'      <div class="lb">Freelance / other income (net) ' + TIP('Income from freelancing, consulting, tuition, part-time work or rent received, after related expenses. Enter the taxable (net) amount. Having business or professional income changes how you choose the old regime – see the notes below.') + '<small>Consulting, tuition, side work – after expenses</small></div><input type="text" inputmode="numeric" data-k="freeInc" value="0" aria-label="Freelance or other income">\n' +
'    </div>\n' +
'    <div class="words" id="itc-othw"></div>\n' +
'    <div class="hint">Capital gains from selling shares, mutual funds or property are taxed at special rates and are not included.</div>\n' +
'  </div>';
module.exports = {
  card: OTH_CARD,
  js: [
    // defaults + numeric keys
    ["intSav: 0, intFD: 0, ddSevere", "intSav: 0, intFD: 0, divInc: 0, freeInc: 0, ddSevere"],
    ["'intSav', 'intFD', 'oldTotal'", "'intSav', 'intFD', 'divInc', 'freeInc', 'oldTotal'"],
    // sync: show total other income
    ["$('#itc-targetw').textContent = words(st.target) + (st.target ? ' tax a year' : '');",
     "$('#itc-targetw').textContent = words(st.target) + (st.target ? ' tax a year' : '');\n    var othT = (+st.intSav || 0) + (+st.intFD || 0) + (+st.divInc || 0) + (+st.freeInc || 0), othW = $('#itc-othw'); if (othW) othW.textContent = othT ? 'Total other income ' + inr(othT) + ' a year' : '';"],
    // engine compute
    ["      var d = deductions(rg, S, p, ptA), inc = G + erNPS + (+p.intSav || 0) + (+p.intFD || 0);\n      res[rg] = { income: inc, ded: d, tax: taxOn(inc - d.total, rg, p.age) };",
     "      var d = deductions(rg, S, p, ptA), inc = G + erNPS + oth;\n      res[rg] = { income: inc, ded: d, tax: taxOn(inc - d.total, rg, p.age) };\n      if (oth > 0) { var p0 = Object.assign({}, p, { intSav: 0, intFD: 0, divInc: 0, freeInc: 0 }), d0 = deductions(rg, S, p0, ptA); res[rg].taxSal = taxOn(G + erNPS - d0.total, rg, p.age).total; } else res[rg].taxSal = res[rg].tax.total;"],
    ["var G = g * 12, erNPS = +p.erNPS || 0, res = {};", "var G = g * 12, erNPS = +p.erNPS || 0, res = {}, oth = (+p.intSav || 0) + (+p.intFD || 0) + (+p.divInc || 0) + (+p.freeInc || 0);"],
    ["var sel = res[p.regime], taxA = sel.tax.total, tdsM = Math.round(taxA / 12);",
     "var sel = res[p.regime], taxA = sel.tax.total, taxSalA = sel.taxSal, othTax = Math.max(0, taxA - taxSalA), tdsM = Math.round(taxSalA / 12);"],
    ["var takeA = G - S.eePF * 12 - S.eeESI * 12 - ptA - taxA;", "var takeA = G - S.eePF * 12 - S.eeESI * 12 - ptA - taxSalA;"],
    ["grossA: G, dedA: S.eePF * 12 + S.eeESI * 12 + ptA + taxA, errors: errors };",
     "grossA: G, dedA: S.eePF * 12 + S.eeESI * 12 + ptA + taxSalA, othA: oth, taxSalA: taxSalA, othTax: othTax, errors: errors };"],
    // reverse mode: salary only
    ["var q = Object.assign({}, p, { basis: 'gross' });", "var q = Object.assign({}, p, { basis: 'gross', intSav: 0, intFD: 0, divInc: 0, freeInc: 0 });"],
    // KPIs
    ["inr(c.tdsM), inr(c.taxA) + ' a year \\u00f7 12') +",
     "inr(c.tdsM), inr(c.taxSalA) + ' a year \\u00f7 12' + (c.othTax ? ' \\u00b7 salary only' : '')) +"],
    ["'<div><span>Annual gross salary</span><b>' + inr(c.grossA) + '</b></div>' +",
     "'<div><span>Annual gross salary</span><b>' + inr(c.grossA) + '</b></div>' +\n      (c.othA ? '<div><span>Other income' + tipH('Interest, dividends and freelance income entered above. Added to taxable income in both regimes.') + '</span><b>' + inr(c.othA) + '</b></div><div><span>Extra tax on other income' + tipH('Total tax minus the tax on salary alone. Your employer deducts TDS only on salary, so pay this as advance tax or self-assessment tax, unless you declare the income to your employer. TDS already deducted by the bank or company counts towards it.') + '</span><b>' + inr(c.othTax) + '</b></div>' : '') +"],
    ["k('k1', 'wallet', 'Monthly take-home', 'Gross salary minus employee PF, employee ESI, Professional Tax and monthly TDS.'",
     "k('k1', 'wallet', 'Monthly take-home', 'Gross salary minus employee PF, employee ESI, Professional Tax and monthly TDS on salary. Other income and the tax on it are not included in take-home.'"],
    // taxable income breakdown tooltip
    ["if (intF) h += L('Add: FD / deposit interest', '+ ' + inr(intF));\n    if (erNPS || intS || intF) h += L('= Gross total income', inr(r.income), 'ss');",
     "if (intF) h += L('Add: FD / deposit interest', '+ ' + inr(intF));\n    if (+p.divInc) h += L('Add: Dividend income', '+ ' + inr(+p.divInc));\n    if (+p.freeInc) h += L('Add: Freelance / other income', '+ ' + inr(+p.freeInc));\n    if (erNPS || intS || intF || +p.divInc || +p.freeInc) h += L('= Gross total income', inr(r.income), 'ss');"],
    // tax computation table
    ["var bi = (+st.intSav || 0) + (+st.intFD || 0); if (bi) h += row('Add: bank interest income (savings / deposits)', inr(bi));",
     "var P = lastCalc && lastCalc.p ? lastCalc.p : st; if (+P.intSav) h += row('Add: savings account interest', inr(P.intSav)); if (+P.intFD) h += row('Add: fixed / recurring deposit interest', inr(P.intFD)); if (+P.divInc) h += row('Add: dividend income', inr(P.divInc)); if (+P.freeInc) h += row('Add: freelance / other income', inr(P.freeInc)); if (r.income !== c.grossA) h += row('Gross total income', inr(r.income), 'tot');"],
    ["h += row('Total tax payable (rounded to nearest \\u20b910)', inr(T.total), 'key') + '</tbody></table></div>';",
     "h += row('Total tax payable (rounded to nearest \\u20b910)', inr(T.total), 'key');\n    if (r.taxSal !== T.total) h += row('Of which: tax on salary (employer TDS)', inr(r.taxSal)) + row('Of which: extra tax due to other income (advance tax / self-assessment)', inr(T.total - r.taxSal));\n    h += '</tbody></table></div>';"],
    // PDF
    ["      if (bi) b.push(['Add: bank interest income', R(rs(bi))]);",
     "      if (+p.intSav) b.push(['Add: savings account interest', R(rs(p.intSav))]);\n      if (+p.intFD) b.push(['Add: fixed / recurring deposit interest', R(rs(p.intFD))]);\n      if (+p.divInc) b.push(['Add: dividend income', R(rs(p.divInc))]);\n      if (+p.freeInc) b.push(['Add: freelance / other income', R(rs(p.freeInc))]);"],
    ["body.push(['Less: income tax (TDS)', R(rs(-c.tdsM)), R(rs(-c.taxA))]);",
     "body.push(['Less: income tax (TDS)', R(rs(-c.tdsM)), R(rs(-c.taxSalA))]);"]
  ]
};
