/* PAN24 Product Detail Route Loader (v1.4 - safe canary gate + ivory curtain fade + bundle preload + FOUC guard + native detail hide + mobile chat lift + option-click scroll keep, 2026-12-26e) */
(function(){
  var html = document.documentElement;
  var guardReleased = false;
  var CURTAIN_ID = 'pan24-soft-curtain';
  var CURTAIN_CSS_ID = 'pan24-curtain-css';
  var CURTAIN_CSS = "#pan24-soft-curtain{position:fixed;top:0;left:0;right:0;bottom:0;margin:0;padding:0;border:0;background:#FAF9F5;z-index:2147483000;opacity:1;transition:opacity 180ms ease;display:flex;align-items:center;justify-content:center;box-sizing:border-box;}#pan24-soft-curtain.pan24-sc-out{opacity:0 !important;pointer-events:none !important;}#pan24-soft-curtain .pan24-sc-box{display:flex;flex-direction:column;align-items:center;gap:12px;font-family:-apple-system,BlinkMacSystemFont,'Pretendard','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:13px;font-weight:500;letter-spacing:.02em;line-height:1.2;color:#8B8474;}#pan24-soft-curtain .pan24-sc-spin{display:block;width:22px;height:22px;border-radius:50%;border:2px solid #E7E2D4;border-top-color:#A69B7D;box-sizing:border-box;animation:pan24scspin .7s linear infinite;}#pan24-soft-curtain .pan24-sc-bar{position:absolute;left:0;top:0;width:100%;height:3px;overflow:hidden;background:rgba(166,155,125,.18);}#pan24-soft-curtain .pan24-sc-bar i{position:absolute;top:0;left:0;width:32%;height:100%;background:#B3A98C;border-radius:0 3px 3px 0;animation:pan24scbar 1.1s ease-in-out infinite;}@keyframes pan24scspin{to{transform:rotate(360deg)}}@keyframes pan24scbar{0%{left:-34%}100%{left:100%}}@media (prefers-reduced-motion:reduce){#pan24-soft-curtain .pan24-sc-spin{animation:none;}#pan24-soft-curtain .pan24-sc-bar i{animation:none;left:34%;}}";

  function pan24ReleaseGuard() {
    if (guardReleased) return;
    guardReleased = true;
    try {
      var g = document.getElementById('pan24-fouc-guard');
      if (g && g.parentNode) g.parentNode.removeChild(g);
      html.classList.remove('pan24-loading');
    } catch (e) {}
  }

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
    if (!target) return;   /* 아래 모든 부가 동작은 대상 143개 상품에서만 실행 (비대상 상품·일반 방문자 0% 변화) */
    window.__PAN24_LOADER_DONE__ = true;

    var head = document.head || html;
    var T = null;
    try { T = window.__PAN24_T = { loader: (new Date()).getTime() }; } catch (_e) {}

    /* ===== [0] 아이보리 커튼 (v1.4) =========================================
       v1.3까지는 본문을 visibility:hidden 으로 비워 두어 '흰 구멍'이 보였다가 위젯이 확 튀어나왔다.
       v1.4는 첫 페인트부터 아이보리(#FAF9F5) 커튼으로 덮고, 위젯 마운트 후 180ms 페이드로 걷어 낸다.
       · 최초 직접 진입(direct): 얇은 상단 진행 바만 있는 조용한 아이보리 커튼 (팝업 느낌 없음)
       · 옵션 전환 재진입(reentry, pan24_scroll_keep 있음): 작은 스피너 + '옵션 변경 중…'
       · 옵션 클릭으로 다른 상품 페이지로 떠나는 순간(beforeunload)에도 같은 커튼을 올려
         '이전 화면 → 흰 화면 → 새 화면' 3단 튐을 아이보리 1회 전환으로 바꾼다.
       ※ target 체크를 통과한 대상 143개 상품에서만 실행 — 일반 방문자·비대상 상품 0% 변화. */
    function pan24CurtainStyleEnsure() {
      if (document.getElementById(CURTAIN_CSS_ID)) return;
      var s = document.createElement('style');
      s.id = CURTAIN_CSS_ID;
      s.textContent = CURTAIN_CSS;
      (document.head || html).appendChild(s);
    }
    function pan24CurtainShow(mode) {
      try {
        if (document.getElementById(CURTAIN_ID)) return;
        pan24CurtainStyleEnsure();
        var el = document.createElement('div');
        el.id = CURTAIN_ID;
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = (mode === 'reentry')
          ? '<div class="pan24-sc-box"><span class="pan24-sc-spin"></span><span class="pan24-sc-txt">옵션 변경 중…</span></div>'
          : '<div class="pan24-sc-bar"><i></i></div>';
        (document.body || document.documentElement).appendChild(el);
        if (T && !T.curtain) T.curtain = (new Date()).getTime();
      } catch (_e) {}
    }
    function pan24CurtainFade() {
      try {
        var el = document.getElementById(CURTAIN_ID);
        if (!el || el.classList.contains('pan24-sc-out')) return;
        if (T && !T.fadeStart) T.fadeStart = (new Date()).getTime();
        el.classList.add('pan24-sc-out');
        setTimeout(function () {
          try { if (el.parentNode) el.parentNode.removeChild(el); } catch (_e) {}
          if (T && !T.removed) T.removed = (new Date()).getTime();
        }, 230);
      } catch (_e) {}
    }
    function pan24CurtainKill() {
      try {
        var el = document.getElementById(CURTAIN_ID);
        if (el && el.parentNode) el.parentNode.removeChild(el);
        if (T && !T.removed) T.removed = (new Date()).getTime();
      } catch (_e) {}
    }

    /* [G] 옵션 클릭 스크롤 유지 (v1.3) + 떠나는 순간 커튼 (v1.4) — 대상 143개 상품에서만.
           옵션 버튼(규격·타입·모드 등) 클릭 직전 scrollY 저장 →
           새 상품 페이지에서 위젯 + #p24d-detail 마운트 확인 후 가림막 해제 직전에 복원(20초 이내, 1회). */
    var SCROLL_KEY = 'pan24_scroll_keep';
    var scrollKeep = null;
    try {
      var rawKeep = sessionStorage.getItem(SCROLL_KEY);
      if (rawKeep) {
        var sk = JSON.parse(rawKeep);
        var age = Date.now() - ((sk && sk.ts) || 0);
        if (sk && typeof sk.y === 'number' && sk.y >= 0 && age >= 0 && age < 20000) {
          scrollKeep = sk;
          try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (_e) {}
        } else {
          sessionStorage.removeItem(SCROLL_KEY);
        }
      }
    } catch (_e) {}

    /* 첫 페인트 전에 커튼을 올린다 (직접 진입이면 상단 진행 바, 옵션 전환이면 스피너) */
    pan24CurtainShow(scrollKeep ? 'reentry' : 'direct');

    var pendingNav = 0, navStarted = false, pendingTimer = null;
    function pan24ScrollKeepClick(ev) {
      try {
        var t = ev.target;
        if (!t || !t.closest) return;
        var el = t.closest('[data-type],[data-mode],[data-size],[data-prod],[data-go],[data-material],[data-thick],[data-face],[data-surface],[data-height],[data-cat],[data-color],.p24-opt,.p24-chip,.p24-choice');
        if (!el) return;
        if (el.disabled) return;
        var ts = (new Date()).getTime();
        try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ y: Math.round(window.scrollY || 0), ts: ts })); } catch (_e) {}
        pendingNav = ts;
        navStarted = false;
        if (pendingTimer) clearTimeout(pendingTimer);
        pendingTimer = setTimeout(function () {
          /* 600ms 안에 페이지를 떠나지 않았으면(같은 상품 안의 옵션 변경) 남겨 둔 스크롤 값을 지운다.
             → 뒤에 다른 링크로 이동할 때 엉뚱한 스크롤 복원·스피너가 뜨지 않게. */
          if (navStarted || pendingNav !== ts) return;
          pendingNav = 0;
          try {
            var raw = sessionStorage.getItem(SCROLL_KEY);
            if (raw) { var skk = JSON.parse(raw); if (skk && skk.ts === ts) sessionStorage.removeItem(SCROLL_KEY); }
          } catch (_e) {}
        }, 600);
      } catch (_e) {}
    }
    window.addEventListener('click', pan24ScrollKeepClick, true);

    /* beforeunload/pagehide 는 실제로 페이지를 떠날 때만 발생 →
       같은 상품 안의 옵션 클릭(색상·수량 등)에서는 커튼이 뜨지 않는다. */
    var leaveFailsafe = null;
    function pan24OnLeave() {
      try {
        if (!pendingNav || navStarted) return;
        if (((new Date()).getTime() - pendingNav) > 2500) return;
        navStarted = true;
        pan24CurtainShow('reentry');
        if (leaveFailsafe) clearTimeout(leaveFailsafe);
        leaveFailsafe = setTimeout(function () { pan24CurtainKill(); }, 6000);
      } catch (_e) {}
    }
    window.addEventListener('beforeunload', pan24OnLeave);
    window.addEventListener('pagehide', pan24OnLeave);
    window.addEventListener('pageshow', function (ev) { try { if (ev && ev.persisted) pan24CurtainKill(); } catch (_e) {} });

    var scrollUserTouched = false;
    function pan24RestoreScroll() {
      if (!scrollKeep) return;
      var y = scrollKeep.y;
      scrollKeep = null;
      try { sessionStorage.removeItem(SCROLL_KEY); } catch (_e) {}
      try {
        try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (_e) { window.scrollTo(0, y); }
      } catch (_e) {}
      /* 이미지 lazy 로딩 등으로 페이지 높이가 잠시 부족하면 스크롤이 잘릴 수 있어
         사용자가 직접 스크롤하기 전까지 짧게 재시도한다. */
      var delays = [150, 400, 800, 1400, 2200];
      var touch = function () { scrollUserTouched = true; };
      try {
        window.addEventListener('wheel', touch, { passive: true });
        window.addEventListener('touchstart', touch, { passive: true });
        window.addEventListener('keydown', touch, true);
      } catch (_e) {}
      var run = function (i) {
        if (scrollUserTouched || i >= delays.length) return;
        if (Math.abs((window.scrollY || 0) - y) > 2) {
          try { window.scrollTo(0, y); } catch (_e) {}
        }
        setTimeout(function () { run(i + 1); }, delays[i]);
      };
      setTimeout(function () { run(0); }, 100);
    }

    /* [A] FOUC guard — 순정 상단/상세(옛 화면)가 첫 페인트에 보이지 않게 가림.
           새 위젯 + #p24d-detail 마운트 즉시 해제(아래 [F]). */
    html.classList.add('pan24-loading');
    if (!document.getElementById('pan24-fouc-guard')) {
      var fg = document.createElement('style');
      fg.id = 'pan24-fouc-guard';
      fg.textContent = 'html.pan24-loading #prod_detail .goods_wrapper,html.pan24-loading .goods_wrapper,html.pan24-loading #prod_detail_body,html.pan24-loading .prod_detail_body,html.pan24-loading ._prod_detail_detail_lazy_load,html.pan24-loading ._prod_detail_detail_lazy_load_mobile,html.pan24-loading .detail_detail_wrap,html.pan24-loading .detail_detail_wrap_mobile,html.pan24-loading .prod_detail_detail{visibility:hidden !important;opacity:0 !important;}';
      head.appendChild(fg);
    }

    /* [B] 옛 순정 상세 본문(옛 가격표) 비노출 — 대상 상품에서만.
           구매평/Q&A(#first_review·#first_qna = .detail_review_wrap*·.detail_qna_wrap*)와
           새 상세(#p24d-detail → #first_detail 안의 dwrap)는 건드리지 않는다.
           ※ 위젯이 '#prod_detail_body' 를 offsetParent 로 찾아 마운트 위치를 잡으므로
              display:none 적용은 위젯 마운트가 끝난 뒤([F])에 한다. */
    function pan24ApplyNativeHide() {
      if (document.getElementById('pan24-hide-native-detail')) return;
      var hd = document.createElement('style');
      hd.id = 'pan24-hide-native-detail';
      hd.textContent = '#prod_detail_body,.prod_detail_body,._prod_detail_detail_lazy_load,._prod_detail_detail_lazy_load_mobile,.prod_detail_detail,#prod_detail_detail_target,#prod_detail_detail_target_mobile{display:none !important;}';
      (document.head || html).appendChild(hd);
    }

    /* [C] 모바일 채널톡 런처 띄우기 — 런처 버튼은 shadow DOM 안(position:fixed; bottom:18px)이라
           문서 CSS로는 못 움직인다 → shadow root 안에 스타일을 직접 주입.
           열린 상담창(전체화면 iframe)은 위로 밀리면 안 되므로 bottom:0 으로 중화한다. */
    var st = document.getElementById('pan24-ch-offset');
    if (!st) { st = document.createElement('style'); st.id = 'pan24-ch-offset'; head.appendChild(st); }
    st.textContent = '@media (max-width:768px){#ch-plugin-entry{bottom:132px !important;}#ch-plugin #ch-plugin-script-iframe,#ch-plugin iframe[title*=\"Channel\"],#ch-plugin iframe[title*=\"채널\"]{bottom:0 !important;}}';

    function pan24ChatShadowFix() {
      try {
        var entry = document.getElementById('ch-plugin-entry');
        if (!entry) return false;
        for (var i = 0; i < entry.children.length; i++) {
          var c = entry.children[i];
          var sr = c.shadowRoot;
          if (!sr) continue;
          if (!sr.querySelector('[class*=\"LauncherButtonWrapper\"]')) continue;
          if (sr.querySelector('#pan24-ch-shadow-fix')) return true;
          var sf = document.createElement('style');
          sf.id = 'pan24-ch-shadow-fix';
          sf.textContent = '@media (max-width:768px){[class*=\"LauncherButtonWrapper\"]{bottom:132px !important;}}';
          sr.appendChild(sf);
          return true;
        }
      } catch (e) {}
      return false;
    }

    /* [D] 모바일 레이아웃 구제: 모바일에서는 새 상세(dwrap)가 위젯이 숨기는
           #prod_detail .goods_wrapper 안에 끼워진다 → 탭·상세·구매평·Q&A 블록
           (.categorize-mobile._categorize_mobile)을 그 바깥(숨긴 wrapper 바로 뒤)으로 옮긴다. */
    function pan24MobileRescue() {
      try {
        var dv = document.querySelector('[id^=\"p24-global-detail-\"]');
        if (!dv || dv.offsetParent !== null) return;
        var gw = document.querySelector('#prod_detail .goods_wrapper');
        var mob = document.querySelector('.categorize-mobile._categorize_mobile');
        if (gw && mob && gw.contains(mob) && gw.parentNode) gw.parentNode.insertBefore(mob, gw.nextSibling);
      } catch (e) {}
    }

    function pan24Mounted() {
      return !!(document.querySelector('.p24-global-route-wrap') && document.getElementById('p24d-detail') && html.classList.contains('p24-skin'));
    }

    /* [E] 라우트 번들 로드 — preload 힌트를 먼저 걸어 두고 defer 스크립트로 실행 (파싱을 막지 않음) */
    var bundleUrl = base + target + '?v=' + encodeURIComponent(ver);
    try {
      var pl = document.createElement('link');
      pl.rel = 'preload';
      pl.as = 'script';
      pl.href = bundleUrl;
      pl.crossOrigin = 'anonymous';
      try { pl.setAttribute('fetchpriority', 'high'); } catch (_e) {}
      head.appendChild(pl);
    } catch (_e) {}
    var sc = document.createElement('script');
    sc.src = bundleUrl;
    sc.defer = true;
    sc.crossOrigin = 'anonymous';
    sc.onerror = function () {
      /* 번들 로드 실패 → 커튼·가림막 해제 + 옛 상세 숨김 제거로 순정 화면 복구 */
      if (T) T.error = (new Date()).getTime();
      pan24CurtainKill();
      pan24ReleaseGuard();
      var hdn = document.getElementById('pan24-hide-native-detail');
      if (hdn && hdn.parentNode) hdn.parentNode.removeChild(hdn);
    };
    head.appendChild(sc);

    /* [F] 새 위젯 + #p24d-detail 마운트 즉시 가림막 해제 + 커튼 페이드 (50ms 폴링 + MutationObserver),
           3,500ms 안전 타이머(failsafe)로 빈 화면에 갇히지 않게 한다. */
    var startTs = (new Date()).getTime();
    var finished = false, timedOut = false, lastRun = 0, lateId = null;
    var pollId = setInterval(tick, 50);

    function tick() {
      if (finished) return;
      var now = (new Date()).getTime();
      if (now - lastRun < 30) return;
      lastRun = now;
      pan24ChatShadowFix();
      pan24MobileRescue();
      if (pan24Mounted()) {
        finished = true;
        pan24ApplyNativeHide();
        pan24RestoreScroll();   /* 가림막 해제 직전에 저장된 스크롤 위치 복원 (v1.3) */
        pan24ReleaseGuard();
        if (T && !T.mount) T.mount = now;
        try {
          if (window.requestAnimationFrame) {
            requestAnimationFrame(function () { requestAnimationFrame(function () { pan24CurtainFade(); }); });
          } else { pan24CurtainFade(); }
        } catch (_e) { pan24CurtainFade(); }
        clearInterval(pollId);
        if (!lateId) {
          var w = 0;
          lateId = setInterval(function () { pan24ChatShadowFix(); if (++w > 150) clearInterval(lateId); }, 2000);
        }
        return;
      }
      if (!timedOut && now - startTs >= 3500) {
        timedOut = true;
        clearInterval(pollId);
        if (T && !T.failsafe) T.failsafe = now;
        pan24CurtainKill();          /* failsafe: 커튼 즉시 제거 */
        pan24ReleaseGuard();          /* failsafe: 가림막만 해제 */
        var late = 0;
        lateId = setInterval(function () {
          pan24ChatShadowFix();
          pan24MobileRescue();
          if (pan24Mounted()) { pan24ApplyNativeHide(); pan24RestoreScroll(); clearInterval(lateId); return; }
          if (++late > 120) clearInterval(lateId);
        }, 500);
      }
    }

    try {
      var mo = new MutationObserver(function () { tick(); });
      mo.observe(html, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 8000);
    } catch (e) {}
    tick();
  } catch (e) {
    pan24ReleaseGuard();
    if (window.console && console.warn) console.warn('[PAN24 loader]', e);
  }
})();
