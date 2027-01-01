(function(){var R=document.getElementById('itc');var $=function(s,c){return (c||R).querySelector(s)};var ACT_VIEW='x',ACT_DL='https://github.com/Veera-Gogasani/Veera-Gogasani/raw/main/docs/Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf';
  /* ---------- Income-tax Act reader: opens on this page (PDF.js), no redirect ---------- */
  var ACT_SRC = 'https://cdn.jsdelivr.net/gh/Veera-Gogasani/Veera-Gogasani@main/docs/Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf';
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var PV = null;
  function loadScript(u) { return new Promise(function (ok, no) { var x = document.createElement('script'); x.src = u; x.onload = ok; x.onerror = no; document.head.appendChild(x); }); }
  function pvDownload(a) {
    var lab = a.textContent; a.textContent = 'Preparing\u2026';
    fetch(ACT_SRC).then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(function (b) {
      var u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = 'Income-tax-Act-2025-as-amended-by-Finance-Act-2026.pdf'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); a.textContent = lab;
    }).catch(function () { a.textContent = lab; window.location.href = ACT_DL; });
  }
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  function pvBuild() {
    var m = document.createElement('div'); m.id = 'itx-pdfv'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Income-tax Act, 2025 \u2013 full text'); m.hidden = true;
    m.innerHTML = '<div class="pv-bar"><div class="pv-t"><b>Income-tax Act, 2025</b><span>As amended by the Finance Act, 2026 \u00b7 686 pages</span></div>' +
      '<div class="pv-c"><div class="pv-g"><button type="button" data-pv="prev" aria-label="Previous page">' + SVG('M15 6l-6 6 6 6') + '</button><label class="pv-pg">Page <input data-pv="pg" inputmode="numeric" value="1" aria-label="Page number"> <span>of <i data-pv="n">686</i></span></label><button type="button" data-pv="next" aria-label="Next page">' + SVG('M9 6l6 6-6 6') + '</button></div>' +
      '<div class="pv-g pv-z"><button type="button" data-pv="out" aria-label="Zoom out">' + SVG('M6 12h12') + '</button><span data-pv="zl">100%</span><button type="button" data-pv="in" aria-label="Zoom in">' + SVG('M6 12h12M12 6v12') + '</button></div>' +
      '<button type="button" class="pv-b" data-pv="find" aria-label="Search the Act">' + SVG('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4') + '<span>Search</span></button>' +
      '<button type="button" class="pv-b pv-dl" data-pv="dl" aria-label="Download PDF">' + SVG('M12 4v11M7 10l5 5 5-5M5 20h14') + '<span>Download</span></button>' +
      '<button type="button" class="pv-b pv-x" data-pv="x" aria-label="Close">' + SVG('M6 6l12 12M18 6L6 18') + '</button></div></div>' +
      '<div class="pv-find" hidden><div class="pv-fi"><input type="search" data-pv="q" placeholder="Search the Act \u2013 e.g. section 202, standard deduction, advance tax" aria-label="Search the Act"><button type="button" class="pv-go" data-pv="go">Search</button></div><div class="pv-fs" aria-live="polite"></div><div class="pv-res"></div></div>' +
      '<div class="pv-body" tabindex="0"><div class="pv-pages"></div><div class="pv-load"><span class="pv-spin"></span>Opening the Act\u2026</div></div>';
    document.body.appendChild(m);
    return m;
  }
  function pvOpen(push) {
    if (!PV) PV = { m: pvBuild(), doc: null, z: 1, w0: 408, h0: 624, pages: [], rendered: [], text: {}, cur: 1, sq: 0 };
    var m = PV.m; m.hidden = false; document.documentElement.classList.add('itx-pvon');
    if (push && location.hash !== '#act-reader') history.pushState({ itxpv: 1 }, '', '#act-reader');
    setTimeout(function () { m.querySelector('[data-pv=x]').focus(); }, 30);
    if (!PV.bound) pvBind();
    if (PV.doc) { pvLayout(); return; }
    var load = window.pdfjsLib ? Promise.resolve() : loadScript(PDFJS + 'pdf.min.js');
    load.then(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
      return window.pdfjsLib.getDocument({ url: ACT_SRC, cMapUrl: PDFJS + 'cmaps/', cMapPacked: true, standardFontDataUrl: PDFJS + 'standard_fonts/' }).promise;
    }).then(function (doc) {
      PV.doc = doc; m.querySelector('[data-pv=n]').textContent = doc.numPages;
      return doc.getPage(1).then(function (p) { var v = p.getViewport({ scale: 1 }); PV.w0 = v.width; PV.h0 = v.height; });
    }).then(function () {
      var wrap = m.querySelector('.pv-pages'), html = '';
      for (var i = 1; i <= PV.doc.numPages; i++) html += '<div class="pv-p" data-p="' + i + '"><span class="pv-pn">' + i + '</span></div>';
      wrap.innerHTML = html; PV.pages = [].slice.call(wrap.children);
      m.querySelector('.pv-load').remove(); pvLayout();
      PV.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) pvRender(+e.target.getAttribute('data-p')); }); }, { root: m.querySelector('.pv-body'), rootMargin: '900px 0px' });
      PV.pages.forEach(function (p) { PV.io.observe(p); });
    }).catch(function () {
      var l = m.querySelector('.pv-load'); if (l) l.innerHTML = 'The reader could not open here. <a href="' + ACT_VIEW + '" target="_blank" rel="noopener">Open the PDF</a> instead.';
    });
  }
  function pvClose(fromPop) {
    if (!PV || PV.m.hidden) return; PV.m.hidden = true; document.documentElement.classList.remove('itx-pvon'); PV.sq++;
    if (!fromPop && location.hash === '#act-reader') history.back();
    var b = $('[data-pv-open]'); if (b) b.focus();
  }
  function pvWidth() { var b = PV.m.querySelector('.pv-body'); return Math.round(Math.min(b.clientWidth - 24, 920) * PV.z); }
  function pvLayout() {
    if (!PV.pages.length) return; var w = pvWidth(), h = Math.round(w * PV.h0 / PV.w0), keep = PV.cur;
    PV.pw = w; PV.ph = h;
    PV.pages.forEach(function (p) { p.style.width = w + 'px'; p.style.height = h + 'px'; var c = p.querySelector('canvas'); if (c) c.remove(); p.classList.remove('done'); });
    PV.rendered = []; PV.m.querySelector('[data-pv=zl]').textContent = Math.round(PV.z * 100) + '%';
    pvGo(keep, true);
    var b = PV.m.querySelector('.pv-body'); PV.pages.forEach(function (p) { var r = p.getBoundingClientRect(), br = b.getBoundingClientRect(); if (r.bottom > br.top - 900 && r.top < br.bottom + 900) pvRender(+p.getAttribute('data-p')); });
  }
  function pvRender(n) {
    var p = PV.pages[n - 1]; if (!p || p.classList.contains('done') || p.classList.contains('busy')) return; p.classList.add('busy');
    var w = PV.pw;
    PV.doc.getPage(n).then(function (pg) {
      if (w !== PV.pw) { p.classList.remove('busy'); return; }
      var dpr = Math.min(window.devicePixelRatio || 1, 2), v = pg.getViewport({ scale: w / PV.w0 * dpr }), c = document.createElement('canvas');
      c.width = Math.floor(v.width); c.height = Math.floor(v.height); c.setAttribute('aria-label', 'Page ' + n);
      return pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise.then(function () {
        p.classList.remove('busy'); if (w !== PV.pw) return; p.appendChild(c); p.classList.add('done'); PV.rendered.push(n);
        if (PV.rendered.length > 16) { PV.rendered.sort(function (a, b) { return Math.abs(b - PV.cur) - Math.abs(a - PV.cur); }); var far = PV.rendered.shift(), fp = PV.pages[far - 1], fc = fp && fp.querySelector('canvas'); if (fc) { fc.width = 0; fc.remove(); } if (fp) fp.classList.remove('done'); }
      });
    }).catch(function () { p.classList.remove('busy'); });
  }
  function pvGo(n, instant) {
    if (!PV.doc) return; n = Math.max(1, Math.min(PV.doc.numPages, n | 0)); var b = PV.m.querySelector('.pv-body'), p = PV.pages[n - 1]; if (!p) return;
    b.scrollTo({ top: p.offsetTop - 12, behavior: instant ? 'auto' : 'smooth' }); PV.cur = n; PV.m.querySelector('[data-pv=pg]').value = n;
  }
  function pvFind(q) {
    var m = PV.m, fs = m.querySelector('.pv-fs'), res = m.querySelector('.pv-res'), id = ++PV.sq, hits = 0, i = 1;
    q = q.trim().toLowerCase().replace(/\s+/g, ' '); res.innerHTML = ''; if (q.length < 2 || !PV.doc) { fs.textContent = q.length ? 'Type at least 2 letters.' : ''; return; }
    var N = PV.doc.numPages;
    function txt(n) { if (PV.text[n] != null) return Promise.resolve(PV.text[n]); return PV.doc.getPage(n).then(function (pg) { return pg.getTextContent(); }).then(function (tc) { var t = tc.items.map(function (x) { return x.str; }).join(' ').replace(/\s+/g, ' '); PV.text[n] = t; return t; }); }
    function step() {
      if (id !== PV.sq) return; if (i > N || hits >= 60) { fs.textContent = hits ? hits + (hits >= 60 ? '+' : '') + ' match' + (hits === 1 ? '' : 'es') + ' \u2013 tap one to jump to the page' : 'No matches for \u201c' + q + '\u201d.'; return; }
      var batch = []; for (var k = 0; k < 6 && i <= N; k++, i++) batch.push(i);
      fs.textContent = 'Searching\u2026 page ' + batch[0] + ' of ' + N + (hits ? ' \u00b7 ' + hits + ' found' : '');
      Promise.all(batch.map(txt)).then(function (ts) {
        if (id !== PV.sq) return;
        ts.forEach(function (t, j) { var low = t.toLowerCase(), at = low.indexOf(q); if (at < 0 || hits >= 60) return; hits++;
          var a = Math.max(0, at - 60), sn = (a ? '\u2026' : '') + t.slice(a, at) + '<mark></mark>' + t.slice(at + q.length, at + q.length + 80) + '\u2026';
          var it = document.createElement('button'); it.type = 'button'; it.className = 'pv-hit'; it.setAttribute('data-go', batch[j]);
          it.innerHTML = '<b>Page ' + batch[j] + '</b><span></span>'; var sp = it.querySelector('span'); var parts = sn.split('<mark></mark>'); sp.appendChild(document.createTextNode(parts[0])); var mk = document.createElement('mark'); mk.textContent = t.substr(at, q.length); sp.appendChild(mk); sp.appendChild(document.createTextNode(parts[1]));
          res.appendChild(it); });
        setTimeout(step, 0);
      }).catch(function () { setTimeout(step, 0); });
    }
    step();
  }
  function pvBind() {
    PV.bound = 1; var m = PV.m, b = m.querySelector('.pv-body'), t = 0;
    m.addEventListener('click', function (e) {
      var k = e.target.closest('[data-pv]'), h = e.target.closest('.pv-hit'); if (h) { pvGo(+h.getAttribute('data-go')); if (window.innerWidth < 760) m.querySelector('.pv-find').hidden = true; return; }
      if (!k) return; var a = k.getAttribute('data-pv');
      if (a === 'x') pvClose(); else if (a === 'prev') pvGo(PV.cur - 1); else if (a === 'next') pvGo(PV.cur + 1);
      else if (a === 'in' || a === 'out') { PV.z = Math.max(0.6, Math.min(2.5, Math.round((PV.z + (a === 'in' ? 0.2 : -0.2)) * 10) / 10)); pvLayout(); }
      else if (a === 'find') { var f = m.querySelector('.pv-find'); f.hidden = !f.hidden; if (!f.hidden) m.querySelector('[data-pv=q]').focus(); }
      else if (a === 'go') pvFind(m.querySelector('[data-pv=q]').value);
      else if (a === 'dl') pvDownload(k.querySelector('span') || k);
    });
    m.querySelector('[data-pv=q]').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pvFind(this.value); } });
    var pg = m.querySelector('[data-pv=pg]');
    pg.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pvGo(+pg.value.replace(/\D/g, '')); pg.blur(); } });
    pg.addEventListener('focus', function () { pg.select(); });
    b.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { if (!PV.ph) return; var n = Math.floor((b.scrollTop + b.clientHeight * 0.3) / (PV.ph + 14)) + 1; n = Math.max(1, Math.min(PV.pages.length, n)); PV.cur = n; if (document.activeElement !== pg) pg.value = n; }, 80); }, { passive: true });
    document.addEventListener('keydown', function (e) { if (m.hidden) return; if (e.key === 'Escape') { e.preventDefault(); pvClose(); } });
    window.addEventListener('resize', function () { if (!m.hidden) { clearTimeout(PV.rt); PV.rt = setTimeout(pvLayout, 200); } });
    window.addEventListener('popstate', function () { if (location.hash !== '#act-reader') pvClose(true); else if (m.hidden) pvOpen(false); });
  }

window.__pvOpen=pvOpen;window.__pvFind=function(q){pvFind(q)};})();