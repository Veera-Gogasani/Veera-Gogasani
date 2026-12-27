var TIPTXT = 'Capped: PF on basic up to the ₹25,000 statutory wage ceiling (from 17 Sep 2026), so max ₹3,000 a month each from employee and employer. Custom: enter your own employee PF as a % of basic (for example 12%, or 13% with voluntary PF) or as a fixed yearly amount (for example if you joined mid-year or contribute a fixed sum). Not covered: no PF. Employer PF is part of CTC; employee PF is deducted from salary and counts under Sec 123 (Formerly 80C) in the old regime.';
module.exports = {
  html: [
    ['<button type="button" data-v="full" aria-pressed="false">Full basic</button>', '<button type="button" data-v="custom" aria-pressed="false">Custom</button>'],
  ],
  tipRe: 'Capped: PF on basic up to the ₹25,000 statutory wage ceiling[^"]*',
  tip: TIPTXT,
  panel: '\n    <div id="itc-pfcust" class="hide" style="margin-top:10px">\n' +
    '      <div class="seg" data-seg="pfMode" role="group"><button type="button" data-v="pct" class="on" aria-pressed="true">% of basic</button><button type="button" data-v="amt" aria-pressed="false">Fixed yearly amount</button></div>\n' +
    '      <div id="itc-pfpctw" style="margin-top:8px"><div class="money"><span>%</span><input type="text" inputmode="decimal" data-k="pfPct" value="12" aria-label="Employee PF as percent of basic"></div></div>\n' +
    '      <div id="itc-pfamtw" class="hide" style="margin-top:8px"><div class="money"><span>₹</span><input type="text" inputmode="numeric" data-k="pfAmt" value="0" aria-label="Employee PF fixed yearly amount"></div></div>\n' +
    '      <div class="hint" id="itc-pfhint"></div>\n' +
    '    </div>',
  js: [
    ["pf: 'cap', state:", "pf: 'cap', pfMode: 'pct', pfPct: 12, pfAmt: 0, state:"],
    ["'intSav', 'intFD', 'divInc', 'freeInc', 'oldTotal'", "'intSav', 'intFD', 'divInc', 'freeInc', 'pfPct', 'pfAmt', 'oldTotal'"],
    ["$('#itc-ptmwrap').classList.toggle('hide', st.state !== 'OT');",
     "$('#itc-ptmwrap').classList.toggle('hide', st.state !== 'OT');\n    var pfc = $('#itc-pfcust'); if (pfc) { pfc.classList.toggle('hide', st.pf !== 'custom'); $('#itc-pfpctw').classList.toggle('hide', st.pfMode === 'amt'); $('#itc-pfamtw').classList.toggle('hide', st.pfMode !== 'amt'); $('#itc-pfhint').textContent = st.pfMode === 'amt' ? 'Employee PF for the whole year (e.g. joined mid-year or a fixed contribution). Employer PF is taken as the same amount.' : 'Employee PF as % of monthly basic \\u2013 e.g. 12, or 13 with voluntary PF. Employer PF stays at 12% of basic; any part above 12% is voluntary PF and is not matched.'; }"],
    ["'On full basic of ' + inr(S.basic) + ' a month.'",
     "(st.pfMode === 'amt' && st.pf === 'custom' ? 'Custom fixed amount: ' + inr(S.eePF * 12) + ' a year (' + inr(S.eePF) + ' a month); employer PF taken as the same.' : 'Custom ' + (st.pf === 'custom' ? (+st.pfPct || 0) : 12) + '% of basic (' + inr(S.basic) + ' a month)' + ((+st.pfPct || 0) > 12 && st.pf === 'custom' ? '; the part above 12% is voluntary PF, not matched by the employer.' : '.'))"],
    ["full: 'On full basic', none: 'Not covered' }[p.pf]",
     "full: 'On full basic', custom: (p.pfMode === 'amt' ? 'Custom - fixed Rs. ' + Math.round(+p.pfAmt || 0).toLocaleString('en-IN') + ' a year' : 'Custom - ' + (+p.pfPct || 0) + '% of basic'), none: 'Not covered' }[p.pf]"]
  ],
  engRe: "var pfWage = p\\.pf === 'none' \\? 0 : p\\.pf === 'cap' \\? Math\\.min\\(basic, RULES\\.pfCeil\\) : basic;\\s*var eePF = Math\\.round\\(pfWage \\* RULES\\.pfRate\\), erPF = eePF;",
  eng: "var pfWage, eePF, erPF;\n    if (p.pf === 'custom' && p.pfMode === 'amt') { pfWage = basic; eePF = Math.round(Math.max(0, +p.pfAmt || 0) / 12); erPF = eePF; }\n    else if (p.pf === 'custom' || p.pf === 'full') { var pc = p.pf === 'full' ? 12 : Math.min(100, Math.max(0, +p.pfPct || 0)); pfWage = basic; eePF = Math.round(basic * pc / 100); erPF = Math.round(basic * Math.min(pc, 12) / 100); }\n    else { pfWage = p.pf === 'none' ? 0 : Math.min(basic, RULES.pfCeil); eePF = Math.round(pfWage * RULES.pfRate); erPF = eePF; }"
};
