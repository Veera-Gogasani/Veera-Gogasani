"""Apply the VGX upgrade to a portfolio HTML string (works on the live rendered page and on the Blogger source)."""
import re, sys, pathlib
D = pathlib.Path(__file__).parent
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">'
ITEMS_A = ['Multi-entity accounting', 'Month-end close', 'India & USA payroll', 'GST & TDS compliance', 'Financial reporting & MIS',
           'Audit readiness', 'Due diligence', 'Process automation', 'Budgeting & FP&A']
ITEMS_B = ['QuickBooks', 'Zoho Books', 'NetSuite', 'Tally', 'Power BI', 'Advanced Excel', 'ADP RUN', 'Gusto', 'Keka HRMS']

def band(cls, items):
    one = ''.join('<span>%s</span><i>&#10022;</i>' % x.replace('&', '&amp;') for x in items)
    return '<div class="vx-band %s"><div class="vx-track">%s%s</div></div>' % (cls, one, one)

RIBBON = '<div class="vx-rib" aria-hidden="true">' + band('b', ITEMS_B) + band('a', ITEMS_A) + '</div>\n'
CUE = '<a class="vx-cue" href="#vgp-about"><span class="m" aria-hidden="true"></span>Scroll to explore</a>'

def must(h, old, new, cnt=1):
    n = h.count(old)
    if n != cnt:
        raise SystemExit('pattern count %d (want %d): %s' % (n, cnt, old[:80]))
    return h.replace(old, new)


STORE = 'https://chromewebstore.google.com/detail/gst-rocket-%E2%80%93-consolidated/edmgjokgjljniagbigdmbgfeicgmjiaa'
def ic(n, cls='vp-ic'): return '<svg class="%s" aria-hidden="true"><use href="#%s"></use></svg>' % (cls, n)
PERSONAL_HEAD = '<div class="vx-perh" data-cat="personal"><h3>Personal projects</h3><p>Tools I designed, built and published myself.</p></div>\n'
def gst_rocket(logo):
    return ('<div>\n'
     '<div class="vp-tags"><span class="vp-pnum">Project 01</span><span class="vp-tag vp-per">' + ic('i-wrench') + 'Personal project</span><span class="vp-tag vp-live">' + ic('b-chr','vp-bi') + 'Live on Chrome Web Store</span></div>\n'
     '<div class="vp-ptop">' + logo + '<div><h3 id="vh-p1">GST Rocket – Consolidated Return Downloader</h3>'
     '<p class="vx-tagl">A full year of GST returns in one click – consolidated in Excel, PDF and reconciliations.</p></div></div>\n'
     '<div class="vx-meta"><span>Chrome extension</span><span>For accountants, CAs &amp; businesses</span></div>\n'
     '<div class="vx-ret"><b>Returns:</b><span>GSTR-1</span><span>GSTR-2A</span><span>GSTR-2B</span><span>GSTR-3B</span><span>Table 8A</span><span>GSTR-9</span><span>GSTR-9C</span></div>\n'
     '<ul class="vx-fg">'
     '<li>' + ic('i-xls') + '<span><b>Excel, PDF, JSON &amp; CSV</b>Monthly workbooks and one consolidated summary.</span></li>'
     '<li>' + ic('i-scale') + '<span><b>Month-wise reconciliation</b>GSTR-1 vs GSTR-3B, GSTR-2B vs GSTR-3B and more.</span></li>'
     '<li>' + ic('i-check') + '<span><b>Filing status at a glance</b>Status for every month, with nil returns marked.</span></li>'
     '<li>' + ic('i-zap') + '<span><b>Picks up where it stopped</b>Resumes the remaining months after a portal logout.</span></li>'
     '</ul>\n'
     '<p class="vx-priv">' + ic('i-lock') + '<span>Uses your own portal login – no password, CAPTCHA or OTP is collected. An independent tool, not affiliated with GSTN or the Government of India.</span></p>\n'
     '<div class="vp-btns"><a class="vp-btn vp-teal" href="' + STORE + '" rel="noopener noreferrer" target="_blank">' + ic('b-chr','vp-bi') + 'Add to Chrome – free</a>'
     '<a class="vp-btn vp-line vp-sm" href="https://gst-reconapp.ample.run/privacy" rel="noopener noreferrer" target="_blank">' + ic('i-shield') + 'Privacy policy</a></div>\n'
     '</div>\n')


