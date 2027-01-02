/* PAN24 /85 아트프린트 500점 확장 패치 (2027-01-02 · 440 + 세잔·뭉크·몬드리안 60 = 500)
   · origin: https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9/artprint500/pan24-artprint-500.js
   · /85 페이지의 인라인 갤러리 스니펫(440점 · v19.10)이 실행될 때 window.__pan24 를 가로채
     CATS · CLEAN 에 3개 컬렉션(각 20점)을 추가하고 사이드바·알약·시트·컬렉션 화면을 다시 그린다.
   · 기존 440점·가격·주문 로직은 건드리지 않는다(추가만). 같은 스크립트가 두 번 실행돼도 1회만 적용. */
(function () {
  'use strict';
  if (window.__PAN24_ARTPRINT_500__) return;
  window.__PAN24_ARTPRINT_500__ = true;
  try {
    var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (path !== '/85') return;
  } catch (e) { return; }

  var SPRITE_BASE = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/';
  var SPRITES = {
    cezanne: SPRITE_BASE + 'clean_cezanne.jpg',
    munch: SPRITE_BASE + 'clean_munch.jpg',
    mondrian: SPRITE_BASE + 'clean_mondrian.jpg'
  };
  var NEW_CATS = [{"key":"cezanne","ko":"폴 세잔","group":"classic","subgroup":"인상주의·색채","eyebrow":"PAN24 ART PRINT · PAUL CEZANNE","works":[{"code":"CEZ-001","name":"사과가 있는 정물","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,101,320,257]},{"code":"CEZ-002","name":"몽생빅투아르 (가르단 부근)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,113,320,233]},{"code":"CEZ-003","name":"마르세유만 (레스타크에서)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,113,320,233]},{"code":"CEZ-004","name":"밀짚모자를 쓴 자화상","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,36,320,387]},{"code":"CEZ-005","name":"벨뷔의 비둘기 집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,124,320,211]},{"code":"CEZ-006","name":"몽생빅투아르","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,561,320,258]},{"code":"CEZ-007","name":"체리와 복숭아가 있는 정물","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,559,320,262]},{"code":"CEZ-008","name":"사과와 배가 있는 정물","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,569,320,242]},{"code":"CEZ-009","name":"포플러","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,563,320,254]},{"code":"CEZ-010","name":"굽은 길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,491,320,398]},{"code":"CEZ-011","name":"탁자에 기댄 젊은 이탈리아 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,948,320,403]},{"code":"CEZ-012","name":"페퍼민트 병","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1021,320,257]},{"code":"CEZ-013","name":"가르단","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,950,320,400]},{"code":"CEZ-014","name":"강가의 시골집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,950,320,399]},{"code":"CEZ-015","name":"엑상프로방스 근처의 버려진 집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1024,320,251]},{"code":"CEZ-016","name":"마른강 둑","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1483,320,253]},{"code":"CEZ-017","name":"몽제룰의 굽은 길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1409,320,401]},{"code":"CEZ-018","name":"바위산의 숲길","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1478,320,264]},{"code":"CEZ-019","name":"할리퀸","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1055,1400,270,420]},{"code":"CEZ-020","name":"제라늄","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,1427,320,366]}]},{"key":"munch","ko":"에드바르 뭉크","group":"classic","subgroup":"황금·표현주의","eyebrow":"PAN24 ART PRINT · EDVARD MUNCH","works":[{"code":"MN-001","name":"절규","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,20,315,420]},{"code":"MN-002","name":"다리 위의 소녀들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,55,320,350]},{"code":"MN-003","name":"파도","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,40,320,380]},{"code":"MN-004","name":"해변의 젊은 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,20,320,419]},{"code":"MN-005","name":"베이어란의 꽃밭","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1392,20,276,420]},{"code":"MN-006","name":"크라게뢰의 겨울","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,500,320,380]},{"code":"MN-007","name":"양배추밭","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,570,320,240]},{"code":"MN-008","name":"흐비트스텐의 풍경","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[709,480,281,420]},{"code":"MN-009","name":"운하 옆 나무들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,489,320,402]},{"code":"MN-010","name":"정원의 두 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,490,320,400]},{"code":"MN-011","name":"라파예트 거리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,947,320,406]},{"code":"MN-012","name":"달빛 속의 자화상","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[383,940,254,420]},{"code":"MN-013","name":"프리드리히 니체","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,949,320,402]},{"code":"MN-014","name":"눈 속의 마차와 세인트버나드","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1019,320,261]},{"code":"MN-015","name":"공원의 밀회","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,988,320,324]},{"code":"MN-016","name":"과일을 거두는 여인들","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[30,1400,280,420]},{"code":"MN-017","name":"물가에 기댄 여인의 머리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1422,320,375]},{"code":"MN-018","name":"맞부딪힌 두 머리 (입맞춤)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1488,320,244]},{"code":"MN-019","name":"다리 위의 소녀들 (1918)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1418,320,384]},{"code":"MN-020","name":"무제 4 (모자를 쓴 인물)","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1390,1400,280,420]}]},{"key":"mondrian","ko":"피트 몬드리안","group":"classic","subgroup":"모던·추상 클래식","eyebrow":"PAN24 ART PRINT · PIET MONDRIAN","works":[{"code":"MDR-001","name":"빨강·노랑·파랑의 구성","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,70,320,320]},{"code":"MDR-002","name":"파랑·빨강·노랑·검정의 구성","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,92,320,275]},{"code":"MDR-003","name":"격자 구성 1","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[718,20,264,420]},{"code":"MDR-004","name":"브로드웨이 부기우기","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,69,320,321]},{"code":"MDR-005","name":"빨강과 흰색의 구성 (Nom 1)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,70,320,320]},{"code":"MDR-006","name":"구성 1번 — 그레이·레드","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,525,320,330]},{"code":"MDR-007","name":"파랑과 빨강의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,491,320,397]},{"code":"MDR-008","name":"구성 (노랑 띠와 원색 포인트)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,530,320,320]},{"code":"MDR-009","name":"타블로 2번 · 구성 7번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,546,320,287]},{"code":"MDR-010","name":"구성 (컬러 모자이크)","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1400,480,260,420]},{"code":"MDR-011","name":"흰색·빨강·노랑의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,944,320,411]},{"code":"MDR-012","name":"회색 선이 있는 밝은 색의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,989,320,321]},{"code":"MDR-013","name":"뉴욕 시티 I","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,990,320,320]},{"code":"MDR-014","name":"빨강·노랑·파랑·검정의 구성 (세로)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1040,940,300,420]},{"code":"MDR-015","name":"빨강·파랑·노랑의 구성 (대형 레드)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,990,320,320]},{"code":"MDR-016","name":"빨강·노랑·파랑·검정의 구성 (가로)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1503,320,213]},{"code":"MDR-017","name":"파랑·빨강·노랑의 구성 (화이트 필드)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1482,320,256]},{"code":"MDR-018","name":"구성 8번","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[724,1400,252,420]},{"code":"MDR-019","name":"붉은 글라디올러스","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1052,1400,276,420]},{"code":"MDR-020","name":"사과나무 (점묘 버전)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1489,320,242]}]}];

  function apply(api) {
    if (!api || !Array.isArray(api.cats) || !api.clean || typeof api.renderNav !== 'function' || typeof api.renderCollection !== 'function') return false;
    var cats = api.cats;
    for (var q = 0; q < cats.length; q++) { if (cats[q] && cats[q].key === 'cezanne') return true; }
    /* 1) clean 스프라이트 등록 — file 에 절대 URL 을 넣으면 p24CdnUrl_() 가 그대로 사용(ASSET_MAP 미등록 파일은 ASSET+file) */
    for (var i = 0; i < NEW_CATS.length; i++) {
      var c = NEW_CATS[i];
      api.clean[c.key] = { file: SPRITES[c.key], w: 1700, h: 1840 };
    }
    /* 2) CATS 에 추가 — 기존 classic 그룹(명화·클래식)의 끝(보티첼리 뒤)에 넣어 사이드바·알약·시트 순서를 그룹 안에 유지 */
    var at = 0;
    for (var j = 0; j < cats.length; j++) { if (cats[j] && cats[j].group === 'classic') at = j + 1; }
    var args = [at, 0].concat(NEW_CATS);
    Array.prototype.splice.apply(cats, args);

    var total = 0;
    for (var k = 0; k < cats.length; k++) total += (cats[k].works ? cats[k].works.length : 0);

    /* 3) 정적 표기 갱신 (22개→25개 · 440점→500점) */
    var totals = document.querySelectorAll('.colsel.colsel--total');
    for (var a = 0; a < totals.length; a++) {
      totals[a].innerHTML = '컬렉션 ' + cats.length + '개 · <b>총 ' + total + '점</b>';
    }
    var metas = document.querySelectorAll('.p24g-sheet__meta');
    for (var b = 0; b < metas.length; b++) metas[b].textContent = cats.length + '개 · 총 ' + total + '점';
    var guides = document.querySelectorAll('.p24g-mobbar__guide');
    for (var d = 0; d < guides.length; d++) guides[d].textContent = '컬렉션 ' + cats.length + '개 · 옆으로 밀어 더 보기 →';
    var allbtns = document.querySelectorAll('.p24g-allbtn');
    for (var e = 0; e < allbtns.length; e++) allbtns[e].setAttribute('aria-label', '명화 컬렉션 ' + cats.length + '개 한눈에 보기');

    /* 4) 숨김 #col-select optgroup 도 CATS 와 동기화 */
    var sel = document.getElementById('col-select');
    if (sel) {
      while (sel.firstChild) sel.removeChild(sel.firstChild);
      var groups = [{ key: 'classic', label: '명화·클래식' }, { key: 'modern', label: '모던·공간·라이프' }];
      for (var g = 0; g < groups.length; g++) {
        var list = cats.filter(function (x) { return x.group === groups[g].key; });
        if (!list.length) continue;
        var og = document.createElement('optgroup');
        og.label = groups[g].label + ' (' + list.length + ')';
        for (var n = 0; n < list.length; n++) {
          var op = document.createElement('option');
          op.value = list[n].key;
          op.textContent = list[n].ko + ' (' + list[n].works.length + ')';
          og.appendChild(op);
        }
        sel.appendChild(og);
      }
      try { sel.value = (api.state && api.state.category) || 'vangogh'; } catch (e2) {}
    }
    /* 5) 내비게이션(사이드바·알약·바텀시트) + 현재 컬렉션 화면 다시 그리기 */
    api.renderNav();
    api.renderCollection(false);
    try { if (typeof api.syncNav === 'function') api.syncNav(false); } catch (e3) {}
    return true;
  }

  /* 갤러리 스니펫은 body 인라인 스크립트에서 init() 뒤 window.__pan24 = {...} 를 대입한다.
     먼저 실행됐다면 대입 시점에 setter 로 가로채고, 늦게 실행됐다면 폴링으로 잡는다. */
  function hook() {
    if (window.__pan24) { try { apply(window.__pan24); } catch (e) { logErr(e); } return; }
    var real;
    try {
      Object.defineProperty(window, '__pan24', {
        configurable: true,
        enumerable: true,
        get: function () { return real; },
        set: function (v) { real = v; try { apply(v); } catch (e) { logErr(e); } }
      });
    } catch (e4) {}
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (window.__pan24) { clearInterval(timer); try { apply(window.__pan24); } catch (e) { logErr(e); } }
      else if (tries > 600) clearInterval(timer);
    }, 20);
    window.addEventListener('load', function () { if (window.__pan24) { try { apply(window.__pan24); } catch (e) { logErr(e); } } });
  }
  function logErr(e) { try { console.error('[pan24-artprint-500]', e); } catch (_) {} }
  hook();
})();
