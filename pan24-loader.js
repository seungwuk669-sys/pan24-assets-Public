/* PAN24 Product Detail Route Loader (v1.1 - safe canary gate, 2026-12-26) */
(function(){
  try {
    var cur = document.currentScript || document.querySelector('script[data-pan24-base]');
    if (!cur) return;
    var mode = (cur.getAttribute('data-pan24-mode') || 'live').toLowerCase();
    var q = new URLSearchParams(location.search || '');
    // Safe preview gate: when mode="preview", real shoppers see untouched Imweb site!
    if (mode === 'preview') {
      var allow = q.get('pan24_new') === '1' || q.get('preview_mode') === '1';
      try { if (q.get('pan24_new') === '1') sessionStorage.setItem('pan24_new', '1'); } catch(_e) {}
      try { if (q.get('pan24_new') === '0') { sessionStorage.removeItem('pan24_new'); allow = false; } } catch(_e) {}
      try { if (!allow && sessionStorage.getItem('pan24_new') === '1') allow = true; } catch(_e) {}
      if (!allow) return;
    }
    var idx = parseInt(q.get('idx') || '', 10);
    if (!idx || isNaN(idx)) return;
    if (window.__PAN24_LOADER_DONE__) return;
    var base = cur.getAttribute('data-pan24-base') || '';
    if (!base) return;
    if (base.slice(-1) !== '/') base += '/';
    var ver = cur.getAttribute('data-pan24-ver') || '20261226';
    var ROUTES = {"pan24-acrylic.js":[44,45],"pan24-aluminum.js":[202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,353,354,355,356,357,358,359,360,361,362,363,364,365],"pan24-canvas.js":[90],"pan24-openframe.js":[33,34,35],"pan24-pbb.js":[25,26,27,28,29,30,31,74,84,85,98,370,371],"pan24-poster.js":[91,92,93],"pan24-wood.js":[20,21,24,120,121]};
    var target = null;
    for (var file in ROUTES) {
      if (ROUTES.hasOwnProperty(file) && ROUTES[file].indexOf(idx) !== -1) {
        target = file;
        break;
      }
    }
    if (!target) return;
    window.__PAN24_LOADER_DONE__ = true;
    // Mobile ChannelTalk overlap guard: only when new product widget boots
    var st = document.createElement('style');
    st.id = 'pan24-ch-offset';
    st.textContent = '@media (max-width:768px){#ch-plugin-entry,.ch-desk-messenger,[id*="ch-plugin"],.ch-messenger-launcher{bottom:132px !important;}}';
    (document.head || document.documentElement).appendChild(st);
    var sc = document.createElement('script');
    sc.src = base + target + '?v=' + encodeURIComponent(ver);
    sc.defer = true;
    sc.crossOrigin = 'anonymous';
    (document.head || document.documentElement).appendChild(sc);
  } catch (e) {
    if (window.console && console.warn) console.warn('[PAN24 loader]', e);
  }
})();