import base64 as _b64
LOGO_URI = 'data:image/webp;base64,' + _b64.b64encode((D / 'gst-rocket.webp').read_bytes()).decode()
LOGO_IMG = '<img alt="GST Rocket extension logo" height="64" width="64" loading="lazy" decoding="async" src="' + LOGO_URI + '">'
MONTHS = ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar']
NIL = {'Jun','Nov'}
def mock():
    cells = ''.join('<li data-s="%s"><span>%s</span><em>%s</em></li>' % ('nil' if m in NIL else 'ok', m, 'Nil' if m in NIL else 'Filed') for m in MONTHS)
    return ('<div class="vx-mwrap">\n<div class="vx-mbox">'
     '<div class="vx-mock" role="img" aria-label="Illustration of the GST Rocket extension downloading a full year of GSTR-3B returns into one ZIP">'
     '<div class="vx-mbar"><i></i><i></i><i></i><span>GST Rocket · Consolidated Return Downloader</span><em>v3.0.2</em></div>'
     '<div class="vx-mbody">'
     '<div class="vx-mhead"><img alt="" src="' + LOGO_URI + '" width="44" height="44"><div><b>GST Rocket</b><small>Sample company · FY 2025-26</small></div><span class="vx-ok"><i></i>Portal connected</span></div>'
     '<div class="vx-mrow"><div><small>Return</small><span>GSTR-3B</span></div><div><small>Period</small><span>Apr 2025 – Mar 2026</span></div></div>'
     '<ol class="vx-months">' + cells + '</ol>'
     '<div class="vx-mp"><div class="t"><span>Downloading returns</span><b>0%</b></div><div class="bar"><i></i></div></div>'
     '<div class="vx-mout"><span>Output</span><b>ZIP · 12 monthly Excel files + consolidated summary</b></div>'
     '</div></div>\n'
     '<span class="vx-fl f1" aria-hidden="true"><b>7</b> return types</span>'
     '<span class="vx-fl f2" aria-hidden="true">GSTR-1 vs 3B <b>reconciled</b></span></div>\n'
     '<ol class="vx-flow">'
     '<li><b>Log in yourself</b>Sign in to gst.gov.in as usual, for one company at a time.</li>'
     '<li><b>Pick return &amp; months</b>Choose one return type and the months or full year you need.</li>'
     '<li><b>Download one ZIP</b>Monthly files plus a consolidated summary, ready to work with.</li>'
     '</ol>\n'
     '<p class="vx-mcap">Illustration of the extension · sample data</p>\n'

     '</div>\n')

def apply_project(h):
    s = re.search(r'<article class="vp-feat[^"]*"[^>]*>\s*', h)
    if not s: raise SystemExit('vp-feat not found')
    h = h[:s.start()] + s.group(0).replace('class="vp-feat', 'class="vp-feat vx-gr', 1) + h[s.end():]
    s = re.search(r'<article class="vp-feat[^"]*"[^>]*>\s*', h)
    st = s.end()
    en = re.search(r'<div>\s*<div class="vp-gal-main">', h[st:])
    if not en: raise SystemExit('gallery not found')
    left = h[st:st+en.start()]
    lm = re.search(r'<img[^>]*alt="GST Data Fetcher extension logo"[^>]*>', left)
    logo = LOGO_IMG
    h = h[:st] + gst_rocket(logo) + h[st+en.start():]
    g0 = h.find('<div class="vp-gal-main">', st)
    r0 = h.rfind('<div>', st, g0)
    r1 = h.find('</article>', g0)
    r1 = h.rfind('</div>', r0, r1)
    h = h[:r0] + '<div class="vx-mcol">' + mock() + '</div>' + h[r1+6:]
    h = h.replace('alt="GST Data Fetcher screenshot: ', 'alt="GST Rocket screenshot: ')
    h = h.replace("gm.alt='GST Data Fetcher screenshot: '", "gm.alt='GST Rocket screenshot: '")
    h = re.sub(r'https://chromewebstore\.google\.com/detail/gst-data-fetcher[^"\']*', STORE, h)
    # personal-projects heading before Project 01
    k = s.start()
    h = h[:k] + PERSONAL_HEAD + h[k:]
    return h

