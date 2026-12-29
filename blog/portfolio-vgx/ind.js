/* Industry Expertise reel: drifts, curves in 3D, pauses on hover, drag or swipe to move */
(function(){
var car=document.querySelector('#vgp .vp-car'),tr=car&&car.querySelector('.vp-car-tr');if(!tr)return;
if(tr.children.length<8){[].slice.call(tr.children).forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');tr.appendChild(k)})}
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cs=[].slice.call(tr.children);if(cs.length<4)return;
car.classList.add('vx-reel');
var x=0,half=0,last=0,hover=false,vis=true,drag=null,vel=0,speed=-38;
var ox=[],ow=[],kv=[],W=0;function measure(){var n=cs.length/2|0;half=cs[n].offsetLeft-cs[0].offsetLeft;ox=cs.map(function(c){return c.offsetLeft});ow=cs.map(function(c){return c.offsetWidth});W=car.clientWidth}
measure();setTimeout(measure,1500);addEventListener('load',measure);x=-(cs[0].offsetWidth*0.5);addEventListener('resize',measure);
car.addEventListener('mouseenter',function(){hover=true});car.addEventListener('mouseleave',function(){hover=false});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(car);
car.addEventListener('pointerdown',function(e){drag={x:e.clientX,o:x,t:performance.now(),moved:0};car.classList.add('drag');try{car.setPointerCapture(e.pointerId)}catch(_){}});
car.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-drag.x;drag.moved=Math.max(drag.moved,Math.abs(d));var nx=drag.o+d;vel=(nx-x)*60;x=nx});
function end(){if(!drag)return;drag=null;car.classList.remove('drag')}
car.addEventListener('pointerup',end);car.addEventListener('pointercancel',end);
car.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){x-=276;e.preventDefault()}if(e.key==='ArrowLeft'){x+=276;e.preventDefault()}});
function frame(now){
 var dt=Math.min(.05,last?(now-last)/1000:0);last=now;
 if(vis){
  if(!drag){if(!hover)x+=speed*dt;x+=vel*dt;vel*=Math.pow(.02,dt)}
  if(half){while(x<=-half)x+=half;while(x>0)x-=half}
  tr.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
  var mid=W/2,sm=W<700,R=sm?20:44,Z=sm?40:120;
  for(var i=0;i<cs.length;i++){var c=cs[i],cx=ox[i]+x+ow[i]/2,k=(cx-mid)/(W*.55);
   var hid=k<-1.6||k>1.6;if(c.__h!==hid){c.__h=hid;c.style.visibility=hid?'hidden':''}if(hid)continue;
   var a=Math.max(-1.25,Math.min(1.25,k)),q=a*a;
   c.style.transform='translateZ('+(q*Z).toFixed(1)+'px) rotateY('+(-a*R).toFixed(2)+'deg) scaleY('+(1+q*.16).toFixed(3)+')';
   var kq=Math.round(a*20)/20;if(kv[i]!==kq){kv[i]=kq;c.style.setProperty('--k',kq);c.style.setProperty('--ak',Math.min(1,Math.abs(kq)))}var z=100-Math.round(Math.abs(k)*10);if(c.__z!==z){c.__z=z;c.style.zIndex=z}}
 }
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();

(function(){var h=document.getElementById('vgp-top');if(!h||!('IntersectionObserver' in window))return;new IntersectionObserver(function(e){h.classList.toggle('vx-idle',!e[0].isIntersecting)}).observe(h)})();

(function(){var a=document.querySelector('#vgp .vp-ptop img'),b=document.querySelector('#vgp .vx-mhead img');if(a&&b&&!b.getAttribute('src'))b.src=a.currentSrc||a.src})();
