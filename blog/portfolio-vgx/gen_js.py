import json, build as B
logo = B.LOGO_IMG
data = {
 'css': B.FONTS + '<style id="vgx-css">' + (B.D/'vgx.css').read_text() + '</style>',
 'js': '<script id="vgx-js">' + (B.D/'vgx.js').read_text() + '</script>',
 'cue': B.CUE, 'ribbon': B.RIBBON, 'perhead': B.PERSONAL_HEAD,
 'rocket': B.gst_rocket(logo), 'mock': B.mock(), 'store': B.STORE, 'extra': B.EXTRA,
}
js = r'''window.VGX=(function(D){
function must(h,a,b){var n=h.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,70));return h.replace(a,function(){return b})}
function apply(h){
 if(h.indexOf('vgx-css')>-1)throw new Error('already applied');
 // project card
 var m=/<article class="vp-feat[^"]*"[^>]*>\s*/.exec(h);if(!m)throw new Error('vp-feat');
 h=h.slice(0,m.index)+m[0].replace('class="vp-feat','class="vp-feat vx-gr')+h.slice(m.index+m[0].length);
 m=/<article class="vp-feat[^"]*"[^>]*>\s*/.exec(h);var st=m.index+m[0].length;
 var en=/<div>\s*<div class="vp-gal-main">/.exec(h.slice(st));if(!en)throw new Error('gallery');
 h=h.slice(0,st)+D.rocket+h.slice(st+en.index);
 var g0=h.indexOf('<div class="vp-gal-main">',st),r0=h.lastIndexOf('<div>',g0),r1=h.indexOf('</article>',g0);r1=h.lastIndexOf('</div>',r1);
 if(r0<st)throw new Error('right col');
 h=h.slice(0,r0)+'<div class="vx-mcol">'+D.mock+'</div>'+h.slice(r1+6);
 h=h.split('alt="GST Data Fetcher screenshot: ').join('alt="GST Rocket screenshot: ');
 h=h.split("gm.alt='GST Data Fetcher screenshot: '").join("gm.alt='GST Rocket screenshot: '");
 h=h.replace(/https:\/\/chromewebstore\.google\.com\/detail\/gst-data-fetcher[^"']*/g,D.store);
 m=/<article class="vp-feat[^"]*"[^>]*>/.exec(h);h=h.slice(0,m.index)+D.perhead+h.slice(m.index);
 // journey extra lines
 var j0=h.indexOf('id="vgp-journey"'),j1=h.indexOf('</section>',j0),sec=h.slice(j0,j1);
 Object.keys(D.extra).forEach(function(k){var i=sec.indexOf('>'+k);if(i<0)throw new Error('journey '+k);var e=sec.indexOf('</article>',i),art=sec.slice(i,e),lis=D.extra[k].map(function(x){return '<li>'+x+'</li>'}).join(''),a2;
  if(art.indexOf('</ul>')>-1){var u=art.lastIndexOf('</ul>');a2=art.slice(0,u)+lis+art.slice(u)}else{var p=art.lastIndexOf('</p>');a2=art.slice(0,p+4)+'\n<ul>'+lis+'</ul>'+art.slice(p+4)}
  sec=sec.slice(0,i)+a2+sec.slice(e)});
 h=h.slice(0,j0)+sec+h.slice(j1);
 // hero mail me
 m=/<a class="vp-btn vp-ghost" href="#vgp-contact">([\s\S]*?)Get in Touch<\/a>/.exec(h);if(!m)throw new Error('ghost');
 h=h.replace(m[0],function(){return '<a class="vp-btn vp-ghost" href="mailto:Gogasani@outlook.com" data-mailme="">'+m[1]+'Mail me</a>'});
 // cue after kpis
 var i=h.indexOf('<div class="vp-kpis">'),re=/<div\b|<\/div>/g,d=0,t,jj=-1;re.lastIndex=i;while((t=re.exec(h))){d+=t[0]==='</div>'?-1:1;if(d===0){jj=re.lastIndex;break}}
 h=h.slice(0,jj)+'\n'+D.cue+h.slice(jj);
 // ribbon
 var k=h.indexOf('id="vgp-about"');k=h.lastIndexOf('<section',k);h=h.slice(0,k)+D.ribbon+h.slice(k);
 h=must(h,'id="vh-about">About <span class="vp-acc">Me</span></h2>','id="vh-about"><span class="vp-eye vx-abq">About me</span>A finance leader who still <span class="vp-acc">loves the detail.</span></h2>');
 h=must(h,'<p class="vp-lead">From a chartered accountancy firm to leading finance operations for India and USA entities.</p>','<p class="vp-lead">From a chartered accountancy firm in 2012 to leading India and USA finance operations today.</p>');
 // css at top inside wrapper, js at end
 var o=h.indexOf('>',h.indexOf('<div class="vg-port"'))+1;h=h.slice(0,o)+'\n'+D.css+h.slice(o);
 h=h.replace(/\s*$/,'')+'\n'+D.js+'\n';
 return h}
return {apply:apply}})('''+json.dumps(data)+');'
open('/home/claude/veera-gogasani/blog/portfolio-vgx/vgx_apply.js','w').write(js)
print(len(js))