EXTRA = {
 'Technovert Solutions': ['Month-end accruals, prepaids, provisions and deferred revenue, with statements kept audit-ready under US GAAP and Indian GAAP.',
                          'Led the migration of the books from QuickBooks Online to Zoho Books without a break in reporting continuity.'],
 'Keka Technologies': ['A concurrent shared-finance assignment within the Technovert tenure, for the sister company behind Keka HRMS.',
                       'Handled finance and accounting for the SaaS HR and payroll software business for about six years.'],
 'Euclid Innovations': ['Timesheet-based customer invoicing, payroll and C2C payments, vendor payments, and bank and credit card reconciliations.',
                        'Applied customer receipts in SAP, chased overdue invoices and processed statutory payments by NEFT and RTGS.'],
 'Gifting Online India': ['Set up supplier and employee accounts and handled invoicing and client billing.',
                          'Managed employee timesheets in SpringAhead and coordinated US payroll with payroll agencies and the CPA.'],
 'Kanada Nalluri': ['Verified AR, AP and general ledgers and reported non-compliance and system deviations to the reporting officer.',
                    'Prepared trial balances and finalised profit and loss accounts and balance sheets for proprietorship and partnership firms.'],
}
def apply_extra(h):
    j0 = h.find('id="vgp-journey"'); j1 = h.find('</section>', j0)
    sec = h[j0:j1]
    for key, lines in EXTRA.items():
        k = sec.find('>' + key)
        if k < 0: raise SystemExit('journey entry not found: ' + key)
        e = sec.find('</article>', k)
        art = sec[k:e]
        lis = ''.join('<li>%s</li>' % x for x in lines)
        if '</ul>' in art:
            u = art.rfind('</ul>'); art2 = art[:u] + lis + art[u:]
        else:
            pp = art.rfind('</p>'); art2 = art[:pp+4] + '\n<ul>' + lis + '</ul>' + art[pp+4:]
        sec = sec[:k] + art2 + sec[e:]
    return h[:j0] + sec + h[j1:]

def apply(h):
    h = apply_project(h)
    h = apply_extra(h)
    # hero: "Get in Touch" -> "Mail me"
    m = re.search(r'<a class="vp-btn vp-ghost" href="#vgp-contact">(.*?)Get in Touch</a>', h, re.S)
    if not m: raise SystemExit('hero ghost button not found')
    h = h.replace(m.group(0), '<a class="vp-btn vp-ghost" href="mailto:Gogasani@outlook.com" data-mailme="">%sMail me</a>' % m.group(1))
    # scroll cue after KPI strip
    i = h.find('<div class="vp-kpis">'); j = i
    depth = 0
    for t in re.finditer(r'<div\b|</div>', h[i:]):
        depth += 1 if t.group().startswith('<div') else -1
        if depth == 0: j = i + t.end(); break
    h = h[:j] + '\n' + CUE + h[j:]
    # ribbon above About
    k = h.find('id="vgp-about"'); k = h.rfind('<section', 0, k)
    h = h[:k] + RIBBON + h[k:]
    # About heading
    h = must(h, 'id="vh-about">About <span class="vp-acc">Me</span></h2>',
             'id="vh-about"><span class="vp-eye vx-abq">About me</span>A finance leader who still <span class="vp-acc">loves the detail.</span></h2>')
    # Journey heading + lead
    h = must(h, '<p class="vp-lead">From a chartered accountancy firm to leading finance operations for India and USA entities.</p>',
             '<p class="vp-lead">From a chartered accountancy firm in 2012 to leading India and USA finance operations today.</p>')
    css = (D / 'vgx.css').read_text(); js = (D / 'vgx.js').read_text()
    # phase 2: month-end close section after the hero
    k = h.find('id="vgp-top"'); k = h.find('</section>', k) + 10
    h = h[:k] + '\n' + (D / 'p2.html').read_text() + h[k:]
    head = FONTS + '<style id="vgx-css">' + css + '</style><style id="vgx-p2">' + (D/'p2.css').read_text() + '</style><style id="vgx-p3">' + (D/'p3.css').read_text() + '</style>'
    tail = ('<script id="vgx-js">' + js + '</script><script id="vgx-p2js">' + (D/'p2.js').read_text() + '</script>'
            '<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script><script id="vgx-p3js">' + (D/'p3.js').read_text() + '</script>')
    return h, head, tail

if __name__ == '__main__':
    src, out = sys.argv[1], sys.argv[2]
    h = open(src).read()
    h, head, tail = apply(h)
    h = h.replace('</head>', head + '</head>', 1)
    h = h.replace('</body>', tail + '</body>', 1)
    open(out, 'w').write(h)
    print('ok', len(h))
