(function(){
var R=document.getElementById('vgp');if(!R)return;
/* reading progress bar */
var pb=document.createElement('div');pb.className='vx-prog';pb.setAttribute('aria-hidden','true');document.body.appendChild(pb);
var pk=0;function prog(){var d=document.documentElement,m=d.scrollHeight-innerHeight;pb.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'}
addEventListener('scroll',function(){if(!pk)pk=requestAnimationFrame(function(){pk=0;prog()})},{passive:true});prog();

/* career journey: five clickable steps, oldest to newest, rising */
var tl=R.querySelector('#vgp-journey .vp-tl');
if(tl){
 var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var arts=[].slice.call(tl.querySelectorAll('.vp-ti')).reverse();
 var SHORT={'Technovert':'Technovert Solutions (Tezo)','Keka':'Keka Technologies','Euclid':'Euclid Innovations','Gifting':'Gifting Online India','Kanada':'Kanada Nalluri & Associates'};
 var wrap=document.createElement('div');wrap.className='vx-jr';
 var hint=document.createElement('p');hint.className='vx-hint';hint.innerHTML='<i aria-hidden="true"></i>Click any company to view its role and highlights';
 var tabs=document.createElement('div');tabs.className='vx-steps';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Career journey, 2012 to today');
 var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','vx-curve');svg.setAttribute('aria-hidden','true');tabs.appendChild(svg);
 var panes=document.createElement('div');panes.className='vx-panes';
 var bs=[];
 arts.forEach(function(a,i){
  var h=a.querySelector('h3'),dt=a.querySelector('.vp-dt'),ro=a.querySelector('.vp-ro');
  var n=('0'+(i+1)).slice(-2),id='vx-jp'+i,name=h?h.textContent:'';
  for(var k in SHORT)if(name.indexOf(k)===0)name=SHORT[k];
  var role=ro?ro.textContent.split(/\s*[(\u00b7]/)[0].trim():'';
  var b=document.createElement('button');b.type='button';b.className='vx-tab vx-step'+i;b.id='vx-jt'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls',id);
  b.innerHTML='<span class="n"></span><span class="d"></span><span class="c"></span><span class="r"></span><span class="go" aria-hidden="true"></span>';
  b.querySelector('.n').textContent=n;b.querySelector('.d').textContent=dt?dt.textContent:'';b.querySelector('.c').textContent=name;b.querySelector('.r').textContent=role;
  tabs.appendChild(b);bs.push(b);
  a.classList.remove('vp-rv','vp-fl','vp-fr','vp-on');a.style.transitionDelay='';
  a.id=id;a.setAttribute('role','tabpanel');a.setAttribute('aria-labelledby',b.id);a.tabIndex=0;
  if(a.classList.contains('vp-now')&&dt&&!dt.querySelector('b')){var cr=document.createElement('b');cr.textContent='Current role';dt.appendChild(cr)}
  var g=document.createElement('span');g.className='vx-ghost';g.setAttribute('aria-hidden','true');g.textContent=n;a.appendChild(g);
  panes.appendChild(a);
 });
 var nav=document.createElement('div');nav.className='vx-jnav';nav.innerHTML='<button type="button" data-d="-1" aria-label="Previous organisation">&#8592; Earlier</button><span></span><button type="button" data-d="1" aria-label="Next organisation">Later &#8594;</button>';
 panes.appendChild(nav);
 var allb=document.createElement('button');allb.type='button';allb.className='vx-all-b';allb.setAttribute('aria-pressed','false');allb.textContent='View all roles';
 var top=document.createElement('div');top.className='vx-jtop';top.appendChild(hint);top.appendChild(allb);
 wrap.appendChild(top);wrap.appendChild(tabs);wrap.appendChild(panes);tl.parentNode.replaceChild(wrap,tl);
 var all=false;function setAll(v){all=v;wrap.classList.toggle('vx-all',v);allb.setAttribute('aria-pressed',v?'true':'false');allb.textContent=v?'Show one at a time':'View all roles';
  arts.forEach(function(a,i){a.style.order=v?arts.length-i:'';if(v)a.hidden=false});tabs.setAttribute('aria-hidden',v?'true':'false');if(!v)show(cur)}
 allb.addEventListener('click',function(){setAll(!all)});
 var cur=0,cnt=nav.querySelector('span'),pv=nav.querySelector('[data-d="-1"]'),nx=nav.querySelector('[data-d="1"]');
 var lastKey='';
 function curve(){var r=tabs.getBoundingClientRect();if(!r.width||getComputedStyle(svg).display==='none')return;var pts=bs.map(function(b){var c=b.getBoundingClientRect();return[c.left-r.left+c.width/2,c.top-r.top-16]});
  var d='M'+pts[0][0]+' '+pts[0][1];for(var i=1;i<pts.length;i++){var p=pts[i-1],q=pts[i],mx=(p[0]+q[0])/2;d+=' C'+mx+' '+p[1]+' '+mx+' '+q[1]+' '+q[0]+' '+q[1]}
  svg.setAttribute('viewBox','0 0 '+r.width+' '+r.height);var mv=red?'':'<g class="vx-mov"><circle r="9" fill="#F4B942" opacity=".25"><animateMotion dur="4.5s" repeatCount="indefinite" path="'+d+'"/></circle><circle r="5" fill="#F4B942"><animateMotion dur="4.5s" repeatCount="indefinite" path="'+d+'"/></circle></g>';
  var nodes=pts.map(function(p,i){return '<circle class="vx-node n'+(i+1)+'" cx="'+p[0]+'" cy="'+p[1]+'" r="6"/>'}).join('');
  var key=JSON.stringify(pts.map(function(p){return[Math.round(p[0]),Math.round(p[1])]}))+r.width;if(key===lastKey)return;lastKey=key;var cl=svg.getAttribute('class')||'';var keepOff=(svg.querySelector('.vx-rev')||{style:{}}).style.strokeDashoffset||'100';var keepOn=svg.querySelectorAll('.vx-node.on').length;svg.setAttribute('class','vx-curve'+(/vx-done/.test(cl)?' vx-done':''));
  svg.innerHTML='<defs><mask id="vxrm" maskUnits="userSpaceOnUse"><path class="vx-rev" d="'+d+'" pathLength="100" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/></mask></defs>'+
   '<path d="'+d+'" fill="none" stroke="#C9D3E0" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>'+
   '<path class="vx-flow-l" mask="url(#vxrm)" d="'+d+'" fill="none" stroke="#0E9F8E" stroke-width="3.2" stroke-dasharray="2 10" stroke-linecap="round"/>'+nodes+mv;var rv2=svg.querySelector('.vx-rev');if(rv2)rv2.style.strokeDashoffset=keepOff;[].forEach.call(svg.querySelectorAll('.vx-node'),function(x,i){x.classList.toggle('on',i<keepOn)})}
 var played=red,pio=null,raf=0,ts=[];
 function nodesTo(n){[].forEach.call(svg.querySelectorAll('.vx-node'),function(x,i){x.classList.toggle('on',i<n)});bs.forEach(function(b,i){b.classList.toggle('vx-lit',i<n)})}
 function reset(){cancelAnimationFrame(raf);ts.forEach(clearTimeout);ts=[];played=false;svg.classList.remove('vx-done');var rv=svg.querySelector('.vx-rev');if(rv)rv.style.strokeDashoffset='100';nodesTo(0)}
 function play(){if(played)return;played=true;var t0=null,D=3500,at=[0.3,1,1.7,2.4,3.1],lit=0;
  (function f(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/D),rv=svg.querySelector('.vx-rev');if(rv)rv.style.strokeDashoffset=String(100-100*k);
   while(lit<at.length&&(t-t0)/1000>=at[lit])lit++;nodesTo(lit);
   if(k<1)raf=requestAnimationFrame(f);else{nodesTo(5);svg.classList.add('vx-done')}})(performance.now())}
 if(red){nodesTo(5);svg.classList.add('vx-done')}
 else if('IntersectionObserver' in window){pio=new IntersectionObserver(function(es){var e=es[0];try{e.isIntersecting?svg.unpauseAnimations():svg.pauseAnimations()}catch(_){}if(e.isIntersecting&&e.intersectionRatio>=.35)play();else if(!e.isIntersecting&&played)reset()},{threshold:[0,.35]});pio.observe(tabs)}else{nodesTo(5);svg.classList.add('vx-done')}
 function show(k,focus){cur=k;bs.forEach(function(b,i){var on=i===k;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;arts[i].hidden=!on});cnt.textContent=(k+1)+' of '+arts.length;pv.disabled=k===0;nx.disabled=k===arts.length-1;
  if(focus)bs[k].focus();if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollTo({left:bs[k].offsetLeft-8,behavior:'smooth'})}
 bs.forEach(function(b,i){b.addEventListener('click',function(){if(all)setAll(false);show(i)})});
 tabs.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(e.key==='Home'){e.preventDefault();show(0,1)}else if(e.key==='End'){e.preventDefault();show(arts.length-1,1)}else if(k){e.preventDefault();show((cur+k+arts.length)%arts.length,1)}});
 nav.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&!b.disabled)show(cur+ +b.getAttribute('data-d'))});
 show(arts.length-1);curve();addEventListener('resize',curve);addEventListener('load',curve);setTimeout(curve,1600);
}

