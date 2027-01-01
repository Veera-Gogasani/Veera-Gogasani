/* Explore All Articles: filter panel layout (categories in one row, topics in a collapsible dropdown) */
(function(){var H=document.getElementById('explorer');if(!H)return;
var SHORT={'Finance & Accounting':'Finance','Taxation & Compliance':'Taxation','Technology & AI':'Technology','Business & Entrepreneurship':'Business','Personal Insights':'Personal'};
var G=[['Ideas & Mindset','#D6336C',['Mind Matters','Frankly Speaking']],['Technology & Discovery','#008FB3',['Human vs Machine','Tech Simplified','Curiosity Lab']],['Money & Business','#C98600',['Money Talks','Business Unfiltered']],['Career & Growth','#0E7C66',['Career Compass','My Journey']],['Global Perspectives','#0B57D0',['World in Perspective']]];
function fix(b,short){var c=b.querySelector('.cnt'),v=b.getAttribute('data-v');if(!c)return;var n=c.textContent.replace(/[()]/g,'');b.textContent='';var t=document.createElement('span');t.className='ptx';t.textContent=(short&&SHORT[v])||v;var k=document.createElement('span');k.className='cnt';k.textContent=n;b.appendChild(t);b.appendChild(k);if(short&&SHORT[v])b.title=v}
function build(){var cat=H.querySelector('#dcat'),top=H.querySelector('#dtop');if(!cat||!top||H._vx||!top.querySelector('.pill'))return;H._vx=1;
 [].forEach.call(cat.querySelectorAll('.pill'),function(b){fix(b,true)});[].forEach.call(top.querySelectorAll('.pill'),function(b){fix(b,false)});
 var pl=document.createElement('div');pl.className='pl';[].slice.call(cat.querySelectorAll('.pill')).forEach(function(b){if(!b.getAttribute('data-v'))b.classList.add('pall');pl.appendChild(b)});cat.appendChild(pl);
 var bt={},total=0;[].forEach.call(top.querySelectorAll('.pill'),function(b){var v=b.getAttribute('data-v');bt[v]=b;if(v)total++});
 var pl2=document.createElement('div');pl2.className='pl';var all=bt[''];delete bt[''];all.classList.add('pall');all.textContent='All topics';
 var tg=document.createElement('button');tg.type='button';tg.className='ttg';tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-controls','vx-tp');pl2.appendChild(tg);
 var rows=H.querySelectorAll('.dir-tools>.dir-row');if(rows.length)rows[0].classList.add('dir-q');
 var dr=null;[].forEach.call(rows,function(r){if(r.querySelector('#dyear'))dr=r});
 if(dr){[].slice.call(dr.children).forEach(function(e){if(!e.classList.contains('lbl'))pl2.appendChild(e)});dr.parentNode.removeChild(dr)}
 var tp=document.createElement('div');tp.className='tpanel';tp.id='vx-tp';var th=document.createElement('div');th.className='thead';th.appendChild(all);var hint=document.createElement('span');hint.className='thint';hint.textContent='Pick a topic to narrow the list';th.appendChild(hint);tp.appendChild(th);
 var tgs=document.createElement('div');tgs.className='tgs';
 G.forEach(function(g){var ls=g[2].filter(function(l){return bt[l]});if(!ls.length)return;var d=document.createElement('div');d.className='tgrp';d.style.setProperty('--c',g[1]);var h=document.createElement('span');h.className='tgh';h.textContent=g[0];d.appendChild(h);ls.forEach(function(l){d.appendChild(bt[l]);delete bt[l]});tgs.appendChild(d)});
 var rest=Object.keys(bt);if(rest.length){var d=document.createElement('div');d.className='tgrp';d.style.setProperty('--c','#5B6B86');d.innerHTML='<span class="tgh">More topics</span>';rest.forEach(function(l){d.appendChild(bt[l])});tgs.appendChild(d)}
 tp.appendChild(tgs);pl2.appendChild(tp);top.appendChild(pl2);
 var lb=top.querySelector('.lbl');if(lb)lb.textContent='Refine';top.classList.add('dir-ref');
 function label(){var on=top.querySelector('.tgrp .pill.on');var open=top.classList.contains('vx-open');tg.innerHTML='<svg class="tic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span></span><svg class="tch" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';tg.children[1].textContent=on?on.querySelector('.ptx').textContent:'All topics ('+total+')';tg.classList.toggle('has',!!on);tg.setAttribute('aria-expanded',open?'true':'false')}
 tg.addEventListener('click',function(e){e.stopPropagation();top.classList.toggle('vx-open');label()});
 H.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;setTimeout(function(){if(b.closest('.tpanel'))top.classList.remove('vx-open');label()},0)});
 document.addEventListener('click',function(e){if(top.classList.contains('vx-open')&&!top.contains(e.target)){top.classList.remove('vx-open');label()}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&top.classList.contains('vx-open')){top.classList.remove('vx-open');label();tg.focus()}});
 var vt=H.querySelector('.view-tg');if(vt&&!vt._v){vt._v=1;var vl=document.createElement('span');vl.className='vlab';vl.textContent='View';vt.insertBefore(vl,vt.firstChild);[].forEach.call(vt.querySelectorAll('button'),function(b){var g=b.getAttribute('data-view')==='grid';b.insertAdjacentHTML('afterbegin',g?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>');b.setAttribute('aria-label',g?'Grid view':'List view')})}
 label();H.classList.add('vx')}
build();if(!H._vx&&window.MutationObserver){var mo=new MutationObserver(function(){build();if(H._vx)mo.disconnect()});mo.observe(H,{childList:true,subtree:true})}
})();
