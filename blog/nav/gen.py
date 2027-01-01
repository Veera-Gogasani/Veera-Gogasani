# generates the new #lnav markup from one config (used for the preview and the theme)
import json,html
E_=html.escape
CATS=[
 dict(k='fin',sub='Money, accounting & business numbers',label='Finance & Accounting',short='Finance',icon='calc',acc='#0E9F8E',desc='Practical finance, accounting and the numbers behind business decisions.',topics=['Money Talks','Compliance','Tech Simplified','MS Excel']),
 dict(k='tax',sub='GST, tax & statutory compliance',label='Taxation & Compliance',short='Taxation',icon='shield',acc='#F4B942',desc='GST, income tax and statutory compliance, explained clearly.',topics=['GST','Compliance','Money Talks','Business Unfiltered']),
 dict(k='tech',sub='AI, emerging tech & digital',label='Technology & AI',short='Technology',icon='cpu',acc='#1FB6D9',desc='AI and emerging technology, explained for business and everyday life.',topics=['Tech Simplified','Curiosity Lab','Human vs Machine','MS Excel','Digital marketing']),
 dict(k='biz',sub='Strategy, markets & global view',label='Business & Entrepreneurship',short='Business',icon='trend',acc='#5B9BFF',desc='Strategy, markets and entrepreneurship, with a global perspective.',topics=['Business Unfiltered','Money Talks','Digital marketing','World in Perspective','Career Compass']),
 dict(k='per',sub='Career, life & reflections',label='Personal Insights',short='Personal',icon='compass',acc='#F2766B',desc='Career lessons, reflections and life beyond work.',topics=['My Journey','Entertainment','Curiosity Lab','Career Compass','Resources','Mind Matters','Frankly Speaking','World in Perspective']),
]
SOC=[('LinkedIn','https://www.linkedin.com/in/veeranjaneyulugogasani/','in'),('YouTube','https://www.youtube.com/user/gogasani2009/videos','yt'),('X (Twitter)','https://twitter.com/veera_gogasani','x'),('Facebook','https://www.facebook.com/gogasaniveerAnjaneyulu','fb'),('Instagram','https://www.instagram.com/veeranjaneyulugogasani/','ig'),('WhatsApp','https://wa.me/919618284889','wa'),('GitHub','https://github.com/Veera-Gogasani/','gh'),('Pinterest','https://in.pinterest.com/veera_gogasani/','pi')]
SYM={
'home':'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
'calc':'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h4"/>',
'shield':'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
'cpu':'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"/>',
'trend':'<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
'compass':'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
'brief':'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
'grid':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
'pen':'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
'book':'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/>',
'search':'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
'arrow':'<path d="M5 12h14M13 6l6 6-6 6"/>',
'chev':'<path d="M6 9l6 6 6-6"/>',
'spark':'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
'lang':'<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 4-3 7-6 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
}
def lab(l): return '/search/label/'+l.replace('%','%25').replace(' ','%20').replace('&','%26')
def ic(n,c='vgm-i'): return '<svg class="%s" aria-hidden="true"><use href="#vgm-%s"/></svg>'%(c,n)
def build():
    s=['<nav aria-label="Main" class="lnav vgm" id="lnav">',
    '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>'+''.join('<symbol id="vgm-%s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">%s</symbol>'%(k,v) for k,v in SYM.items())+'</defs></svg>',
    '<div class="lnav-in">',
    '<a class="lnav-me" href="/p/aboutme.html"><span aria-hidden="true" class="vgp2"></span><span class="who"><b>Veeranjaneyulu Gogasani</b><small>Finance &amp; Accounting Manager</small></span><span class="go">About Me '+ic('arrow','i')+'</span></a>',
    '<form action="/search" class="vgm-sf" method="get" role="search"><label class="vgm-sr" for="vgm-q">Search articles</label>'+ic('search')+'<input id="vgm-q" name="q" placeholder="Search articles, tools, topics…" type="search" autocomplete="off"/><button type="submit">Go</button></form>',
    '<ul class="vgm-bar">',
    '<li><a class="on-home vgm-top" href="/">'+ic('home')+'<span>Home</span></a></li>']
    s.append('<li class="vgm-lnk vgm-port"><a class="vgm-top" href="/p/portfolio.html">'+ic('brief')+'<span>Portfolio</span></a></li>')
    for c in CATS:
        topics=''.join('<li><a href="%s" data-l="%s"><span>%s</span><em class="vgm-n" aria-hidden="true"></em></a></li>'%(lab(t),E_(t),E_(t)) for t in c['topics'])
        s.append('<li class="vgm-cat" data-k="%s" style="--acc:%s"><details><summary class="vgm-top">%s<span class="vgm-t"><span class="vgm-full">%s</span><span class="vgm-short">%s</span><small class="vgm-d">%s</small></span>%s</summary>'%(c['k'],c['acc'],ic(c['icon']),E_(c['label']),E_(c['short']),E_(c['sub']),ic('chev','vgm-chev')))
        s.append('<div class="vgm-panel"><div class="vgm-intro"><span class="vgm-badge">%s</span><h3>%s</h3><p>%s</p><a class="vgm-all" href="%s">Explore all articles %s</a><p class="vgm-lk"><a href="/search">Latest posts</a><a href="/p/explore-all-articles.html">All articles index</a></p></div>'%(ic(c['icon']),E_(c['label']),E_(c['desc']),lab(c['label']),ic('arrow')))
        s.append(('<div class="vgm-topics'+(' vgm-many' if len(c['topics'])>5 else '')+'"><h4>Explore topics</h4><ul>%s</ul></div>').replace('%s',topics,1))
        s.append('<div class="vgm-feat"><h4>Featured articles</h4><div class="vgm-cards" data-label="%s"><a class="vgm-more" href="%s">Latest %s articles %s</a></div></div></div></details></li>'%(E_(c['label']),lab(c['label']),E_(c['short'].lower() if c['k']!='tech' else 'technology'),ic('arrow')))
    s.append('<li class="vgm-cat vgm-mo" data-k="more" style="--acc:#F4B942"><details><summary class="vgm-top">'+ic('grid')+'<span class="vgm-t"><span class="vgm-full">More</span><span class="vgm-short">More</span><small class="vgm-d">Learning, resources and Slam Book</small></span>'+ic('chev','vgm-chev')+'</summary>'
      '<div class="vgm-panel vgm-small"><div class="vgm-topics"><h4>Learning corner</h4><ul>'
      '<li><a href="'+lab('English grammar')+'">'+ic('lang')+'<span>English grammar</span></a></li>'
      '<li><a href="'+lab('English tenses')+'">'+ic('lang')+'<span>English tenses</span></a></li>'
      '<li><a href="'+lab('Resources')+'">'+ic('book')+'<span>Resources</span></a></li></ul></div>'
      '<div class="vgm-topics"><h4>Discover</h4><ul>'
      '<li><a href="/p/explore-all-articles.html">'+ic('grid')+'<span>All articles</span></a></li>'
      '<li><a class="slam" href="https://docs.google.com/forms/d/1IAg8xqfJP1Vwii_k3bs1zr_kQCHmjGf0PLEFjPMzgsg/viewform" rel="noopener" target="_blank">'+ic('pen')+'<span>Slam Book</span><b class="new">New</b></a></li>'
      '</ul></div></div></details></li>')
    s.append('</ul>')
    s.append('<div class="vgm-foot"><p class="vgm-fh">Quick links</p><div class="vgm-q">'
      '<a href="/p/portfolio.html">'+ic('brief')+'Portfolio</a><a href="/p/explore-all-articles.html">'+ic('grid')+'All articles</a><a href="/search/label/Resources">'+ic('book')+'Resources</a><a href="https://docs.google.com/forms/d/1IAg8xqfJP1Vwii_k3bs1zr_kQCHmjGf0PLEFjPMzgsg/viewform" rel="noopener" target="_blank">'+ic('pen')+'Slam Book</a></div>'
      '<div class="vgm-soc">'+''.join('<a aria-label="%s" href="%s" rel="noopener" target="_blank" class="vs-%s"><svg class="i" aria-hidden="true"><use href="#s-%s"/></svg></a>'%(n,u,c,{'in':'li'}.get(c,c)) for n,u,c in SOC)+'</div></div>')
    s.append('</div></nav>')
    return '\n'.join(s)
if __name__=='__main__':
    open('/home/claude/nav/src/vgm.html','w').write(build());json.dump(CATS,open('/home/claude/nav/src/cats.json','w'))