/* mail me: choose Gmail, Outlook, mail app or copy */
var EM='Gogasani@outlook.com',SU='Hello Veera – enquiry from your portfolio',BD='Hi Veera,\n\n';
function enc(s){return encodeURIComponent(s)}
var dlg=document.createElement('div');dlg.className='vx-mail';dlg.hidden=true;dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-labelledby','vx-mt');
dlg.innerHTML='<div class="box"><button class="x" type="button" aria-label="Close">&times;</button><h4 id="vx-mt">Mail me</h4><p>Choose how you would like to write. The subject is filled in for you.</p>'+
'<div class="adr"><span>'+EM+'</span></div><div class="opt">'+
'<a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to='+enc(EM)+'&su='+enc(SU)+'&body='+enc(BD)+'"><i style="background:#EA4335">G</i><span>Gmail<small>Opens a new message in your browser</small></span></a>'+
'<a target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to='+enc(EM)+'&subject='+enc(SU)+'&body='+enc(BD)+'"><i style="background:#0F6CBD">O</i><span>Outlook<small>Outlook.com or Microsoft 365</small></span></a>'+
'<a href="mailto:'+EM+'?subject='+enc(SU)+'&body='+enc(BD)+'"><i style="background:#0B2545">@</i><span>Mail app<small>Your phone or computer’s default mail app</small></span></a>'+
'<button type="button" data-copy><i style="background:#0E9F8E">&#10697;</i><span>Copy email address<small>Paste it into any mail service</small></span></button>'+
'</div><p class="ok" aria-live="polite"></p></div>';
document.body.appendChild(dlg);
var last=null,ok=dlg.querySelector('.ok');
function open(){last=document.activeElement;ok.textContent='';dlg.hidden=false;dlg.querySelector('.opt a').focus()}
function close(){dlg.hidden=true;if(last)last.focus()}
dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.x'))close();if(e.target.closest('.opt a'))setTimeout(close,300)});
dlg.querySelector('[data-copy]').addEventListener('click',function(){var done=function(){ok.textContent='Copied: '+EM};try{navigator.clipboard.writeText(EM).then(done,function(){ok.textContent='Copy failed – the address is shown above.'})}catch(x){ok.textContent='Copy failed – the address is shown above.'}});
document.addEventListener('keydown',function(e){if(!dlg.hidden&&e.key==='Escape')close()});
(function(){var a=R.querySelector('#vgp-contact .vp-cl a[href^="mailto:"]');if(!a)return;var w=document.createElement('div');w.className='vx-mailrow';a.parentNode.insertBefore(w,a);w.appendChild(a);var b=document.createElement('button');b.type='button';b.className='vx-copy';b.setAttribute('aria-label','Copy email address');b.textContent='Copy';w.appendChild(b);
b.addEventListener('click',function(){var done=function(){b.textContent='Copied!';b.classList.add('ok');setTimeout(function(){b.textContent='Copy';b.classList.remove('ok')},1800)};try{navigator.clipboard.writeText(EM).then(done,function(){b.textContent='Select it'})}catch(x){b.textContent='Select it'}})})();
[].forEach.call(R.querySelectorAll('a[href^="mailto:"],[data-mailme]'),function(a){a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',function(e){e.preventDefault();open()})});
})();

