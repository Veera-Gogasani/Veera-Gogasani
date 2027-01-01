/* VG premium navigation: mega menu (desktop), smooth accordion drawer (mobile), featured articles from Blogger feeds */
(function(){
var N=document.getElementById('lnav');if(!N||!N.classList.contains('vgm'))return;
var mq=window.matchMedia('(min-width:1200px)'),DATA=window.__VGM_DATA||null;
var cats=[].slice.call(N.querySelectorAll('.vgm-cat'));
var red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function esc(s){var d=document.createElement('div');d.textContent=s||'';return d.innerHTML}
function fdate(d){var p=(d||'').split('-');return p.length<3?'':(+p[2])+' '+MON[+p[1]-1]+' '+p[0]}
function thumb(u){return u?u.replace(/\/s72-[^\/]*\//,'/w400-h225-p-k-no-nu/').replace(/=s72-c$/,'=w400-h225-p-k-no-nu'):''}
var cache={};
function feed(l){if(cache[l])return cache[l];
 if(DATA&&DATA.feat)return cache[l]=Promise.resolve(DATA.feat[l]||[]);
 return cache[l]=fetch('/feeds/posts/summary/-/'+encodeURIComponent(l)+'?alt=json&max-results=3').then(function(r){return r.json()}).then(function(j){
  return (j.feed.entry||[]).map(function(e){return{t:e.title.$t,u:(e.link.filter(function(x){return x.rel==='alternate'})[0]||{}).href,d:e.published.$t.slice(0,10),th:e.media$thumbnail?e.media$thumbnail.url:''}})})}
function count(l){if(DATA&&DATA.cnt)return Promise.resolve(DATA.cnt[l]);
 return fetch('/feeds/posts/summary/-/'+encodeURIComponent(l)+'?alt=json&max-results=0').then(function(r){return r.json()}).then(function(j){return +j.feed.openSearch$totalResults.$t})}
function fill(li){if(li._f)return;li._f=1;var box=li.querySelector('.vgm-cards');
 [].forEach.call(li.querySelectorAll('.vgm-topics a[data-l]'),function(a){count(a.getAttribute('data-l')).then(function(n){if(n)a.querySelector('.vgm-n').textContent=n}).catch(function(){})});
 if(!box)return;var l=box.getAttribute('data-label'),more=box.querySelector('.vgm-more'),ico=(li.querySelector('.vgm-badge use')||{getAttribute:function(){return ''}}).getAttribute('href');
 var all=li.querySelector('.vgm-all');count(l).then(function(n){if(n&&all)all.firstChild.nodeValue='Explore all '+n+' articles '}).catch(function(){});
 box.insertAdjacentHTML('afterbegin','<i class="vgm-sk vgm-lead"></i><i class="vgm-sk"></i><i class="vgm-sk"></i>');
 feed(l).then(function(ps){[].forEach.call(box.querySelectorAll('.vgm-sk'),function(s){s.remove()});
  box.insertAdjacentHTML('afterbegin',ps.slice(0,3).map(function(p,i){var t=thumb(p.th);
   return '<a class="vgm-card'+(i?' vgm-side':' vgm-lead')+'" href="'+esc(p.u)+'"><span class="vgm-th">'+(t?'<img alt="" loading="lazy" decoding="async" width="400" height="225" src="'+esc(t)+'"/>':'<svg class="vgm-i" aria-hidden="true"><use href="'+ico+'"/></svg>')+'</span><span class="vgm-ct">'+(i?'':'<em>Latest</em>')+'<b title="'+esc(p.t)+'">'+esc(p.t)+'</b><small>'+fdate(p.d)+'</small></span></a>'}).join(''))
 }).catch(function(){[].forEach.call(box.querySelectorAll('.vgm-sk'),function(s){s.remove()})})}
function closeAll(ex){cats.forEach(function(li){var d=li.querySelector('details');if(li!==ex&&d.open){d.open=false}})}
function caret(li){var p=li.querySelector('.vgm-panel'),s=li.querySelector('summary');if(!p||!mq.matches)return;var pr=p.getBoundingClientRect(),sr=s.getBoundingClientRect();p.style.setProperty('--cx',Math.max(18,Math.min(pr.width-30,sr.left+sr.width/2-pr.left-6))+'px')}
function setOpen(li,on){var d=li.querySelector('details');if(on){closeAll(li);fill(li);d.open=true;caret(li)}else d.open=false}
/* desktop: hover intent + click + keyboard */
var ht=null;
cats.forEach(function(li){var d=li.querySelector('details'),s=d.querySelector('summary'),p=d.querySelector('.vgm-panel');
 li.addEventListener('mouseenter',function(){if(!mq.matches)return;clearTimeout(ht);ht=setTimeout(function(){setOpen(li,true)},110)});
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
[].forEach.call(N.querySelectorAll('.vgm-lnk a'),function(a){if(a.pathname===location.pathname&&!a.hash)a.classList.add('on')});
/* compact sticky bar after scrolling */
var tk=0;function st(){tk=0;N.classList.toggle('vgm-stuck',window.scrollY>140)}
window.addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(st)},{passive:true});st();
})();
