/* Phase 3: glide scrolling (desktop mouse/trackpad only; off for touch and reduced motion) */
(function(){
if(!window.Lenis||window.__lenis)return;
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,fine=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
if(red||!fine)return;
var l=new Lenis({lerp:.1,smoothWheel:true,wheelMultiplier:1});window.__lenis=l;
function f(t){l.raf(t);requestAnimationFrame(f)}requestAnimationFrame(f);
})();
