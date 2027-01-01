/* VG premium navigation: mega menu (desktop), smooth accordion drawer (mobile), featured articles from Blogger feeds */
(function(){
var N=document.getElementById('lnav');if(!N||!N.classList.contains('vgm'))return;
var mq=window.matchMedia('(min-width:1200px)'),DATA=window.__VGM_DATA||null;
var cats=[].slice.call(N.querySelectorAll('.vgm-cat'));
var red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function esc(s){var d=document.createElement('div');d.textContent=s||'';return d.innerHTML}
function fdate(d){var p=(d||'').split('-');return p.length<3?'':(+p[2])+' '+MON[+p[1]-1]+' '+p[0]}
function thumb(u){return u?u.replace(/\/s72-[^\/]*\//,'/w240-h135-p-k-no-nu/').replace(/=s72-c$/,'=w240-h135-p-k-no-nu'):''}
/* data layer: few requests, cached in localStorage, prefetched before the first hover */
var LS='vgm:v2:',FT=30*60e3,CT=12*36e5;
function lget(k,ttl){try{var o=JSON.parse(localStorage.getItem(LS+k)||'null');if(o&&o.v!=null)return{v:o.v,fresh:Date.now()-o.t<ttl}}catch(e){}return null}
function lset(k,v){try{localStorage.setItem(LS+k,JSON.stringify({t:Date.now(),v:v}))}catch(e){}}
function J(u){return fetch(u,{credentials:'omit'}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
function post(e){return{t:e.title.$t,u:(e.link.filter(function(x){return x.rel==='alternate'})[0]||{}).href,d:e.published.$t.slice(0,10),th:thumb(e.media$thumbnail?e.media$thumbnail.url:'')}}
var FEAT={},CNT=null,pend={},started=false;
function labels(){return cats.map(function(li){var b=li.querySelector('.vgm-cards');return b&&b.getAttribute('data-label')}).filter(Boolean)}
function getFeat(l){if(DATA&&DATA.feat)return Promise.resolve(DATA.feat[l]||[]);
 if(pend[l])return pend[l];var c=lget('f:'+l,FT);if(c){FEAT[l]=c.v;if(c.fresh)return pend[l]=Promise.resolve(c.v)}
 var p=J('/feeds/posts/summary/-/'+encodeURIComponent(l)+'?alt=json&orderby=published&max-results=3').then(function(j){var v=(j.feed.entry||[]).map(post);FEAT[l]=v;lset('f:'+l,v);return v});
 return pend[l]=c?Promise.resolve(c.v).then(function(v){p.then(function(nv){if(JSON.stringify(nv)!==JSON.stringify(v))render(l,nv,true)}).catch(function(){});return v}):p}
function getCounts(){if(DATA&&DATA.cnt)return Promise.resolve(DATA.cnt);if(pend._c)return pend._c;
 var c=lget('cnt',CT);if(c&&c.fresh)return pend._c=Promise.resolve(c.v);
 var out={};function page(s){return J('/feeds/posts/summary?alt=json&max-results=150&start-index='+s).then(function(j){var es=j.feed.entry||[];es.forEach(function(e){(e.category||[]).forEach(function(k){out[k.term]=(out[k.term]||0)+1})});var tot=+j.feed.openSearch$totalResults.$t;return s+es.length<=tot&&es.length?page(s+es.length):out})}
 var p=page(1).then(function(v){lset('cnt',v);return v});return pend._c=c?Promise.resolve(c.v):p}
function card(p,i,ico){return '<a class="vgm-card'+(i?' vgm-side':' vgm-lead')+'" href="'+esc(p.u)+'"><span class="vgm-th">'+(p.th?'<img alt="" decoding="async" fetchpriority="low" width="240" height="135" src="'+esc(p.th)+'"/>':'<svg class="vgm-i" aria-hidden="true"><use href="'+ico+'"/></svg>')+'</span><span class="vgm-ct">'+(i?'':'<em>Latest</em>')+'<b title="'+esc(p.t)+'">'+esc(p.t)+'</b><small>'+fdate(p.d)+'</small></span></a>'}
function render(l,ps,force){cats.forEach(function(li){var box=li.querySelector('.vgm-cards');if(!box||box.getAttribute('data-label')!==l)return;if(li._r&&!force)return;li._r=1;
 var ico=(li.querySelector('.vgm-badge use')||{getAttribute:function(){return ''}}).getAttribute('href');
 [].forEach.call(box.querySelectorAll('.vgm-sk,.vgm-card'),function(s){s.remove()});
 box.insertAdjacentHTML('afterbegin',ps.slice(0,3).map(function(p,i){return card(p,i,ico)}).join(''))})}
function counts(c){[].forEach.call(document.querySelectorAll('[data-vgc]'),function(e){var n=c[e.getAttribute('data-vgc')];if(n)e.textContent=n});cats.forEach(function(li){[].forEach.call(li.querySelectorAll('.vgm-topics a[data-l]'),function(a){var n=c[a.getAttribute('data-l')];if(n)a.querySelector('.vgm-n').textContent=n});
 var b=li.querySelector('.vgm-cards'),all=li.querySelector('.vgm-all');if(b&&all){var n=c[b.getAttribute('data-label')];if(n)all.firstChild.nodeValue='Explore all '+n+' articles '}})}
function prefetch(){if(started)return;started=true;
 labels().forEach(function(l){getFeat(l).then(function(v){render(l,v)}).catch(function(){})});
 var go=function(){getCounts().then(counts).catch(function(){})};(window.requestIdleCallback||function(f){setTimeout(f,300)})(go,{timeout:3000})}
/* paint any cached data instantly, then warm the rest */
labels().forEach(function(l){var c=lget('f:'+l,1e12);if(c)render(l,c.v)});var cc=lget('cnt',1e12);if(cc)counts(cc.v);
['pointerover','focusin','touchstart'].forEach(function(ev){N.addEventListener(ev,prefetch,{once:true,passive:true})});
var tg=document.getElementById('navToggle');if(tg)tg.addEventListener('pointerdown',prefetch,{once:true,passive:true});
if(document.readyState==='complete')(window.requestIdleCallback||setTimeout)(prefetch,{timeout:1500});else window.addEventListener('load',function(){(window.requestIdleCallback||function(f){setTimeout(f,200)})(prefetch,{timeout:1500})});
function fill(li){if(li._f)return;li._f=1;prefetch();var box=li.querySelector('.vgm-cards');if(!box||li._r)return;var l=box.getAttribute('data-label');
 box.insertAdjacentHTML('afterbegin','<i class="vgm-sk vgm-lead"></i><i class="vgm-sk"></i><i class="vgm-sk"></i>');
 getFeat(l).then(function(v){render(l,v)}).catch(function(){[].forEach.call(box.querySelectorAll('.vgm-sk'),function(s){s.remove()})})}
function closeAll(ex){cats.forEach(function(li){var d=li.querySelector('details');if(li!==ex&&d.open){d.open=false}})}
function caret(li){var p=li.querySelector('.vgm-panel'),s=li.querySelector('summary');if(!p||!mq.matches)return;var pr=p.getBoundingClientRect(),sr=s.getBoundingClientRect();p.style.setProperty('--cx',Math.max(18,Math.min(pr.width-30,sr.left+sr.width/2-pr.left-6))+'px')}
function setOpen(li,on){var d=li.querySelector('details');if(on){closeAll(li);fill(li);d.open=true;caret(li)}else d.open=false}
/* desktop: hover intent + click + keyboard */
var ht=null;
cats.forEach(function(li){var d=li.querySelector('details'),s=d.querySelector('summary'),p=d.querySelector('.vgm-panel');
 li.addEventListener('mouseenter',function(){if(!mq.matches)return;clearTimeout(ht);ht=setTimeout(function(){setOpen(li,true)},70)});
 li.addEventListener('mouseleave',function(){if(!mq.matches)return;clearTimeout(ht);ht=setTimeout(function(){setOpen(li,false)},180)});
 s.addEventListener('click',function(e){
  if(mq.matches){e.preventDefault();clearTimeout(ht);setOpen(li,!d.open);return}
  /* mobile: smooth accordion */
  e.preventDefault();if(li._anim)return;
  if(!d.open){closeAll(li);fill(li);d.open=true;var see=function(){var nr=N.getBoundingClientRect(),sr=s.getBoundingClientRect();if(sr.top<nr.top+8||sr.top>nr.top+nr.height*.45)N.scrollBy({top:sr.top-nr.top-70,behavior:red?'auto':'smooth'})};if(red||!p.animate){see();return}var h=p.scrollHeight;li._anim=p.animate([{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});li._anim.onfinish=function(){li._anim=null;see()}}
  else{if(red||!p.animate){d.open=false;return}var h2=p.scrollHeight;li._anim=p.animate([{height:h2+'px',opacity:1},{height:'0px',opacity:0}],{duration:200,easing:'ease-in'});li._anim.onfinish=function(){d.open=false;li._anim=null}}
 });
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open){d.open=false;s.focus()}});
 if(d.open)fill(li);
});
document.addEventListener('click',function(e){if(mq.matches&&!N.contains(e.target))closeAll(null)});
mq.addEventListener&&mq.addEventListener('change',function(){closeAll(null)});
/* active indicators */
var path=decodeURIComponent(location.pathname),cur=[];
var m=path.match(/^\/search\/label\/(.+)$/);if(m)cur=[m[1]];
else if(/^\/\d{4}\/\d{2}\//.test(path))cur=[].map.call(document.querySelectorAll('a[rel="tag"]'),function(a){return a.textContent.trim()});
if(cur.length){var hit=false;cats.forEach(function(li){if(hit)return;var main=(li.querySelector('.vgm-cards')||{getAttribute:function(){return ''}}).getAttribute('data-label'),tl=[].map.call(li.querySelectorAll('.vgm-topics a'),function(a){return a.getAttribute('data-l')||a.textContent.trim()});
 cur.forEach(function(c){if(c===main||tl.indexOf(c)>=0){hit=true;li.querySelector('summary').classList.add('vgm-on');[].forEach.call(li.querySelectorAll('.vgm-topics a'),function(a){if((a.getAttribute('data-l')||a.textContent.trim())===c)a.classList.add('on')})}})})}
[].forEach.call(N.querySelectorAll('.vgm-lnk a,.vgm-pf'),function(a){if(a.pathname===location.pathname&&!a.hash)a.classList.add('on')});
/* compact sticky bar after scrolling */
var tk=0;function st(){tk=0;N.classList.toggle('vgm-stuck',window.scrollY>140)}
window.addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(st)},{passive:true});st();
})();