/* GitHub repositories as a carousel (cards load live from GitHub) */
(function(){
var box=document.getElementById('vp-repos');if(!box)return;var on=false;
function init(){var cards=[].slice.call(box.querySelectorAll('.vp-repo'));if(on||!cards.length)return;on=true;
var br=cards.filter(function(x){return /bank-reconciliation-tool/i.test(x.textContent+(x.querySelector('a')||{}).href)})[0];if(br&&cards[0]!==br){box.insertBefore(br,cards[0]);cards=[].slice.call(box.querySelectorAll('.vp-repo'));box.scrollLeft=0}
 box.setAttribute('role','region');box.setAttribute('aria-roledescription','carousel');box.setAttribute('aria-label','GitHub repositories');box.tabIndex=0;
 var c=document.createElement('div');c.className='vx-car';
 c.innerHTML='<div class="vx-dots" role="group" aria-label="Choose repository"></div><span class="vx-cnt" aria-live="polite"></span><div class="vx-arr"><button type="button" aria-label="Previous repository">&#8592;</button><button type="button" aria-label="Next repository">&#8594;</button></div>';
 box.parentNode.insertBefore(c,box.nextSibling);
 var dots=c.querySelector('.vx-dots'),cnt=c.querySelector('.vx-cnt'),ab=c.querySelectorAll('.vx-arr button');
 cards.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Repository '+(i+1)+': '+(x.querySelector('h4')||{}).textContent);b.addEventListener('click',function(){go(i)});dots.appendChild(b)});
 var db=[].slice.call(dots.children);
 function idx(){var l=box.scrollLeft,best=0,d=1e9;cards.forEach(function(x,i){var t=Math.abs(x.offsetLeft-box.offsetLeft-l);if(t<d){d=t;best=i}});if(box.scrollLeft+box.clientWidth>=box.scrollWidth-4)best=cards.length-1;return best}
 function go(i){i=(i+cards.length)%cards.length;box.scrollTo({left:cards[i].offsetLeft-box.offsetLeft,behavior:'smooth'})}
 function upd(){var i=idx();db.forEach(function(b,k){b.setAttribute('aria-current',k===i?'true':'false')});cnt.textContent=(i+1)+' / '+cards.length}
 ab[0].addEventListener('click',function(){go(idx()-1)});ab[1].addEventListener('click',function(){go(idx()+1)});
 box.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
 var tk=0;box.addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(function(){tk=0;upd()})},{passive:true});upd();
 var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,hold=false,seen=false;
 [box,c].forEach(function(el){el.addEventListener('mouseenter',function(){hold=true});el.addEventListener('mouseleave',function(){hold=false});el.addEventListener('focusin',function(){hold=true});el.addEventListener('focusout',function(){hold=false});el.addEventListener('touchstart',function(){hold=true},{passive:true})});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(box);
 if(!red&&box.scrollWidth>box.clientWidth+4)setInterval(function(){if(!hold&&seen&&!document.hidden)go(idx()+1)},4500);
}
if(box.querySelector('.vp-repo'))init();else new MutationObserver(function(m,o){if(box.querySelector('.vp-repo')){o.disconnect();setTimeout(init,50)}}).observe(box,{childList:true});
})();
(function(){var r=document.querySelector('#vgp .vx-rib');if(!r||!('IntersectionObserver' in window))return;new IntersectionObserver(function(es){r.classList.toggle('vx-off',!es[0].isIntersecting)}).observe(r)})();
/* GST Rocket window: tilt with the mouse, and play the download when in view */
(function(){
var w=document.querySelector('#vgp .vx-mwrap');if(!w)return;var m=w.querySelector('.vx-mock'),cells=[].slice.call(w.querySelectorAll('.vx-months li')),bar=w.querySelector('.vx-mp .bar i'),pc=w.querySelector('.vx-mp b');
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,fine=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!red){w.addEventListener('mousemove',function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;m.style.transform='rotateY('+(x*14-4)+'deg) rotateX('+(-y*10+3)+'deg) translateZ(10px)'});w.addEventListener('mouseleave',function(){m.style.transform=''})}
function set(k){cells.forEach(function(c,i){c.classList.toggle('on',i<k)});var p=Math.round(k/cells.length*100);bar.style.width=p+'%';pc.textContent=p+'%'}
if(red){set(cells.length);return}
var k=0,t=null,vis=false;function step(){if(!vis){t=null;return}k++;if(k>cells.length+8)k=0;set(Math.min(k,cells.length));t=setTimeout(step,k===0?600:260)}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!t)step()}).observe(w);else set(cells.length);
})();
/* menu jumps: fast and precise (jump close, glide the last stretch, then correct if images above moved the target) */
(function(){
var R=document.getElementById('vgp');if(!R)return;
function off(){var v=parseFloat(getComputedStyle(R).getPropertyValue('--vpOff'));return isNaN(v)?90:v}
function top(t){return t.getBoundingClientRect().top+scrollY-off()+2}
function fix(t){var d=top(t)-scrollY;if(Math.abs(d)>3)scrollTo({top:top(t),behavior:'instant'})}
function go(id){var t=document.getElementById(id);if(!t)return false;[].forEach.call(t.querySelectorAll('.vp-rv'),function(e){e.classList.add('vp-on')});var y=top(t),dist=y-scrollY;
if(Math.abs(dist)>1400){scrollTo({top:y-(dist>0?700:-700),behavior:'instant'})}
requestAnimationFrame(function(){scrollTo({top:top(t),behavior:'smooth'})});
 var done=false;function end(){if(done)return;done=true;fix(t);setTimeout(function(){fix(t)},350)}
 if('onscrollend' in window)addEventListener('scrollend',end,{once:true});setTimeout(end,1100);
 if(history.replaceState)history.replaceState(null,'','#'+id);return true}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#vgp a[href^="#vgp-"]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey)return;
 if(go(a.getAttribute('href').slice(1))){e.preventDefault();e.stopImmediatePropagation();var nav=R.querySelector('.vp-pnav'),tog=R.querySelector('.vp-pn-tog');if(nav&&nav.classList.contains('vp-open')){nav.classList.remove('vp-open');if(tog)tog.setAttribute('aria-expanded','false')}}},true);
})();
