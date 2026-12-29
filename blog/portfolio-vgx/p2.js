/* Phase 2: month-end close walkthrough + mini visuals */
(function(){
var R=document.getElementById('vgp');if(!R)return;
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function fmt(n){return Math.round(n).toLocaleString('en-IN')}
/* month-end close */
var cp=R.querySelector('.vx-cp');
if(cp){
 var items=[].slice.call(cp.querySelectorAll('.vx-cl li')),st=cp.querySelector('.vx-cst'),stamp=cp.querySelector('.vx-stamp'),
 mt=cp.querySelector('[data-to="1284"]'),je=cp.querySelector('[data-to="212"]'),vr=cp.querySelector('.vx-var'),dy=cp.querySelector('.vx-day'),cr=cp.querySelector('.vx-comp'),rv=cp.querySelector('.vx-rev2'),tm=[],raf=0,played=false;
 function reset(){tm.forEach(clearTimeout);tm=[];cancelAnimationFrame(raf);cp.classList.remove('run','done');items.forEach(function(li){li.classList.remove('ok','now')});mt.textContent='0';je.textContent='0';vr.textContent='₹'+fmt(184620);dy.textContent='D+0';cr.textContent='0%';rv.textContent='Pending';rv.classList.remove('ok');st.textContent='Ready';stamp.textContent=''}
 function finish(){items.forEach(function(li){li.classList.remove('now');li.classList.add('ok')});mt.textContent=fmt(1284);je.textContent=fmt(212);vr.textContent='₹0';dy.textContent='D+5';cr.textContent='100%';rv.textContent='Completed \u2713';rv.classList.add('ok');cp.classList.remove('run');cp.classList.add('done');st.textContent='Closed';stamp.textContent='\u2713 Books closed on day 5 – MIS pack sent to the CEO & MD'}
 function play(){reset();played=true;if(red){finish();return}cp.classList.add('run');st.textContent='Running';var step=1000,t0=performance.now(),total=step*items.length;
  items.forEach(function(li,i){tm.push(setTimeout(function(){if(i)items[i-1].classList.replace('now','ok');li.classList.add('now');dy.textContent='D+'+Math.min(5,Math.ceil((i+1)*5/items.length))},i*step))});
  tm.push(setTimeout(finish,total));
  (function f(t){var k=Math.min(1,(t-t0)/total);mt.textContent=fmt(1284*Math.min(1,k*2.2));je.textContent=fmt(212*k);vr.textContent='₹'+fmt(184620*(1-Math.min(1,k*1.15)));cr.textContent=Math.round(100*k)+'%';if(k>.85&&rv.textContent==='Pending')rv.textContent='In review';if(k<1)raf=requestAnimationFrame(f)})(t0)}
 cp.parentNode.querySelector('.vx-run').addEventListener('click',play);
 var how=cp.querySelector('.vx-howto');
 function pause(){if(!cp.classList.contains('run'))return;tm.forEach(clearTimeout);tm=[];cancelAnimationFrame(raf);cp.classList.remove('run');st.textContent='Paused'}
 function pick(li){var on=!li.classList.contains('sel');items.forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-expanded','false')});pause();
  if(on){li.classList.add('sel');li.setAttribute('aria-expanded','true');how.innerHTML='<b>'+('0'+(items.indexOf(li)+1)).slice(-2)+' \u00b7 How:</b> '+li.getAttribute('data-note')}else how.innerHTML='<span>Tip: click any step to see how I handle it.</span>'}
 items.forEach(function(li){li.tabIndex=0;li.setAttribute('role','button');li.setAttribute('aria-expanded','false');li.addEventListener('click',function(){pick(li)});li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(li)}})});
 cp.parentNode.querySelector('.vx-run').addEventListener('click',function(){items.forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-expanded','false')});how.innerHTML='<span>Tip: click any step to see how I handle it.</span>'});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(es[0].isIntersecting&&!played)play()},{threshold:.35}).observe(cp);else finish();
}
/* mini visuals inside Areas of Expertise cards */
function ok(t){return '<span class="ok">'+t+'</span>'}
var V=[
 [/^Multi-Entity/,'<div class="row"><span>India Pvt Ltd</span><b data-n="4826450"></b></div><div class="row"><span>US Inc (USD)</span><b data-n="612380"></b></div><div class="row"><span>LLP</span><b data-n="918200"></b></div><div class="row"><span>Consolidated</span>'+ok('\u2713 Eliminated')+'</div>'],
 [/^Financial Reporting/,'<div class="bars"><i data-h="38"></i><i data-h="46"></i><i data-h="41"></i><i data-h="55"></i><i data-h="52"></i><i data-h="63"></i><i data-h="60"></i><i data-h="71"></i><i data-h="68"></i><i data-h="80"></i><i data-h="77"></i><i class="a" data-h="92"></i></div>'],
 [/^India Payroll/,'<div class="chips"><span>EPF</span><span>ESI</span><span>PT</span><span>TDS</span><span>NPS</span><span>LWF</span><span>Gratuity</span></div><span class="lab">Pay run</span><div class="run"><em></em></div>'],
 [/^USA Payroll/,'<div class="cal">'+(function(){var s='';for(var d=1;d<=16;d++){var p=d===8||d===16;s+='<span'+(p?' class="pd"':'')+'>'+(p?(d===8?'15':'30'):'')+'</span>'}return s})()+'</div><div class="chips" style="margin-top:8px"><span>941</span><span>940</span><span>W-2</span><span>W-4</span><span>I-9</span></div>'],
 [/^USA Corporate/,'<div class="chips"><span>1120</span><span>1120-S</span><span>1099-NEC</span><span>945</span><span>Sales tax</span></div><span class="lab">Schedules ready for the CPA</span>'],
 [/^GST/,'<div class="row"><span>GSTR-1</span>'+ok('Filed')+'</div><div class="row"><span>GSTR-3B</span>'+ok('Filed')+'</div><div class="row"><span>GSTR-2B vs books</span>'+ok('Reconciled')+'</div><div class="row"><span>TDS 26Q</span>'+ok('Filed')+'</div>'],
 [/^Audit/,'<div class="row"><span>Ledger scrutiny</span>'+ok('\u2713')+'</div><div class="row"><span>Schedules &amp; workings</span>'+ok('\u2713')+'</div><div class="row"><span>Auditor queries</span>'+ok('\u2713')+'</div><div class="row"><span>Data room</span>'+ok('\u2713')+'</div>'],
 [/^Budgeting/,'<div class="bars"><i data-h="60"></i><i class="a" data-h="56"></i><i data-h="64"></i><i class="a" data-h="66"></i><i data-h="70"></i><i class="a" data-h="68"></i><i data-h="74"></i><i class="a" data-h="79"></i><i data-h="78"></i><i class="a" data-h="76"></i></div>'],
 [/^AP, AR/,'<div class="match"><span>Bank ₹42,500</span><em>\u2713</em><span>Books ₹42,500</span><span>Bank ₹1,18,900</span><em>\u2713</em><span>Books ₹1,18,900</span><span>Card $2,340</span><em>\u2713</em><span>Books $2,340</span><span>Bank ₹9,750</span><em>\u2713</em><span>Books ₹9,750</span></div>'],
 [/^Process Automation/,'<div class="flow"><span>Excel</span><span>SharePoint</span><span>Power BI</span><i></i></div>']
];
var cards=[].slice.call(R.querySelectorAll('#vgp-expertise .vp-card'));
cards.forEach(function(c){var h=c.querySelector('h3');if(!h)return;var m=null;V.forEach(function(v){if(!m&&v[0].test(h.textContent.trim()))m=v});if(!m)return;
 var d=document.createElement('div');d.className='vx-mv';d.setAttribute('aria-hidden','true');d.innerHTML=m[1];var ico=c.querySelector('.vp-ico');c.insertBefore(d,ico?ico.nextSibling:h)});
function animate(d,on){d.classList.toggle('on',on);
 [].forEach.call(d.querySelectorAll('[data-n]'),function(b){var n=+b.getAttribute('data-n');if(!on){b.textContent='0';return}if(red){b.textContent=fmt(n);return}var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400);b.textContent=fmt(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)});
 [].forEach.call(d.querySelectorAll('.bars i'),function(i,k){setTimeout(function(){i.style.height=on?i.getAttribute('data-h')+'%':'0'},red?0:k*70)});
 [].forEach.call(d.querySelectorAll('.chips span,.cal span.pd,.match em'),function(s,k){setTimeout(function(){s.classList.toggle('on',on)},red?0:250+k*220)});
 [].forEach.call(d.querySelectorAll('.ok'),function(s,k){s.style.transitionDelay=on?(red?0:(200+k*300))+'ms':'0ms'})}
var mvs=[].slice.call(R.querySelectorAll('.vx-mv'));
if('IntersectionObserver' in window){var mio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){animate(e.target,true);mio.unobserve(e.target)}})},{threshold:.5});mvs.forEach(function(d){mio.observe(d)})}else mvs.forEach(function(d){animate(d,true)});
})();
