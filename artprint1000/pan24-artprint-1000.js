/* PAN24 /85 아트프린트 1,000점 확장 패치 (2027-01-02 · 640점 + 신규 18종 360점 = 1,000점 · 50개 컬렉션 · 3그룹)
   · 2027-01-02 15:0x: 기존 640점 패치(artprint640/pan24-artprint-640.js)를 이어받아
     - 신규 18종(2차 5종 + 3차 7종 + 4차 6종 = 360점) 추가 → 총 50개 컬렉션 · 1,000점
     - 기존 낮은 권장 사이즈 상향: 와이드·업스케일 특수 작품을 뺀 일반 작품 전부 '권장 최대 A0 (84×118.9cm)'
       (640 패치 10종 + 라이브 440점 인라인 22종 중 낮게 잡혀 있던 작품 — 대표님 "권장사이즈는 업스케일링했을때의 사이즈이니 너무 보수적으로 작게 잡지마라")
     - 640 패치의 UI 다듬기 3종 그대로 유지: PC(≥1024px) 사이드바 세로 행간 축소(행 28px·글씨 14px) ·
       '해상도 주의' 배지 숨김('주문제작' 배지 유지) · 하단 주황 #size-warn 숨김(왼쪽 '권장 최대 …' 표기는 유지)
   · origin: https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/pan24-artprint-1000.js
   · /85 페이지의 인라인 갤러리 스니펫(440점 · v19.10)이 실행될 때 window.__pan24 를 가로채
     CATS · CLEAN 에 컬렉션 28개(640 패치 10종 + 신규 18종, 각 20점)를 등록하고
     컬렉션을 3그룹(명화·클래식 16 / 풍경·공간 5 / 모던·트렌디 29)으로 재배열한 뒤
     사이드바·알약·바텀시트·컬렉션 화면·그룹 표기를 다시 그린다.
   · 2027-01-02e: 작품 넘겨보기(1번 풀세트) 추가 — 주문서·라이트박스 좌우 화살표 · 순서 카운터(1 / 20) ·
     같은 컬렉션 20점 썸네일(PC 5열 그리드 · 모바일 1줄 가로 스크롤) · PC 키보드 ←/→ · 모바일 좌우 스와이프.
     옵션(state) 유지 · history.pushState 없이 replaceState 로 현재 스냅샷 work 만 갱신.
   · 기존 가격·주문 로직·CSS·HTML 은 건드리지 않는다(추가만). 같은 스크립트가 두 번 실행돼도 1회만 적용. */
(function () {
  'use strict';
  if (window.__PAN24_ARTPRINT_1000__) return;
  window.__PAN24_ARTPRINT_1000__ = true;
  try {
    var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (path !== '/85') return;
  } catch (e) { return; }

  /* 스프라이트(1700×1840 · 5열×4줄 · 셀 320×420 · 배경 #F3F0E9)
     · artprint1000/ — 이번 신규 18종(2차 5 + 3차 7 + 4차 6) · 이 커밋 SHA 고정
     · artprint640/  — 640점 때 올린 7장(호쿠사이·지중해·보트·시골·내추럴·보헤미안·오언존스) · 1b5d14b 고정 재사용(무변경)
     · artprint500/  — 500점 때 올린 3장(세잔·뭉크·몬드리안) · 9fd11d9 고정 재사용(무변경) */
  var SPRITE_BASE_1000 = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/';
  var SPRITE_BASE_640 = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/';
  var SPRITE_BASE_500 = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/';
  var SPRITES = {
    "cezanne": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_cezanne.jpg",
    "munch": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_munch.jpg",
    "mondrian": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_mondrian.jpg",
    "hokusai": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_hokusai.jpg",
    "rembrandt": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_rembrandt.jpg",
    "degas": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_degas.jpg",
    "klee": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_klee.jpg",
    "hilma": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_hilma.jpg",
    "rousseau": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_rousseau.jpg",
    "marc": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_marc.jpg",
    "mediterranean": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_mediterranean.jpg",
    "boats": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_boats.jpg",
    "countryside": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_countryside.jpg",
    "nature": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_nature.jpg",
    "korea": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_korea.jpg",
    "bohemian": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_bohemian.jpg",
    "owenjones": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_owenjones.jpg",
    "cafe": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_cafe.jpg",
    "pets": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_pets.jpg",
    "arch": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_arch.jpg",
    "minimal": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_minimal.jpg",
    "contemporary": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_contemporary.jpg",
    "aura": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_aura.jpg",
    "coquette": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_coquette.jpg",
    "collage": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_collage.jpg",
    "illustration": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_illustration.jpg",
    "animals": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_animals.jpg",
    "kids": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1e5a2f34045ad28d8fe2ba2ed0c940caa1b149d6/artprint1000/clean_kids.jpg"
};

  /* 2층 그룹(그룹 > 컬렉션) — 배열 순서 = CATS 순서 = 화면 그룹 순서. 라벨은 여기서만 바꾸면 된다. */
  var GROUPS = [
    { key: 'classic',   label: '명화·클래식' },
    { key: 'landscape', label: '풍경·공간' },
    { key: 'modern',    label: '모던·트렌디' }
  ];
  var GROUP_LABEL = { classic: '명화·클래식', landscape: '풍경·공간', modern: '모던·트렌디' };
  /* 인라인 갤러리 스니펫의 groupLabel(g) 은 classic 외 모든 그룹에 '모던·공간·라이프'를 돌려준다.
     (내부 함수라 덮어쓸 수 없어) 렌더 직후 사이드바·바텀시트·경로·히어로 문구의 그 라벨만 3그룹 라벨로 고친다. */
  var OLD_LABELS = ['모던·공간·라이프'];

  /* 추가할 컬렉션 28개 (각 20점) — 기존 스키마 그대로: key·ko·group·subgroup·eyebrow·works[{code,name,max,sizeKeys,wide,rect}]
     640 패치 10종(권장 최대 A0 상향 반영) + 신규 18종. 순서: classic 10 → landscape 5 → modern 13. */
  var NEW_CATS = [{"key":"cezanne","ko":"폴 세잔","group":"classic","subgroup":"인상주의·색채","eyebrow":"PAN24 ART PRINT · PAUL CEZANNE","works":[{"code":"CEZ-001","name":"사과가 있는 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,101,320,257]},{"code":"CEZ-002","name":"몽생빅투아르 (가르단 부근)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,113,320,233]},{"code":"CEZ-003","name":"마르세유만 (레스타크에서)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,113,320,233]},{"code":"CEZ-004","name":"밀짚모자를 쓴 자화상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,36,320,387]},{"code":"CEZ-005","name":"벨뷔의 비둘기 집","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,124,320,211]},{"code":"CEZ-006","name":"몽생빅투아르","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,561,320,258]},{"code":"CEZ-007","name":"체리와 복숭아가 있는 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,559,320,262]},{"code":"CEZ-008","name":"사과와 배가 있는 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,569,320,242]},{"code":"CEZ-009","name":"포플러","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,563,320,254]},{"code":"CEZ-010","name":"굽은 길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,491,320,398]},{"code":"CEZ-011","name":"탁자에 기댄 젊은 이탈리아 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,948,320,403]},{"code":"CEZ-012","name":"페퍼민트 병","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1021,320,257]},{"code":"CEZ-013","name":"가르단","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,950,320,400]},{"code":"CEZ-014","name":"강가의 시골집","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,950,320,399]},{"code":"CEZ-015","name":"엑상프로방스 근처의 버려진 집","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1024,320,251]},{"code":"CEZ-016","name":"마른강 둑","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1483,320,253]},{"code":"CEZ-017","name":"몽제룰의 굽은 길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1409,320,401]},{"code":"CEZ-018","name":"바위산의 숲길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1478,320,264]},{"code":"CEZ-019","name":"할리퀸","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1055,1400,270,420]},{"code":"CEZ-020","name":"제라늄","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1427,320,366]}]},{"key":"munch","ko":"에드바르 뭉크","group":"classic","subgroup":"황금·표현주의","eyebrow":"PAN24 ART PRINT · EDVARD MUNCH","works":[{"code":"MN-001","name":"절규","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"MN-002","name":"다리 위의 소녀들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,55,320,350]},{"code":"MN-003","name":"파도","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,40,320,380]},{"code":"MN-004","name":"해변의 젊은 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,20,320,419]},{"code":"MN-005","name":"베이어란의 꽃밭","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1392,20,276,420]},{"code":"MN-006","name":"크라게뢰의 겨울","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,500,320,380]},{"code":"MN-007","name":"양배추밭","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,570,320,240]},{"code":"MN-008","name":"흐비트스텐의 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[709,480,281,420]},{"code":"MN-009","name":"운하 옆 나무들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,489,320,402]},{"code":"MN-010","name":"정원의 두 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,490,320,400]},{"code":"MN-011","name":"라파예트 거리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,947,320,406]},{"code":"MN-012","name":"달빛 속의 자화상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[383,940,254,420]},{"code":"MN-013","name":"프리드리히 니체","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,949,320,402]},{"code":"MN-014","name":"눈 속의 마차와 세인트버나드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1019,320,261]},{"code":"MN-015","name":"공원의 밀회","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,988,320,324]},{"code":"MN-016","name":"과일을 거두는 여인들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,1400,280,420]},{"code":"MN-017","name":"물가에 기댄 여인의 머리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1422,320,375]},{"code":"MN-018","name":"맞부딪힌 두 머리 (입맞춤)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1488,320,244]},{"code":"MN-019","name":"다리 위의 소녀들 (1918)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1418,320,384]},{"code":"MN-020","name":"무제 4 (모자를 쓴 인물)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1390,1400,280,420]}]},{"key":"mondrian","ko":"피트 몬드리안","group":"classic","subgroup":"모던·추상 클래식","eyebrow":"PAN24 ART PRINT · PIET MONDRIAN","works":[{"code":"MDR-001","name":"빨강·노랑·파랑의 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,70,320,320]},{"code":"MDR-002","name":"파랑·빨강·노랑·검정의 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,92,320,275]},{"code":"MDR-003","name":"격자 구성 1","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[718,20,264,420]},{"code":"MDR-004","name":"브로드웨이 부기우기","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,69,320,321]},{"code":"MDR-005","name":"빨강과 흰색의 구성 (Nom 1)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,70,320,320]},{"code":"MDR-006","name":"구성 1번 — 그레이·레드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,525,320,330]},{"code":"MDR-007","name":"파랑과 빨강의 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,491,320,397]},{"code":"MDR-008","name":"구성 (노랑 띠와 원색 포인트)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,530,320,320]},{"code":"MDR-009","name":"타블로 2번 · 구성 7번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,546,320,287]},{"code":"MDR-010","name":"구성 (컬러 모자이크)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1400,480,260,420]},{"code":"MDR-011","name":"흰색·빨강·노랑의 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,944,320,411]},{"code":"MDR-012","name":"회색 선이 있는 밝은 색의 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,989,320,321]},{"code":"MDR-013","name":"뉴욕 시티 I","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,990,320,320]},{"code":"MDR-014","name":"빨강·노랑·파랑·검정의 구성 (세로)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,940,300,420]},{"code":"MDR-015","name":"빨강·파랑·노랑의 구성 (대형 레드)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,990,320,320]},{"code":"MDR-016","name":"빨강·노랑·파랑·검정의 구성 (가로)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1503,320,213]},{"code":"MDR-017","name":"파랑·빨강·노랑의 구성 (화이트 필드)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1482,320,256]},{"code":"MDR-018","name":"구성 8번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[724,1400,252,420]},{"code":"MDR-019","name":"붉은 글라디올러스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1052,1400,276,420]},{"code":"MDR-020","name":"사과나무 (점묘 버전)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1489,320,242]}]},{"key":"hokusai","ko":"호쿠사이 우키요에","group":"classic","subgroup":"우키요에·동양 고전","eyebrow":"PAN24 ART PRINT · HOKUSAI","works":[{"code":"HOK-001","name":"매화 가지와 참새","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,115,320,229]},{"code":"HOK-002","name":"벚꽃 핑크 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,123,320,213]},{"code":"HOK-003","name":"검은 구름과 후지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,75,320,310]},{"code":"HOK-004","name":"푸른 후지 문양","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,123,320,213]},{"code":"HOK-005","name":"노란 조롱박","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,116,320,228]},{"code":"HOK-006","name":"가나가와 해변의 큰 파도","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,581,320,218]},{"code":"HOK-007","name":"폭포와 여행자들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,582,320,215]},{"code":"HOK-008","name":"큰 나무 아래 후지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,582,320,216]},{"code":"HOK-009","name":"범선과 후지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,581,320,218]},{"code":"HOK-010","name":"흰 매화","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,581,320,218]},{"code":"HOK-011","name":"푸른 꽃 넝쿨","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,940,280,420]},{"code":"HOK-012","name":"주황 난초","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1039,320,222]},{"code":"HOK-013","name":"나팔꽃","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1040,320,219]},{"code":"HOK-014","name":"잉어 두 마리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1015,320,270]},{"code":"HOK-015","name":"수탉과 꽃","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1043,320,213]},{"code":"HOK-016","name":"분홍 꽃 가지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1410,320,400]},{"code":"HOK-017","name":"매화와 참새들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,316,420]},{"code":"HOK-018","name":"폭포와 붉은 다리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[709,1400,282,420]},{"code":"HOK-019","name":"물떼새와 파도 문양","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1501,320,218]},{"code":"HOK-020","name":"푸른 후지와 학","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1503,320,214]}]},{"key":"rembrandt","ko":"렘브란트","group":"classic","subgroup":"고전·르네상스·바로크","eyebrow":"PAN24 ART PRINT · REMBRANDT","works":[{"code":"RMB-001","name":"유대인 신부","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,113,320,233]},{"code":"RMB-002","name":"에우로파의 납치","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,106,320,248]},{"code":"RMB-003","name":"화실의 화가","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,104,320,251]},{"code":"RMB-004","name":"돌다리와 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,117,320,225]},{"code":"RMB-005","name":"화가의 아들 티투스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,34,320,391]},{"code":"RMB-006","name":"기도하는 노파","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,485,320,409]},{"code":"RMB-007","name":"성가족","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[371,480,278,420]},{"code":"RMB-008","name":"토빗과 안나, 그리고 새끼 염소","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[691,480,317,420]},{"code":"RMB-009","name":"공작새가 있는 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,522,320,335]},{"code":"RMB-010","name":"예언자 발람의 당나귀","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1378,480,304,420]},{"code":"RMB-011","name":"무덤 앞의 그리스도와 막달라 마리아","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,957,320,386]},{"code":"RMB-012","name":"감옥의 성 베드로","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,953,320,393]},{"code":"RMB-013","name":"시므온의 찬가","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,946,320,407]},{"code":"RMB-014","name":"풍차","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1016,320,267]},{"code":"RMB-015","name":"성 마태오의 머리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,943,320,414]},{"code":"RMB-016","name":"선한 사마리아인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1408,320,404]},{"code":"RMB-017","name":"악보를 든 남자","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[359,1400,301,420]},{"code":"RMB-018","name":"나무 의족을 한 거지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[730,1400,239,420]},{"code":"RMB-019","name":"관악기를 부는 네 명의 악사","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1034,1400,311,420]},{"code":"RMB-020","name":"나사로의 부활","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1383,1400,293,420]}]},{"key":"degas","ko":"에드가 드가","group":"classic","subgroup":"인상주의·색채","eyebrow":"PAN24 ART PRINT · DEGAS","works":[{"code":"DEG-001","name":"무용 교실","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,57,320,346]},{"code":"DEG-002","name":"무대 위 발레 리허설","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,102,320,255]},{"code":"DEG-003","name":"연습실의 세 무용수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,32,320,395]},{"code":"DEG-004","name":"앉아 있는 무용수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,25,320,410]},{"code":"DEG-005","name":"따오기를 든 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,20,320,420]},{"code":"DEG-006","name":"발레 수업","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,506,320,367]},{"code":"DEG-007","name":"두 무용수 습작","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[376,480,267,420]},{"code":"DEG-008","name":"두 무용수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[695,480,310,420]},{"code":"DEG-009","name":"파리 오페라 발레 연습실","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,570,320,239]},{"code":"DEG-010","name":"발레 무대","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,483,320,413]},{"code":"DEG-011","name":"무대 위에서","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[24,940,292,420]},{"code":"DEG-012","name":"할리퀸과 콜롬비나","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,992,320,316]},{"code":"DEG-013","name":"할리퀸","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,970,320,360]},{"code":"DEG-014","name":"장애물 경마 — 넘어진 기수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,958,320,383]},{"code":"DEG-015","name":"낙마한 기수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,959,320,382]},{"code":"DEG-016","name":"다리미질하는 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1412,320,396]},{"code":"DEG-017","name":"썰물의 해변","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1489,320,242]},{"code":"DEG-018","name":"들길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1488,320,243]},{"code":"DEG-019","name":"커튼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1467,320,285]},{"code":"DEG-020","name":"카페의 가수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1400,320,420]}]},{"key":"klee","ko":"파울 클레","group":"classic","subgroup":"모던·추상 클래식","eyebrow":"PAN24 ART PRINT · KLEE","works":[{"code":"KLE-001","name":"함마메트의 모티프","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,20,320,419]},{"code":"KLE-002","name":"화려한 건축","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,25,320,409]},{"code":"KLE-003","name":"남쪽의 정원","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,29,320,402]},{"code":"KLE-004","name":"독이 있는 열매","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,115,320,229]},{"code":"KLE-005","name":"아담과 어린 이브","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1379,20,302,420]},{"code":"KLE-006","name":"수정의 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,566,320,247]},{"code":"KLE-007","name":"정적·동적 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[365,480,289,420]},{"code":"KLE-008","name":"물고기의 마술","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,570,320,240]},{"code":"KLE-009","name":"오월의 그림","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,556,320,267]},{"code":"KLE-010","name":"구시가지 (전경)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,483,320,414]},{"code":"KLE-011","name":"작은 정원 유령","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[34,940,272,420]},{"code":"KLE-012","name":"포플러가 있는 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,948,320,404]},{"code":"KLE-013","name":"즐거운 산악 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1038,320,224]},{"code":"KLE-014","name":"색채 도표 Qu 1","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1020,320,259]},{"code":"KLE-015","name":"붉은 바탕의 과일","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1371,940,318,420]},{"code":"KLE-016","name":"개화","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[24,1400,291,420]},{"code":"KLE-017","name":"병든 도시","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"KLE-018","name":"푸른 밤","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1505,320,209]},{"code":"KLE-019","name":"숲 밖을 바라보는 늦은 저녁","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1410,320,399]},{"code":"KLE-020","name":"모스크가 있는 함마메트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1440,320,339]}]},{"key":"hilma","ko":"힐마 아프 클린트","group":"classic","subgroup":"모던·추상 클래식","eyebrow":"PAN24 ART PRINT · HILMA AF KLINT","works":[{"code":"HAK-001","name":"열 점의 대작 No.3 — 청년","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[14,20,312,420]},{"code":"HAK-002","name":"열 점의 대작 No.4 — 청년","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[356,20,308,420]},{"code":"HAK-003","name":"큰 인물화 No.5","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,29,320,401]},{"code":"HAK-004","name":"열 점의 대작 No.10 — 노년","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1034,20,311,420]},{"code":"HAK-005","name":"열 점의 대작 No.9 — 노년","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1374,20,311,420]},{"code":"HAK-006","name":"칠각성 No.1","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,552,320,275]},{"code":"HAK-007","name":"진화 No.13","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,567,320,246]},{"code":"HAK-008","name":"백조 No.12","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,557,320,265]},{"code":"HAK-009","name":"비둘기 No.2","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1031,480,318,420]},{"code":"HAK-010","name":"제단화 No.1 — 무지개 피라미드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,486,320,407]},{"code":"HAK-011","name":"백조 No.1","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,989,320,321]},{"code":"HAK-012","name":"백조 No.9","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,993,320,314]},{"code":"HAK-013","name":"제단화 No.2","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,316,420]},{"code":"HAK-014","name":"백조 No.10","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,989,320,321]},{"code":"HAK-015","name":"백조 No.7","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,989,320,322]},{"code":"HAK-016","name":"원초의 혼돈 No.7","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[17,1400,305,420]},{"code":"HAK-017","name":"원초의 혼돈 No.16 — WU-ROSEN","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[359,1400,302,420]},{"code":"HAK-018","name":"백조 No.17","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1451,320,318]},{"code":"HAK-019","name":"백조 No.18","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1448,320,323]},{"code":"HAK-020","name":"백조 No.14","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1449,320,322]}]},{"key":"rousseau","ko":"앙리 루소","group":"classic","subgroup":"나이브·환상","eyebrow":"PAN24 ART PRINT · ROUSSEAU","works":[{"code":"ROU-001","name":"잠자는 집시","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,126,320,208]},{"code":"ROU-002","name":"뱀 조련사","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,88,320,283]},{"code":"ROU-003","name":"호랑이와 물소의 싸움","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,86,320,287]},{"code":"ROU-004","name":"적도의 정글","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,50,320,360]},{"code":"ROU-005","name":"석양이 지는 정글","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,118,320,224]},{"code":"ROU-006","name":"원숭이가 있는 열대 숲","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,563,320,254]},{"code":"ROU-007","name":"바나나 수확","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,558,320,263]},{"code":"ROU-008","name":"목초지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,557,320,265]},{"code":"ROU-009","name":"바위 위의 소년","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,495,320,390]},{"code":"ROU-010","name":"결혼식 가족 초상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1383,480,293,420]},{"code":"ROU-011","name":"자화상 — 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,944,320,412]},{"code":"ROU-012","name":"독립 백주년 축제","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1037,320,225]},{"code":"ROU-013","name":"아버지 쥐니에의 마차","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1031,320,237]},{"code":"ROU-014","name":"꽃병","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,940,300,420]},{"code":"ROU-015","name":"물레방아가 있는 풍경","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1054,320,192]},{"code":"ROU-016","name":"파리 근교","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1478,320,263]},{"code":"ROU-017","name":"이브리 부두","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1477,320,266]},{"code":"ROU-018","name":"생클루 공원의 가로수길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1416,320,388]},{"code":"ROU-019","name":"쉬렌의 센강","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1476,320,267]},{"code":"ROU-020","name":"사육제의 저녁","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1400,319,420]}]},{"key":"marc","ko":"프란츠 마르크","group":"classic","subgroup":"황금·표현주의","eyebrow":"PAN24 ART PRINT · FRANZ MARC","works":[{"code":"MRC-001","name":"푸른 말 I","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[13,20,314,420]},{"code":"MRC-002","name":"겨울의 들소 (붉은 들소)","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,80,320,299]},{"code":"MRC-003","name":"마법에 걸린 방앗간","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[705,20,290,420]},{"code":"MRC-004","name":"눈 위에 누운 개","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,135,320,190]},{"code":"MRC-005","name":"쉬고 있는 말","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,112,320,236]},{"code":"MRC-006","name":"호랑이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,556,320,267]},{"code":"MRC-007","name":"네 마리 여우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[369,480,281,420]},{"code":"MRC-008","name":"붉은 사슴","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,499,320,381]},{"code":"MRC-009","name":"여우들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1033,480,313,420]},{"code":"MRC-010","name":"창세기 II","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,496,320,388]},{"code":"MRC-011","name":"동물 전설","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1024,320,251]},{"code":"MRC-012","name":"창세기 I","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,958,320,384]},{"code":"MRC-013","name":"두 마리 신화 동물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1016,320,267]},{"code":"MRC-014","name":"들라크루아를 위한 사자 사냥","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1018,320,263]},{"code":"MRC-015","name":"말의 탄생","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1387,940,285,420]},{"code":"MRC-016","name":"붉은 말과 노란 소들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[37,1400,266,420]},{"code":"MRC-017","name":"붉은 바위 앞의 두 푸른 말","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[374,1400,271,420]},{"code":"MRC-018","name":"두 마리 노란 동물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[726,1400,247,420]},{"code":"MRC-019","name":"칼리반","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1424,320,372]},{"code":"MRC-020","name":"이른 봄의 참나무 줄기","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1373,1400,314,420]}]},{"key":"mediterranean","ko":"지중해 풍경","group":"landscape","subgroup":"지중해·휴양","eyebrow":"PAN24 ART PRINT · MEDITERRANEAN","works":[{"code":"MED-001","name":"덩굴 덮인 초록 대문","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,20,300,420]},{"code":"MED-002","name":"흰 꽃과 배 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,115,320,229]},{"code":"MED-003","name":"언덕 마을 파노라마","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,115,320,229]},{"code":"MED-004","name":"계단 위 오커 탑","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,20,300,420]},{"code":"MED-005","name":"붉은 담장 골목길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,115,320,229]},{"code":"MED-006","name":"테라코타 저택 정원","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,575,320,229]},{"code":"MED-007","name":"꽃 정원 테라스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,575,320,229]},{"code":"MED-008","name":"발코니에서 본 지중해","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,480,300,420]},{"code":"MED-009","name":"그늘진 안뜰","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,575,320,229]},{"code":"MED-010","name":"레몬 화분과 바다","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,480,300,420]},{"code":"MED-011","name":"야자수 테라스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1035,320,229]},{"code":"MED-012","name":"둥근 탑 골목","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,940,300,420]},{"code":"MED-013","name":"흰 집 아치 문","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1035,320,229]},{"code":"MED-014","name":"해안 마을과 야자수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1035,320,229]},{"code":"MED-015","name":"레몬 나무와 해안 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1035,320,229]},{"code":"MED-016","name":"꽃 피운 발코니","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1495,320,229]},{"code":"MED-017","name":"계단 정원의 항구 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,1400,300,420]},{"code":"MED-018","name":"오후의 작은 항구","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1495,320,229]},{"code":"MED-019","name":"돛단배 부두","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1495,320,229]},{"code":"MED-020","name":"창가의 레몬 바구니","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1495,320,229]}]},{"key":"boats","ko":"보트·하버","group":"landscape","subgroup":"보트·하버","eyebrow":"PAN24 ART PRINT · BOATS","works":[{"code":"BOT-001","name":"안개 일출의 돛단배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,120,320,219]},{"code":"BOT-002","name":"노을 속 붉은 돛단배들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,121,320,217]},{"code":"BOT-003","name":"분홍 수평선의 돛단배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,118,320,224]},{"code":"BOT-004","name":"안개 낀 회색 바다의 돛단배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,139,320,182]},{"code":"BOT-005","name":"청록 바다 위 삼색 돛단배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,126,320,208]},{"code":"BOT-006","name":"노을 지는 하늘 아래 붉은 보트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,586,320,208]},{"code":"BOT-007","name":"핑크 하늘의 돛단배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,586,320,208]},{"code":"BOT-008","name":"고요한 물가의 목조 보트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[710,480,280,420]},{"code":"BOT-009","name":"에메랄드 만의 보트와 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1042,480,296,420]},{"code":"BOT-010","name":"유럽 항구의 정박 보트들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1390,480,280,420]},{"code":"BOT-011","name":"글로스터 앞바다의 범선","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1037,320,226]},{"code":"BOT-012","name":"황금 항구의 붉은 보트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1017,320,265]},{"code":"BOT-013","name":"형형색색 정박 보트들의 반영","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1013,320,273]},{"code":"BOT-014","name":"노을 항구의 어선 실루엣","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1027,320,246]},{"code":"BOT-015","name":"붉은 노을 물결 위 푸른 보트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1027,320,246]},{"code":"BOT-016","name":"노을 바다의 작은 보트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[13,1400,313,420]},{"code":"BOT-017","name":"잔잔한 만의 돛단배들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1494,320,232]},{"code":"BOT-018","name":"푸른 파도를 가르는 범선","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[694,1400,312,420]},{"code":"BOT-019","name":"형형색색 요트와 반영","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1496,320,227]},{"code":"BOT-020","name":"노을 아래 돛단배 두 척","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1477,320,265]}]},{"key":"countryside","ko":"시골·유럽 풍경","group":"landscape","subgroup":"시골·유럽 풍경","eyebrow":"PAN24 ART PRINT · COUNTRYSIDE","works":[{"code":"CTY-001","name":"풍차와 오솔길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,20,300,420]},{"code":"CTY-002","name":"황금 들판과 오두막 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,115,320,229]},{"code":"CTY-003","name":"강가 오두막과 가을 나무","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,115,320,229]},{"code":"CTY-004","name":"강둑 오솔길의 저녁","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,115,320,229]},{"code":"CTY-005","name":"흰 집들과 돌다리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,115,320,229]},{"code":"CTY-006","name":"안개 낀 고성과 호수","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,575,320,229]},{"code":"CTY-007","name":"안개 목초지의 양 떼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,575,320,229]},{"code":"CTY-008","name":"흰 장미 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,575,320,229]},{"code":"CTY-009","name":"숲속 물레방아","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,575,320,229]},{"code":"CTY-010","name":"비 온 뒤 돌다리 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,575,320,229]},{"code":"CTY-011","name":"흰 작약 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,940,300,420]},{"code":"CTY-012","name":"자작나무 길과 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,940,300,420]},{"code":"CTY-013","name":"초원의 검은 말","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1035,320,229]},{"code":"CTY-014","name":"골든 리트리버 초상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,940,300,420]},{"code":"CTY-015","name":"달리는 흰 말","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1035,320,229]},{"code":"CTY-016","name":"숲속의 고딕 성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1495,320,229]},{"code":"CTY-017","name":"초원과 호수, 저녁 노을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1495,320,229]},{"code":"CTY-018","name":"장미를 맡는 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,1400,300,420]},{"code":"CTY-019","name":"호수 건너편 마을과 배","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1495,320,229]},{"code":"CTY-020","name":"들꽃 초원","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1495,320,229]}]},{"key":"nature","ko":"내추럴·숲","group":"landscape","subgroup":"내추럴·숲","eyebrow":"PAN24 ART PRINT · NATURE","works":[{"code":"NAT-001","name":"블루 자작나무 숲","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,20,280,420]},{"code":"NAT-002","name":"황금 나무와 해","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[392,20,235,420]},{"code":"NAT-003","name":"컬러풀 자작나무 숲","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[706,20,288,420]},{"code":"NAT-004","name":"황금 밀밭과 파스텔 하늘","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1050,20,280,420]},{"code":"NAT-005","name":"무지개빛 나무","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,22,320,416]},{"code":"NAT-006","name":"안개 낀 침엽수 숲","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,583,320,213]},{"code":"NAT-007","name":"보랏빛 노을 산맥","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,562,320,255]},{"code":"NAT-008","name":"가을 숲과 낙엽 카펫","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,584,320,212]},{"code":"NAT-009","name":"곰 클로즈업 초상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,583,320,213]},{"code":"NAT-010","name":"사하라 황금 모래언덕","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,583,320,213]},{"code":"NAT-011","name":"안개 숲의 늑대","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1045,320,209]},{"code":"NAT-012","name":"연못 위 아치 다리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1043,320,213]},{"code":"NAT-013","name":"노을 호수 반영","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1043,320,213]},{"code":"NAT-014","name":"햇살 드는 가을 숲길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1049,320,201]},{"code":"NAT-015","name":"붉은 단풍과 안개 아침","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1043,320,213]},{"code":"NAT-016","name":"안개 호수의 나무들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1503,320,213]},{"code":"NAT-017","name":"말굽 협곡","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1490,320,240]},{"code":"NAT-018","name":"안개 숲과 호수 반영","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1417,320,386]},{"code":"NAT-019","name":"붉은 협곡과 계곡","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1503,320,213]},{"code":"NAT-020","name":"그랜드 프리즈매틱 온천","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1503,320,213]}]},{"key":"korea","ko":"서울·한국 감성","group":"landscape","subgroup":"서울·한국 감성","eyebrow":"PAN24 ART PRINT · KOREA","works":[{"code":"KOR-001","name":"경복궁 처마와 보름달","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"KOR-002","name":"남산타워 노을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,20,315,420]},{"code":"KOR-003","name":"한옥 마당과 장독대","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,20,315,420]},{"code":"KOR-004","name":"고요한 한옥 골목","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,20,315,420]},{"code":"KOR-005","name":"소나무와 달항아리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"KOR-006","name":"백자 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"KOR-007","name":"북촌 기와 지붕","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"KOR-008","name":"홍매화","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"KOR-009","name":"여름 연꽃 연못","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"KOR-010","name":"소나무 위 학","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"KOR-011","name":"제주 돌담과 유채꽃","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,940,315,420]},{"code":"KOR-012","name":"부산 바다 윤슬","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,315,420]},{"code":"KOR-013","name":"한옥 대문","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,315,420]},{"code":"KOR-014","name":"설악산 단풍","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,940,315,420]},{"code":"KOR-015","name":"보성 녹차밭","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,315,420]},{"code":"KOR-016","name":"한옥 창호 그림자","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,1400,315,420]},{"code":"KOR-017","name":"가을 궁궐 돌담길","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"KOR-018","name":"한강 다리 노을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,315,420]},{"code":"KOR-019","name":"달항아리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"KOR-020","name":"눈 내린 한옥 지붕","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"bohemian","ko":"보헤미안·플랜트","group":"modern","subgroup":"보헤미안·플랜트","eyebrow":"PAN24 ART PRINT · BOHEMIAN","works":[{"code":"BOH-001","name":"테라코타 화병의 검은 잎","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"BOH-002","name":"블랙 선버스트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,20,300,420]},{"code":"BOH-003","name":"사막 선인장과 오렌지 해","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,20,300,420]},{"code":"BOH-004","name":"화이트 캣과 화분","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,20,297,420]},{"code":"BOH-005","name":"피치 배경 몬스테라 잎","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"BOH-006","name":"러스트 오렌지 추상 꽃","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"BOH-007","name":"파스텔 꽃다발","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"BOH-008","name":"오렌지 데이지와 그린 잎","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"BOH-009","name":"그레이 야자잎 콜라주","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"BOH-010","name":"틸·옐로 잎 콜라주","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"BOH-011","name":"그린·오렌지 야자잎","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,940,315,420]},{"code":"BOH-012","name":"몬스테라 그린·골드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,315,420]},{"code":"BOH-013","name":"골드 선버스트 아치","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,315,420]},{"code":"BOH-014","name":"핑크 산과 해","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,940,315,420]},{"code":"BOH-015","name":"블랙 잎 실루엣","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,315,420]},{"code":"BOH-016","name":"골드 튤립","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,1400,315,420]},{"code":"BOH-017","name":"아치 라인과 레인보우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"BOH-018","name":"핑크 플로럴","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,315,420]},{"code":"BOH-019","name":"틸·오렌지 몬스테라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"BOH-020","name":"핑크·그린 몬스테라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"owenjones","ko":"오언 존스 패턴","group":"modern","subgroup":"장식 패턴·오언 존스","eyebrow":"PAN24 ART PRINT · OWEN JONES","works":[{"code":"OJN-001","name":"그리스 문양 6번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[28,20,283,420]},{"code":"OJN-002","name":"자연의 잎 1번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[369,20,282,420]},{"code":"OJN-003","name":"자연의 잎 4번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[707,20,285,420]},{"code":"OJN-004","name":"자연의 잎 7번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1049,20,282,420]},{"code":"OJN-005","name":"중세 문양 5번","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1392,20,276,420]},{"code":"OJN-006","name":"들꽃 보태니컬 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[29,480,281,420]},{"code":"OJN-007","name":"레드·블루 아라베스크 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[365,480,289,420]},{"code":"OJN-008","name":"플로럴 패널 모음 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[711,480,278,420]},{"code":"OJN-009","name":"이집트 꽃 캐피털 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1052,480,275,420]},{"code":"OJN-010","name":"이집트·페르시아 장식 패널 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1392,480,275,420]},{"code":"OJN-011","name":"이집트 컬러 밴드 문양 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,946,320,408]},{"code":"OJN-012","name":"기하 타일 문양 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,945,320,410]},{"code":"OJN-013","name":"이슬람 기하 별문양 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,975,320,350]},{"code":"OJN-014","name":"타일 패턴 그리드 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1054,940,271,420]},{"code":"OJN-015","name":"블루·골드 아라베스크 타일 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1389,940,281,420]},{"code":"OJN-016","name":"르네상스 원형 모자이크 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[28,1400,284,420]},{"code":"OJN-017","name":"레드·그린 다마스크 패널 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1407,320,405]},{"code":"OJN-018","name":"장식 밴드 스트립 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1441,320,338]},{"code":"OJN-019","name":"컬러 기하 밴드 문양 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1050,1400,279,420]},{"code":"OJN-020","name":"페르시아 블루 타일 모자이크 도판","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1389,1400,282,420]}]},{"key":"cafe","ko":"커피·베이커리 카페","group":"modern","subgroup":"커피·베이커리 카페","eyebrow":"PAN24 ART PRINT · CAFE","works":[{"code":"CAF-001","name":"에스프레소 크레마","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"CAF-002","name":"라떼 아트 로제타","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,20,315,420]},{"code":"CAF-003","name":"골든 크루아상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,20,315,420]},{"code":"CAF-004","name":"스토브 모카포트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,20,315,420]},{"code":"CAF-005","name":"핸드드립 커피","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"CAF-006","name":"티타임 티포트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"CAF-007","name":"프렌치 토스트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"CAF-008","name":"창가 카페 테이블","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"CAF-009","name":"커피나무 보태니컬","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"CAF-010","name":"시나몬 롤","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"CAF-011","name":"카푸치노와 비스코티","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,940,315,420]},{"code":"CAF-012","name":"빵집 진열 선반","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,315,420]},{"code":"CAF-013","name":"아이스 라떼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,315,420]},{"code":"CAF-014","name":"빈티지 핸드밀","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,940,315,420]},{"code":"CAF-015","name":"베이글 크림치즈","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,315,420]},{"code":"CAF-016","name":"마들렌","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,1400,315,420]},{"code":"CAF-017","name":"부엌 창가 머그","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"CAF-018","name":"아침 식탁 트레이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,315,420]},{"code":"CAF-019","name":"스콘과 잼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"CAF-020","name":"에스프레소 바 코너","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"pets","ko":"반려견·반려묘","group":"modern","subgroup":"반려견·반려묘","eyebrow":"PAN24 ART PRINT · PETS","works":[{"code":"PET-001","name":"살구빛 푸들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"PET-002","name":"골든 리트리버","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,20,315,420]},{"code":"PET-003","name":"시바견","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,20,315,420]},{"code":"PET-004","name":"웰시코기","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,20,315,420]},{"code":"PET-005","name":"비숑 프리제","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"PET-006","name":"닥스훈트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"PET-007","name":"치즈 태비 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"PET-008","name":"러시안 블루","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"PET-009","name":"턱시도 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"PET-010","name":"삼색이 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"PET-011","name":"말티즈","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,940,315,420]},{"code":"PET-012","name":"프렌치 불도그","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,315,420]},{"code":"PET-013","name":"포메라니안","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,315,420]},{"code":"PET-014","name":"진도개","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,940,315,420]},{"code":"PET-015","name":"래그돌 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,315,420]},{"code":"PET-016","name":"샴 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,1400,315,420]},{"code":"PET-017","name":"브리티시 숏헤어","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"PET-018","name":"비글","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,315,420]},{"code":"PET-019","name":"회색 아기 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"PET-020","name":"창가에서 자는 아기 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"arch","ko":"건축·라인 드로잉","group":"modern","subgroup":"건축·라인 드로잉","eyebrow":"PAN24 ART PRINT · ARCH","works":[{"code":"ARC-001","name":"아치 회랑","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"ARC-002","name":"나선 계단","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,20,315,420]},{"code":"ARC-003","name":"미니멀 파빌리온","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,20,315,420]},{"code":"ARC-004","name":"햇빛과 콘크리트 벽","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,20,315,420]},{"code":"ARC-005","name":"유럽식 발코니","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"ARC-006","name":"바우하우스 계단","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"ARC-007","name":"등대","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"ARC-008","name":"아치 교량","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"ARC-009","name":"선인장과 창가 그림자","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"ARC-010","name":"박공지붕 하우스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"ARC-011","name":"아치 창과 커튼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,940,315,420]},{"code":"ARC-012","name":"플로팅 계단 인테리어","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,315,420]},{"code":"ARC-013","name":"클래식 열주랑","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,940,315,420]},{"code":"ARC-014","name":"아치 문과 올리브 나무","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,940,315,420]},{"code":"ARC-015","name":"미니멀 돔 건물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,315,420]},{"code":"ARC-016","name":"아치 끝 골목 계단","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,1400,315,420]},{"code":"ARC-017","name":"사장교 주탑","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,315,420]},{"code":"ARC-018","name":"회랑 마당의 나무","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,315,420]},{"code":"ARC-019","name":"기하 아치 구성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"ARC-020","name":"모더니즘 빌라와 수영장","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"minimal","ko":"미니멀 타이포","group":"modern","subgroup":"미니멀 타이포","eyebrow":"PAN24 ART PRINT · MINIMAL","works":[{"code":"MIN-001","name":"SLOW MORNING","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,20,297,420]},{"code":"MIN-002","name":"GOOD DAYS","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,20,297,420]},{"code":"MIN-003","name":"STAY HOME","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[701,20,297,420]},{"code":"MIN-004","name":"LESS IS MORE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,20,297,420]},{"code":"MIN-005","name":"PAUSE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1381,20,297,420]},{"code":"MIN-006","name":"BREATHE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,480,297,420]},{"code":"MIN-007","name":"SUNDAY","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,480,297,420]},{"code":"MIN-008","name":"CAFE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[701,480,297,420]},{"code":"MIN-009","name":"BE STILL","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,480,297,420]},{"code":"MIN-010","name":"CALM","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1381,480,297,420]},{"code":"MIN-011","name":"IN BLOOM","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,940,297,420]},{"code":"MIN-012","name":"SOLITUDE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,940,297,420]},{"code":"MIN-013","name":"AT EASE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[701,940,297,420]},{"code":"MIN-014","name":"QUIET HOUR","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,940,297,420]},{"code":"MIN-015","name":"WARM LIGHT","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1381,940,297,420]},{"code":"MIN-016","name":"DAILY RITUAL","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,1400,297,420]},{"code":"MIN-017","name":"01","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,1400,297,420]},{"code":"MIN-018","name":"NO. 07","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[701,1400,297,420]},{"code":"MIN-019","name":"SERENE","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,1400,297,420]},{"code":"MIN-020","name":"STILLNESS","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1381,1400,297,420]}]},{"key":"contemporary","ko":"컨템포러리","group":"modern","subgroup":"컨템포러리 추상·라인","eyebrow":"PAN24 ART PRINT · CONTEMPORARY","works":[{"code":"CNT-001","name":"화이트 벽의 언덕 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,30,320,400]},{"code":"CNT-002","name":"핑크 위 검은 선의 리듬","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,30,320,400]},{"code":"CNT-003","name":"머스터드 화병과 화이트 데이지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,30,320,400]},{"code":"CNT-004","name":"핑크빛 추상 가지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,30,320,400]},{"code":"CNT-005","name":"파란 하늘 아래 딸기","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,30,320,400]},{"code":"CNT-006","name":"주황 꽃다발을 든 손","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,490,320,400]},{"code":"CNT-007","name":"코발트 화병과 흰 데이지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,490,320,400]},{"code":"CNT-008","name":"한쪽 눈이 반짝이는 라인 페이스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,490,320,400]},{"code":"CNT-009","name":"파우더 블루의 발레리나","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,490,320,400]},{"code":"CNT-010","name":"파스텔 컬러 블록","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,490,320,400]},{"code":"CNT-011","name":"핑크 위 그리드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,950,320,400]},{"code":"CNT-012","name":"골드 라인의 세 가지 형태","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,950,320,400]},{"code":"CNT-013","name":"옐로와 틸의 수채 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,950,320,400]},{"code":"CNT-014","name":"골드 이어링의 옆얼굴","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,950,320,400]},{"code":"CNT-015","name":"핑크 위 체리 세 알","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,950,320,400]},{"code":"CNT-016","name":"오렌지와 핑크의 스크리블","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1410,320,400]},{"code":"CNT-017","name":"초록 식탁보의 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1410,320,400]},{"code":"CNT-018","name":"수채화 꽃다발","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1410,320,400]},{"code":"CNT-019","name":"원색 기하 콜라주","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1410,320,400]},{"code":"CNT-020","name":"주황 리본을 얹은 쪽머리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1410,320,400]}]},{"key":"aura","ko":"오라 그라데이션","group":"modern","subgroup":"오라 그라데이션","eyebrow":"PAN24 ART PRINT · AURA","works":[{"code":"AUR-001","name":"라벤더 블루 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,20,300,420]},{"code":"AUR-002","name":"선셋 오렌지 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,20,300,420]},{"code":"AUR-003","name":"코랄 블러시 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,20,300,420]},{"code":"AUR-004","name":"로즈 핑크 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,20,300,420]},{"code":"AUR-005","name":"더스티 로즈 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,20,300,420]},{"code":"AUR-006","name":"핑크 나비 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,480,300,420]},{"code":"AUR-007","name":"블루 하트 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,480,300,420]},{"code":"AUR-008","name":"웜 오렌지 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,480,300,420]},{"code":"AUR-009","name":"크림슨 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,480,300,420]},{"code":"AUR-010","name":"핑크 오브 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,480,300,420]},{"code":"AUR-011","name":"핑크 하트 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,940,300,420]},{"code":"AUR-012","name":"소프트 블러시 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,940,300,420]},{"code":"AUR-013","name":"마젠타 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,940,300,420]},{"code":"AUR-014","name":"세이지 그린 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,940,300,420]},{"code":"AUR-015","name":"스카이 블루 그라데이션","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,940,300,420]},{"code":"AUR-016","name":"골든 옐로 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,1400,300,420]},{"code":"AUR-017","name":"그린 오브 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,1400,300,420]},{"code":"AUR-018","name":"퍼플 나비 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,1400,300,420]},{"code":"AUR-019","name":"코랄 하트 오라","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,1400,300,420]},{"code":"AUR-020","name":"틸 오라 글로우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,1400,300,420]}]},{"key":"coquette","ko":"코케트·핑크","group":"modern","subgroup":"코케트·핑크","eyebrow":"PAN24 ART PRINT · COQUETTE","works":[{"code":"COQ-001","name":"핑크 발레 슈즈와 리본","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,20,300,420]},{"code":"COQ-002","name":"안개 호수의 백조 세 마리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,112,320,236]},{"code":"COQ-003","name":"핑크 리본 패턴 12종","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,20,300,420]},{"code":"COQ-004","name":"리본을 두른 마카롱 타워","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,20,300,420]},{"code":"COQ-005","name":"리본을 단 핑크 하이힐","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,20,300,420]},{"code":"COQ-006","name":"수채화 핑크 리본","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,480,300,420]},{"code":"COQ-007","name":"피치 로즈 정물","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,480,300,420]},{"code":"COQ-008","name":"화이트 리본을 맨 핑크 튤립","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,480,300,420]},{"code":"COQ-009","name":"길게 늘어진 핑크 리본","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,480,300,420]},{"code":"COQ-010","name":"펄 비즈 리본","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,480,300,420]},{"code":"COQ-011","name":"실버 베이스의 가든 부케","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,940,300,420]},{"code":"COQ-012","name":"로즈와 퍼퓸 보틀","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,940,300,420]},{"code":"COQ-013","name":"리본 단 디스코볼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,940,300,420]},{"code":"COQ-014","name":"로즈 케이크 스탠드","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1040,940,300,420]},{"code":"COQ-015","name":"딸기 생크림 핑크 케이크","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1380,940,300,420]},{"code":"COQ-016","name":"마그놀리아 가지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,1400,300,420]},{"code":"COQ-017","name":"핑크 로터리 폰","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,1400,300,420]},{"code":"COQ-018","name":"핑크 클로풋 욕조","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1495,320,229]},{"code":"COQ-019","name":"핑크 골드 나비","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1495,320,229]},{"code":"COQ-020","name":"커튼 너머 핑크 플라워 창가","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1495,320,229]}]},{"key":"collage","ko":"레트로 콜라주","group":"modern","subgroup":"레트로 SF 콜라주","eyebrow":"PAN24 ART PRINT · COLLAGE","works":[{"code":"CLG-001","name":"우주를 달리는 태비 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,20,297,420]},{"code":"CLG-002","name":"핑크 카브리올레의 화이트 캣","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,20,297,420]},{"code":"CLG-003","name":"초승달과 분홍 바다","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[710,20,280,420]},{"code":"CLG-004","name":"립스틱 도로와 버섯 숲","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,20,297,420]},{"code":"CLG-005","name":"입술 산맥의 사다리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1381,20,297,420]},{"code":"CLG-006","name":"오렌지 조각 하우스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,502,320,376]},{"code":"CLG-007","name":"행성과 캐니언","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,480,280,420]},{"code":"CLG-008","name":"레트로 주유소와 행성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[701,480,297,420]},{"code":"CLG-009","name":"캐니언 기차","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,490,320,400]},{"code":"CLG-010","name":"UFO와 빈티지 카","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1412,480,235,420]},{"code":"CLG-011","name":"달과 폭포의 국회의사당","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,940,280,420]},{"code":"CLG-012","name":"골든게이트와 로켓","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,940,280,420]},{"code":"CLG-013","name":"핑크 행성과 현수교","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[710,940,280,420]},{"code":"CLG-014","name":"행성 아래 공룡 골격","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1060,320,179]},{"code":"CLG-015","name":"지구를 바라보는 두 사람","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,940,316,420]},{"code":"CLG-016","name":"꽃과 나비로 피어난 초상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[18,1400,304,420]},{"code":"CLG-017","name":"선글라스 쓴 우주비행사","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,1400,297,420]},{"code":"CLG-018","name":"붉은 바위 위의 독서","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,316,420]},{"code":"CLG-019","name":"호수 위 행성과 독서","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,1400,297,420]},{"code":"CLG-020","name":"책 더미 위의 여성","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1395,1400,269,420]}]},{"key":"illustration","ko":"감성 일러스트","group":"modern","subgroup":"감성 일러스트","eyebrow":"PAN24 ART PRINT · ILLUSTRATION","works":[{"code":"ILL-001","name":"해 질 녘 해안 마을","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,20,280,420]},{"code":"ILL-002","name":"초록 언덕과 파스텔 하늘","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,20,280,420]},{"code":"ILL-003","name":"꽃과 함께한 옆얼굴","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,30,320,400]},{"code":"ILL-004","name":"오렌지 해의 실루엣","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1050,20,280,420]},{"code":"ILL-005","name":"두 얼굴의 연속선","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,316,420]},{"code":"ILL-006","name":"꽃 피운 화병 엠블럼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,530,320,320]},{"code":"ILL-007","name":"핑크 정글의 표범","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[361,480,297,420]},{"code":"ILL-008","name":"핑크 바탕의 코랄 부케","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[702,480,296,420]},{"code":"ILL-009","name":"블루 타일 위 오렌지","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1042,480,296,420]},{"code":"ILL-010","name":"꽃을 안은 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1382,480,296,420]},{"code":"ILL-011","name":"코랄 프레임의 블루 화병","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[22,940,296,420]},{"code":"ILL-012","name":"나비가 앉은 화병","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[362,940,296,420]},{"code":"ILL-013","name":"몬스테라 잎 패턴","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[702,940,296,420]},{"code":"ILL-014","name":"꽃과 함께한 정면 초상","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1042,940,296,420]},{"code":"ILL-015","name":"핑크 안뜰의 화분들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1382,940,296,420]},{"code":"ILL-016","name":"선인장 사막의 오렌지 하우스","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[22,1400,296,420]},{"code":"ILL-017","name":"바다로 향한 오렌지 계단","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[362,1400,296,420]},{"code":"ILL-018","name":"정원의 고양이 두 마리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[702,1400,296,420]},{"code":"ILL-019","name":"꽃과 안경의 여인","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1042,1400,296,420]},{"code":"ILL-020","name":"블랙 캣과 베고니아 잎","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1382,1400,296,420]}]},{"key":"animals","ko":"동물 일러스트","group":"modern","subgroup":"동물 일러스트","eyebrow":"PAN24 ART PRINT · ANIMALS","works":[{"code":"ANM-001","name":"궁정 연못의 표범","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[11,20,317,420]},{"code":"ANM-002","name":"꽃가지의 물총새","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[366,20,288,420]},{"code":"ANM-003","name":"정원 산책로의 공작","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[691,20,317,420]},{"code":"ANM-004","name":"해변을 달리는 백마","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,102,320,256]},{"code":"ANM-005","name":"패턴 의자의 블랙 캣","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1390,20,280,420]},{"code":"ANM-006","name":"꽃 사이의 호랑이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[30,480,280,420]},{"code":"ANM-007","name":"수채화 사자","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,480,280,420]},{"code":"ANM-008","name":"보름달 아래 올빼미","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[710,480,280,420]},{"code":"ANM-009","name":"옐로 브러시의 말","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,490,320,400]},{"code":"ANM-010","name":"꽃 장식 코끼리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1390,480,280,420]},{"code":"ANM-011","name":"초원의 아기 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[21,940,297,420]},{"code":"ANM-012","name":"줄무늬 얼룩말 라인 아트","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,940,280,420]},{"code":"ANM-013","name":"우주빛 사자","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,990,320,320]},{"code":"ANM-014","name":"블루 플로럴 소 두개골","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1037,320,225]},{"code":"ANM-015","name":"깃을 활짝 편 공작","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1043,320,213]},{"code":"ANM-016","name":"꽃밭의 여우","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1442,320,335]},{"code":"ANM-017","name":"푸른 바다의 거북","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1491,320,237]},{"code":"ANM-018","name":"꽃밭의 아기 라쿤","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,316,420]},{"code":"ANM-019","name":"무지개 빛 고양이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1450,320,320]},{"code":"ANM-020","name":"컬러풀한 나비","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,316,420]}]},{"key":"kids","ko":"아이방·키즈","group":"modern","subgroup":"아이방·키즈","eyebrow":"PAN24 ART PRINT · KIDS","works":[{"code":"KID-001","name":"꽃밭의 아기 토끼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,20,315,420]},{"code":"KID-002","name":"핑크 벽돌집과 자전거","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,20,315,420]},{"code":"KID-003","name":"핑크 투투의 발레리나","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,20,315,420]},{"code":"KID-004","name":"꽃비 내리는 요정 발레리나","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,20,315,420]},{"code":"KID-005","name":"활짝 핀 피오니 부케","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,20,315,420]},{"code":"KID-006","name":"꽃피운 보물선","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[12,480,315,420]},{"code":"KID-007","name":"꽃담의 레서판다","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,480,315,420]},{"code":"KID-008","name":"핑크 옐로 로봇","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,480,315,420]},{"code":"KID-009","name":"우주를 걷는 아이","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,480,315,420]},{"code":"KID-010","name":"웃는 태양과 작은 꽃들","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,480,315,420]},{"code":"KID-011","name":"별 헤는 하늘의 열기구","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,990,320,320]},{"code":"KID-012","name":"고양이 세 마리와 노란 새","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,940,316,420]},{"code":"KID-013","name":"열기구 탄 아기 곰","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,990,320,320]},{"code":"KID-014","name":"파란 자동차의 아기 곰","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,990,320,320]},{"code":"KID-015","name":"하늘을 나는 고래","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1412,940,235,420]},{"code":"KID-016","name":"구름 위에서 잠든 아기","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1450,320,320]},{"code":"KID-017","name":"반짝이는 아기 해파리","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[370,1400,280,420]},{"code":"KID-018","name":"잠든 초승달","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[692,1400,316,420]},{"code":"KID-019","name":"민속 아트 토끼","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1032,1400,315,420]},{"code":"KID-020","name":"민속 아트 해","max":"A0 (84×118.9cm)","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1372,1400,315,420]}]}];

  /* 대표님 지시(2027-01-02) — 기존 라이브 440점 인라인 작품 중 낮게 잡혀 있던 권장 최대를 A0로 상향 */
  var A0_MAX = 'A0 (84×118.9cm)';
  var A0_KEYS = ['A2', 'A1', '50x70', 'A0'];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function findCat(cats, key) { for (var i = 0; i < cats.length; i++) if (cats[i].key === key) return cats[i]; return null; }
  function logErr(e) { try { console.error('[pan24-artprint-1000]', e); } catch (_) {} }
  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ── 640 패치에서 이어받은 대표님 지시 (같은 <style id="pan24-1000-pc-nav-tight"> 1블록 · 100% 보존) ──
     1) PC(≥1024px) 우측 카테고리 사이드바 세로 행간·패딩만 살짝 축소 — 글씨 크기(14px)는 그대로(노안 가독성)
        · 모바일 바텀시트(.p24g-sheet__*)·터치 타깃은 건드리지 않는다(@media (min-width:1024px) 한정)
     2) 규격 선택 칩의 '해상도 주의' 배지 숨김 — .size__warn 중 텍스트가 정확히 '해상도 주의'인 것만
        ('주문제작' 배지는 그대로 유지)
     3) 하단 주황 경고문 #size-warn 숨김 · #art-max(권장 최대 A0 …)는 그대로 유지 */
  var UI_PATCH_CSS = [
    '@media (min-width:1024px){',
    'html #pan24-artprint-gallery-440 .p24g-side{padding:12px 10px 10px;}',
    'html #pan24-artprint-gallery-440 .p24g-side__head{padding:1px 8px 8px;margin-bottom:4px;}',
    'html #pan24-artprint-gallery-440 .p24g-side__grp{padding:6px 8px 3px;}',
    'html #pan24-artprint-gallery-440 .p24g-side__list{gap:1px;}',
    'html #pan24-artprint-gallery-440 .p24g-side__btn{min-height:28px;padding:4px 9px 4px 10px;line-height:1.25;}',
    '}',
    'html #pan24-artprint-gallery-440 #size-warn{display:none!important;}',
    'html #pan24-artprint-gallery-440 .size__warn.p24g-dpi-badge-off{display:none!important;}'
  ].join('');

  function markDpiBadges() {
    var box = document.getElementById('size-chips');
    if (!box) return;
    var ws = box.querySelectorAll('.size__warn');
    for (var i = 0; i < ws.length; i++) {
      var t = (ws[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (t === '해상도 주의') {
        if (!ws[i].classList.contains('p24g-dpi-badge-off')) ws[i].classList.add('p24g-dpi-badge-off');
      }
    }
  }

  function installUiPatch() {
    if (!document.getElementById('pan24-1000-pc-nav-tight')) {
      var st = document.createElement('style');
      st.id = 'pan24-1000-pc-nav-tight';
      st.textContent = UI_PATCH_CSS;
      (document.body || document.head || document.documentElement).appendChild(st);
    }
    var box = document.getElementById('size-chips');
    if (box) {
      markDpiBadges();
      if (!window.__PAN24_ARTPRINT_1000_CHIPS_OBS__ && typeof MutationObserver !== 'undefined') {
        window.__PAN24_ARTPRINT_1000_CHIPS_OBS__ = true;
        new MutationObserver(function () { markDpiBadges(); }).observe(box, { childList: true });
      }
    }
  }

  function groupCount(cats, gk) { var n = 0; for (var i = 0; i < cats.length; i++) if (cats[i].group === gk) n++; return n; }

  /* 사이드바(PC) · 바텀시트(모바일)의 그룹 헤더를 3그룹 라벨로 고친다.
     navGroups() 는 CATS 순서대로 그룹을 만들므로 DOM 그룹 헤더 순서 = GROUPS 순서다. */
  function relabelNav(cats) {
    var side = $('.p24g-side');
    if (side) {
      var heads = side.querySelectorAll('.p24g-side__grp');
      if (heads.length === GROUPS.length) {
        for (var i = 0; i < heads.length; i++) {
          var html = esc(GROUPS[i].label) + '<span>' + groupCount(cats, GROUPS[i].key) + '</span>';
          if (heads[i].innerHTML !== html) heads[i].innerHTML = html;
        }
      }
    }
    var sb = document.getElementById('p24g-sheet-body');
    if (sb) {
      var sgs = sb.querySelectorAll('.p24g-sheet__grp');
      if (sgs.length === GROUPS.length) {
        for (var j = 0; j < sgs.length; j++) {
          var sp = sgs[j].querySelector('span');
          if (sp && sp.textContent !== GROUPS[j].label) sp.textContent = GROUPS[j].label;
        }
      }
    }
  }

  /* 인라인 renderNav() 는 사이드바 머리말을 '50개 · 총 1000점' 처럼 쉼표 없이 쓴다 → '50개 · 총 1,000점' 로 고친다 */
  function fixSideMeta(cats) {
    var el = $('.p24g-side__meta');
    if (!el) return;
    var total = 0;
    for (var i = 0; i < cats.length; i++) total += (cats[i].works ? cats[i].works.length : 0);
    var t = fmtNum(cats.length) + '개 · 총 ' + fmtNum(total) + '점';
    if (el.textContent !== t) el.textContent = t;
  }

  /* 경로(#crumbs) · 히어로 eyebrow 에는 현재 컬렉션 그룹 라벨이 들어간다. 옛 라벨만 지금 컬렉션 그룹의 라벨로 바꾼다. */
  function fixGroupText(el, groupKey) {
    if (!el) return false;
    var cur = el.textContent || '';
    var hit = false;
    for (var i = 0; i < OLD_LABELS.length; i++) { if (cur.indexOf(OLD_LABELS[i]) !== -1) hit = true; }
    if (!hit) return false;
    var right = GROUP_LABEL[groupKey] || GROUP_LABEL.modern;
    for (var j = 0; j < OLD_LABELS.length; j++) cur = cur.split(OLD_LABELS[j]).join(right);
    el.textContent = cur;
    return true;
  }
  function fixCollectionTexts(api) {
    var cats = api && api.cats;
    if (!cats) return;
    var key = api.state ? api.state.category : null;
    var cat = findCat(cats, key);
    var gk = cat ? cat.group : null;
    fixGroupText(document.getElementById('crumbs'), gk);
    fixGroupText(document.getElementById('hero-eyebrow'), gk);
  }
  /* renderCollection() 은 내부 함수라 컬렉션을 옮길 때마다(클릭·뒤로가기 포함) 직접 불린다.
     두 요소의 텍스트 변화를 지켜(마이크로태스크 — 화면에 그리기 전) 옛 그룹 라벨을 고친다. */
  function installTextObserver(api) {
    if (window.__PAN24_ARTPRINT_1000_OBS__) return;
    if (typeof MutationObserver === 'undefined') return;
    window.__PAN24_ARTPRINT_1000_OBS__ = true;
    var mo = new MutationObserver(function () { fixCollectionTexts(api); });
    var ids = ['crumbs', 'hero-eyebrow'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) mo.observe(el, { childList: true, characterData: true, subtree: true });
    }
  }

  function wrapRenderNav(api, cats) {
    if (!api.renderNav || api.renderNav.__p24_1000) return;
    var orig = api.renderNav;
    var wrapped = function () {
      var r = orig.apply(api, arguments);
      try { relabelNav(cats); fixSideMeta(cats); } catch (e) { logErr(e); }
      return r;
    };
    wrapped.__p24_1000 = true;
    api.renderNav = wrapped;
  }

  /* 라이브 440점 인라인 22종 중 낮게 잡혀 있던 권장 최대를 A0 (84×118.9cm)로 상향.
     · 와이드(주문제작) 3점(MONET-056·154, VG-006)은 그대로
     · 재즈·LP 오리지널(업스케일 인쇄 특수 표기)은 그대로
     · 이미 A0 권장인 작품은 그대로(문구·치수 표기 보존) */
  function upgradeLowSizes(cats) {
    var n = 0;
    for (var i = 0; i < cats.length; i++) {
      var ws = cats[i].works || [];
      for (var j = 0; j < ws.length; j++) {
        var w = ws[j];
        if (!w || w.wide) continue;
        if (String(w.max || '').indexOf('업스케일') !== -1) continue;
        if (w.sizeKeys && w.sizeKeys.indexOf('A0') !== -1) continue;
        w.max = A0_MAX;
        w.sizeKeys = A0_KEYS.slice();
        n++;
      }
    }
    return n;
  }

  function apply(api) {
    if (!api || !Array.isArray(api.cats) || !api.clean || typeof api.renderNav !== 'function' || typeof api.renderCollection !== 'function') return false;
    installUiPatch();
    var cats = api.cats;
    var i, j;

    /* 이미 적용됐으면(새 컬렉션이 모두 있으면) 아무 것도 하지 않는다 */
    var missing = 0;
    for (i = 0; i < NEW_CATS.length; i++) { if (!findCat(cats, NEW_CATS[i].key)) missing++; }
    if (missing === 0) { try { installNav(api); } catch (eN0) { logErr(eN0); } return true; }

    /* 1) clean 스프라이트 등록 — file 에 절대 URL 을 넣으면 p24CdnUrl_() 가 그대로 사용(ASSET_MAP 미등록 파일은 ASSET+file) */
    for (i = 0; i < NEW_CATS.length; i++) {
      var k = NEW_CATS[i].key;
      if (SPRITES[k]) api.clean[k] = { file: SPRITES[k], w: 1700, h: 1840 };
    }

    /* 2) 기존 인라인 440점의 낮은 권장 최대 상향 */
    upgradeLowSizes(cats);

    /* 3) CATS 재배열: 그룹 순서(명화·클래식 → 풍경·공간 → 모던·트렌디)대로 기존 컬렉션 뒤에 새 컬렉션을 붙인다.
          기존 440점의 상대 순서는 그대로(모네…보티첼리, 블랙·골드…재즈). 이미 있는 키는 건너뛴다. */
    var ordered = [];
    for (var g = 0; g < GROUPS.length; g++) {
      var gk = GROUPS[g].key;
      for (i = 0; i < cats.length; i++) { if (cats[i].group === gk) ordered.push(cats[i]); }
      for (j = 0; j < NEW_CATS.length; j++) {
        if (NEW_CATS[j].group === gk && !findCat(cats, NEW_CATS[j].key)) ordered.push(NEW_CATS[j]);
      }
    }
    for (i = 0; i < cats.length; i++) { if (ordered.indexOf(cats[i]) === -1) ordered.push(cats[i]); }
    cats.length = 0;
    for (i = 0; i < ordered.length; i++) cats.push(ordered[i]);

    var total = 0;
    for (i = 0; i < cats.length; i++) total += (cats[i].works ? cats[i].works.length : 0);

    /* 4) 정적 표기 갱신 (22개→50개 · 440점→1,000점) */
    $$('.colsel.colsel--total').forEach(function (el) { el.innerHTML = '컬렉션 ' + fmtNum(cats.length) + '개 · <b>총 ' + fmtNum(total) + '점</b>'; });
    $$('.p24g-sheet__meta').forEach(function (el) { el.textContent = fmtNum(cats.length) + '개 · 총 ' + fmtNum(total) + '점'; });
    $$('.p24g-mobbar__guide').forEach(function (el) { el.textContent = '컬렉션 ' + fmtNum(cats.length) + '개 · 옆으로 밀어 더 보기 →'; });
    $$('.p24g-allbtn').forEach(function (el) { el.setAttribute('aria-label', '명화 컬렉션 ' + fmtNum(cats.length) + '개 한눈에 보기'); });

    /* 5) 숨김 #col-select optgroup 도 3그룹으로 동기화 */
    var sel = document.getElementById('col-select');
    if (sel) {
      while (sel.firstChild) sel.removeChild(sel.firstChild);
      for (var gi = 0; gi < GROUPS.length; gi++) {
        (function (grp) {
          var list = cats.filter(function (x) { return x.group === grp.key; });
          if (!list.length) return;
          var og = document.createElement('optgroup');
          og.label = grp.label + ' (' + list.length + ')';
          for (var n = 0; n < list.length; n++) {
            var op = document.createElement('option');
            op.value = list[n].key;
            op.textContent = list[n].ko + ' (' + list[n].works.length + ')';
            og.appendChild(op);
          }
          sel.appendChild(og);
        })(GROUPS[gi]);
      }
      try { sel.value = (api.state && api.state.category) || 'vangogh'; } catch (e2) {}
    }

    /* 6) 내비게이션(사이드바·알약·바텀시트) + 현재 컬렉션 화면 다시 그리기 */
    wrapRenderNav(api, cats);
    api.renderNav();
    api.renderCollection(false);
    try { if (typeof api.syncNav === 'function') api.syncNav(false); } catch (e3) {}
    installTextObserver(api);
    fixCollectionTexts(api);
    try { installNav(api); } catch (eN1) { logErr(eN1); }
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
  /* ════════════════════════════════════════════════════════════════════════
     2027-01-02e · 작품 넘겨보기 (대표님 확정 '1번 풀세트')
     · 주문서(#view-order): 좌우 화살표 · 순서 카운터(1 / 20) · 같은 컬렉션 20점 썸네일
       (PC 7열 그리드 / 모바일 46px 1줄 가로 스크롤) · PC 키보드 ←/→ · 모바일 좌우 스와이프
     · 크게 보기(#lightbox): 좌우 화살표 · 카운터 · 키보드 ←/→ · 스와이프
     · 고른 옵션(state.type/colors/size/wire/easel/qty)은 그대로 두고 state.work 만 바꾼다.
     · 히스토리는 pushState 를 쌓지 않고 현재 스냅샷의 work 만 replaceState 로 갱신한다
       (라이트박스에서 넘긴 뒤 닫아도 보던 작품이 주문서에 그대로 남는다).
     ════════════════════════════════════════════════════════════════════════ */
  var NAV_READY = false;
  var NAV_API = null;
  var NAV_PENDING_CLOSE_WORK = null;
  var NAV_SWIPED_AT = 0;

  var NAV_CSS = [
    '/* 2027-01-02e · 작품 넘겨보기 (이전/다음 화살표 · 순서 카운터 · 20점 썸네일 · 스와이프 · 키보드) */',
    'html #pan24-artprint-gallery-440 .p24g-figbox{position:relative;}',
    'html #pan24-artprint-gallery-440 .p24g-figbox .artpanel__fig{margin:0;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow{position:absolute; top:50%; transform:translateY(-50%); z-index:6; width:40px; height:40px; padding:0; border-radius:999px; display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,.94); color:#18181B; border:1.5px solid rgba(24,24,27,.26); box-shadow:0 4px 14px -4px rgba(24,24,27,.42), 0 1px 2px rgba(24,24,27,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; transition:background .14s ease, border-color .14s ease, box-shadow .14s ease, transform .12s ease;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow--prev{left:6px;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow--next{right:6px;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow svg{display:block; pointer-events:none;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow:hover{background:#fff; border-color:#18181B;}',
    'html #pan24-artprint-gallery-440 .p24g-arrow:active{transform:translateY(-50%) scale(.93);}',
    'html #pan24-artprint-gallery-440 .p24g-arrow:focus-visible{outline:2.5px solid #18181B; outline-offset:2px;}',
    'html #pan24-artprint-gallery-440 .p24g-counter{position:absolute; left:10px; bottom:10px; z-index:5; pointer-events:none; display:inline-flex; align-items:center; height:28px; padding:0 12px; border-radius:999px; background:rgba(24,24,27,.82); color:#fff; font-size:13px; font-weight:600; letter-spacing:.01em; font-variant-numeric:tabular-nums; line-height:1; white-space:nowrap; box-shadow:0 4px 12px -4px rgba(0,0,0,.45);}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs-wrap{position:relative; margin-top:12px; padding-top:12px; border-top:1px solid var(--line2);}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs{position:relative; display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px;}',
    'html #pan24-artprint-gallery-440 .p24g-thumb{appearance:none; -webkit-appearance:none; margin:0; padding:0; min-width:0; aspect-ratio:1 / 1; display:flex; align-items:center; justify-content:center; background:#FBF9F5; border:2px solid transparent; border-radius:7px; cursor:pointer; overflow:hidden; -webkit-tap-highlight-color:transparent; transition:border-color .12s ease, box-shadow .12s ease, background .12s ease, transform .1s ease;}',
    'html #pan24-artprint-gallery-440 .p24g-thumb svg{display:block; width:auto; height:auto; max-width:88%; max-height:88%; pointer-events:none; -webkit-user-drag:none;}',
    'html #pan24-artprint-gallery-440 .p24g-thumb:hover{border-color:#C9C2B4;}',
    'html #pan24-artprint-gallery-440 .p24g-thumb:active{transform:scale(.95);}',
    'html #pan24-artprint-gallery-440 .p24g-thumb[aria-current="true"]{border-color:#18181B; background:#FFFFFF; box-shadow:0 0 0 1px #18181B, 0 6px 14px -8px rgba(24,24,27,.6);}',
    'html #pan24-artprint-gallery-440 .p24g-thumb:focus-visible{outline:2.5px solid #18181B; outline-offset:2px;}',
    'html #pan24-artprint-gallery-440 .lightbox__stage{position:relative;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav{position:absolute; top:50%; transform:translateY(-50%); z-index:6; width:44px; height:44px; padding:0; border-radius:999px; display:flex; align-items:center; justify-content:center; background:rgba(22,22,25,.58); color:#fff; border:1.5px solid rgba(255,255,255,.42); -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px); box-shadow:0 6px 18px -6px rgba(0,0,0,.7); cursor:pointer; -webkit-tap-highlight-color:transparent; transition:background .14s ease, border-color .14s ease, transform .12s ease;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav--prev{left:14px;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav--next{right:14px;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav svg{display:block; pointer-events:none;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav:hover{background:rgba(255,255,255,.24); border-color:rgba(255,255,255,.78);}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav:active{transform:translateY(-50%) scale(.94);}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav:focus-visible{outline:2.5px solid #fff; outline-offset:2px;}',
    'html #pan24-artprint-gallery-440 .lightbox__count{flex-shrink:0; display:inline-flex; align-items:center; height:26px; padding:0 10px; border-radius:999px; background:rgba(255,255,255,.14); border:1px solid rgba(255,255,255,.28); color:#fff; font-size:13px; font-weight:600; font-variant-numeric:tabular-nums; letter-spacing:.01em; line-height:1; white-space:nowrap;}',
    '@media (max-width:860px){',
    'html #pan24-artprint-gallery-440 .p24g-thumbs-wrap{margin-left:-10px; margin-right:-10px;}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs-wrap::before, html #pan24-artprint-gallery-440 .p24g-thumbs-wrap::after{content:""; position:absolute; top:12px; bottom:0; width:16px; z-index:3; pointer-events:none;}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs-wrap::before{left:0; background:linear-gradient(to right, #fff 15%, rgba(255,255,255,0));}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs-wrap::after{right:0; background:linear-gradient(to left, #fff 15%, rgba(255,255,255,0));}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs{display:flex; align-items:center; gap:6px; overflow-x:auto; overflow-y:hidden; -webkit-overflow-scrolling:touch; scrollbar-width:none; scroll-snap-type:x proximity; padding:0 14px 4px;}',
    'html #pan24-artprint-gallery-440 .p24g-thumbs::-webkit-scrollbar{display:none;}',
    'html #pan24-artprint-gallery-440 .p24g-thumb{flex:0 0 auto; width:46px; height:46px; aspect-ratio:auto; scroll-snap-align:center;}',
    '}',
    '@media (max-width:719px){',
    'html #pan24-artprint-gallery-440 .p24g-lbnav{width:40px; height:40px;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav--prev{left:4px;}',
    'html #pan24-artprint-gallery-440 .p24g-lbnav--next{right:4px;}',
    'html #pan24-artprint-gallery-440 .lightbox__count{height:24px; font-size:12.5px; padding:0 9px;}',
    'html #pan24-artprint-gallery-440 .p24g-counter{height:26px; font-size:12.5px; padding:0 10px; left:8px; bottom:8px;}',
    '}'
  ].join('');

  function navChevron(dir) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (dir < 0 ? 'M12.4 4.6L7 10l5.4 5.4' : 'M7.6 4.6L13 10l-5.4 5.4') + '"/></svg>';
  }
  function navReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function navById(id) { return document.getElementById(id); }
  function navLightboxOpen() { var lb = navById('lightbox'); return !!(lb && !lb.hidden); }
  function navOrderActive() { var vo = navById('view-order'); return !!(vo && vo.classList && vo.classList.contains('is-active')); }
  function navFocus(el) { if (!el || !el.focus) return; try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) {} } }

  function installNavCss() {
    if (document.getElementById('pan24-1000-nav-css')) return;
    var st = document.createElement('style');
    st.id = 'pan24-1000-nav-css';
    st.textContent = NAV_CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* 주문서 왼쪽 작품 패널: #art-fig 를 감싸는 상자(.p24g-figbox)에 화살표·카운터를 둔다.
     (#art-fig 내부는 renderOrder 가 innerHTML 로 갈아끼우므로 그 안에 버튼을 두면 사라진다) */
  function buildOrderNav() {
    var panel = navById('artpanel');
    var fig = navById('art-fig');
    if (!panel || !fig) return null;
    if (navById('p24g-figbox')) return navById('p24g-figbox');
    var box = document.createElement('div');
    box.className = 'p24g-figbox';
    box.id = 'p24g-figbox';
    fig.parentNode.insertBefore(box, fig);
    box.appendChild(fig);

    var prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'p24g-arrow p24g-arrow--prev';
    prev.setAttribute('data-p24g-nav', '-1'); prev.setAttribute('aria-label', '이전 작품');
    prev.innerHTML = navChevron(-1);
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'p24g-arrow p24g-arrow--next';
    next.setAttribute('data-p24g-nav', '1'); next.setAttribute('aria-label', '다음 작품');
    next.innerHTML = navChevron(1);
    box.appendChild(prev); box.appendChild(next);

    var cnt = document.createElement('span');
    cnt.className = 'p24g-counter'; cnt.id = 'p24g-counter'; cnt.textContent = '1 / 20';
    box.appendChild(cnt);

    /* 같은 컬렉션 20점 썸네일 줄 — .artpanel__meta 아래 */
    var meta = panel.querySelector('.artpanel__meta');
    var wrap = document.createElement('div');
    wrap.className = 'p24g-thumbs-wrap'; wrap.id = 'p24g-thumbs-wrap';
    var thumbs = document.createElement('div');
    thumbs.className = 'p24g-thumbs'; thumbs.id = 'p24g-thumbs';
    thumbs.setAttribute('role', 'group'); thumbs.setAttribute('aria-label', '같은 컬렉션 작품 목록');
    wrap.appendChild(thumbs);
    if (meta && meta.parentNode === panel) panel.insertBefore(wrap, meta.nextSibling);
    else panel.appendChild(wrap);
    return box;
  }

  /* 크게 보기 라이트박스: 스테이지 좌우 화살표 + 상단 바 카운터 */
  function buildLightboxNav() {
    var lb = navById('lightbox');
    var stage = navById('lightbox-stage');
    if (!lb || !stage) return;
    if (!stage.querySelector('.p24g-lbnav--prev')) {
      var prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'p24g-lbnav p24g-lbnav--prev';
      prev.setAttribute('data-p24g-lbnav', '-1'); prev.setAttribute('aria-label', '이전 작품');
      prev.innerHTML = navChevron(-1);
      var next = document.createElement('button');
      next.type = 'button'; next.className = 'p24g-lbnav p24g-lbnav--next';
      next.setAttribute('data-p24g-lbnav', '1'); next.setAttribute('aria-label', '다음 작품');
      next.innerHTML = navChevron(1);
      stage.appendChild(prev); stage.appendChild(next);
    }
    if (!navById('zoom-count')) {
      var cnt = document.createElement('span');
      cnt.className = 'lightbox__count'; cnt.id = 'zoom-count'; cnt.textContent = '1 / 20';
      var idbox = lb.querySelector('.lightbox__id');
      if (idbox) idbox.appendChild(cnt);
      else {
        var bar = lb.querySelector('.lightbox__bar');
        var x = navById('lightbox-x');
        if (bar) bar.insertBefore(cnt, x && x.parentNode === bar ? x : null);
      }
    }
  }

  /* 썸네일은 지금 작품 패널이 쓰는 스프라이트와 같은 URL(image href) · 같은 rect(viewBox)로 만든다
     → 이미 받아 둔 스프라이트를 그대로 잘라 쓰므로 추가 네트워크 요청 0건.
     컬렉션이 바뀔 때만 다시 만들고, 같은 컬렉션 안에서 작품을 넘길 때는 그대로 둔다. */
  function ensureThumbs(api) {
    var box = navById('p24g-thumbs');
    if (!box) return;
    var cat = null;
    try { cat = api.currentCat(); } catch (e) {}
    if (!cat) return;
    var ws = (cat.works || []);
    var curImg = document.querySelector('#art-fig svg.artcrop image') || document.querySelector('#lightbox-fig svg.artcrop image') || document.querySelector('#work-grid svg.artcrop image');
    var href = curImg ? (curImg.getAttribute('href') || '') : '';
    var sp = (api.clean && api.clean[cat.key]) ? api.clean[cat.key] : null;
    if (!href && sp && /^https?:/i.test(sp.file || '')) href = sp.file;
    if (!href) return;   /* 아직 스프라이트가 렌더되기 전 — 다음 renderOrder 에서 만든다 */
    if (box.getAttribute('data-cat') === cat.key && box.children.length === ws.length && box.getAttribute('data-href') === href) return;
    var SW = (sp && sp.w) || 1700, SH = (sp && sp.h) || 1840;
    var html = '';
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i];
      var r = w.rect || [0, 0, 320, 420];
      var svgHTML = href ? ('<svg class="artcrop" xmlns="http://www.w3.org/2000/svg" viewBox="' + r[0] + ' ' + r[1] + ' ' + r[2] + ' ' + r[3] + '"' +
        ' width="' + r[2] + '" height="' + r[3] + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
        '<image href="' + esc(href) + '" x="0" y="0" width="' + SW + '" height="' + SH + '"/></svg>') : '';
      html += '<button type="button" class="p24g-thumb" data-p24g-thumb="' + esc(w.code) + '"' +
        ' aria-current="false" aria-label="' + esc((i + 1) + '번 ' + w.code + ' ' + w.name) + '"' +
        ' title="' + esc(w.code + ' · ' + w.name) + '">' + svgHTML + '</button>';
    }
    box.setAttribute('data-cat', cat.key);
    box.setAttribute('data-href', href || '');
    box.innerHTML = html;
    try { box.scrollLeft = 0; } catch (e2) {}
  }

  function centerThumb(box, el) {
    if (!box || !el) return;
    var max = Math.max(0, box.scrollWidth - box.clientWidth);
    if (max <= 2) return;
    var target = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    target = Math.max(0, Math.min(max, Math.round(target)));
    try { box.scrollTo({ left: target, behavior: navReduced() ? 'auto' : 'smooth' }); }
    catch (e) { box.scrollLeft = target; }
  }

  function updateNavUI(api) {
    var ws = [];
    var w = null;
    try { ws = api.worksOf(api.currentCat()) || []; w = api.currentWork(); } catch (e) {}
    if (!w) return;
    var idx = 0;
    for (var i = 0; i < ws.length; i++) { if (ws[i].code === w.code) { idx = i; break; } }
    var txt = (idx + 1) + ' / ' + ws.length;
    var c1 = navById('p24g-counter'); if (c1 && c1.textContent !== txt) c1.textContent = txt;
    var c2 = navById('zoom-count'); if (c2 && c2.textContent !== txt) c2.textContent = txt;
    var box = navById('p24g-thumbs');
    if (!box) return;
    var cur = null;
    var btns = box.children;
    for (var b = 0; b < btns.length; b++) {
      var el = btns[b];
      var on = el.getAttribute('data-p24g-thumb') === w.code;
      var was = el.getAttribute('aria-current') === 'true';
      if (on !== was) el.setAttribute('aria-current', on ? 'true' : 'false');
      if (on) cur = el;
    }
    if (cur && box.scrollWidth > box.clientWidth + 2) centerThumb(box, cur);
  }

  function afterRender(api) {
    if (!NAV_READY || !api) return;
    try { ensureThumbs(api); } catch (e) { logErr(e); }
    try { updateNavUI(api); } catch (e2) { logErr(e2); }
  }

  /* 히스토리: 현재 항목 스냅샷의 work 만 바꾼다(pushState 없음) */
  function syncHistWork(api) {
    var code = api.state.work;
    var h = null;
    try { h = api.hist ? api.hist() : null; } catch (e) {}
    if (h && h.cur && h.cur.view === 'order') h.cur.work = code;
    try {
      var st = history.state;
      if (st && typeof st === 'object' && st.__p24g && typeof st.__p24g === 'object') {
        st.__p24g.work = code;
        history.replaceState(st, '');
      } else if (h && h.cur && h.cur.view === 'order') {
        history.replaceState({ __p24g: h.cur }, '');
      }
    } catch (e2) {}
  }

  function gotoWork(api, code) {
    var ws = [];
    try { ws = api.worksOf(api.currentCat()) || []; } catch (e) {}
    var ok = false;
    for (var i = 0; i < ws.length; i++) { if (ws[i].code === code) { ok = true; break; } }
    if (!ok) return false;
    if (api.state.work === code) { updateNavUI(api); return true; }
    api.state.work = code;
    api.renderOrder();
    syncHistWork(api);
    if (navLightboxOpen()) {
      NAV_PENDING_CLOSE_WORK = code;
      var prevFocus = document.activeElement;
      api.openLightbox();
      if (prevFocus && prevFocus !== document.body && document.contains(prevFocus)) navFocus(prevFocus);
    }
    updateNavUI(api);
    return true;
  }

  function stepWork(api, dir) {
    var ws = [];
    try { ws = api.worksOf(api.currentCat()) || []; } catch (e) {}
    if (ws.length < 2) return false;
    var w = api.currentWork();
    var idx = 0;
    for (var i = 0; i < ws.length; i++) { if (ws[i].code === w.code) { idx = i; break; } }
    var ni = (idx + (dir > 0 ? 1 : -1) + ws.length) % ws.length;
    return gotoWork(api, ws[ni].code);
  }

  /* renderOrder() 는 스니펫 내부(클로저)에서도 직접 불리므로(작품 클릭 openOrder · 옵션 변경 · popstate)
     API 래핑 대신 #art-code 텍스트 변화를 지켜(마이크로태스크 — 화면에 그리기 전) 화살표 UI 를 맞춘다. */
  function installRenderObserver(api) {
    if (window.__PAN24_ARTPRINT_NAV_OBS__) return;
    if (typeof MutationObserver === 'undefined') return;
    var codeEl = navById('art-code');
    if (!codeEl) return;
    window.__PAN24_ARTPRINT_NAV_OBS__ = true;
    var scheduled = false;
    var run = function () {
      scheduled = false;
      try { afterRender(api); } catch (e) { logErr(e); }
    };
    var mo = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      if (typeof Promise !== 'undefined') Promise.resolve().then(run); else setTimeout(run, 0);
    });
    mo.observe(codeEl, { childList: true, characterData: true, subtree: true });
    var vo = navById('view-order');
    if (vo) mo.observe(vo, { attributes: true, attributeFilter: ['class'] });
    var lb = navById('lightbox');
    if (lb) mo.observe(lb, { attributes: true, attributeFilter: ['hidden'] });
  }

  function attachNavApi(api) {
    /* 검증·내부용 읽기/실행 훅 (화면 동작에 영향 없음) */
    api.navWork = function (dir) { return stepWork(api, dir); };
    api.gotoWork = function (code) { return gotoWork(api, code); };
  }

  /* 좌우 스와이프 — 수평 이동 ≥40px 이고 |dx| > |dy| * 1.3 일 때만 작품 전환(세로 스크롤 방해 금지) */
  function addNavSwipe(el, api, ignoreSel) {
    if (!el) return;
    var sx = 0, sy = 0, tracking = false, axis = null;
    el.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) { tracking = false; return; }
      if (ignoreSel && e.target && e.target.closest && e.target.closest(ignoreSel)) { tracking = false; return; }
      var t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true; axis = null;
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
      if (!tracking) return;
      var t = e.touches && e.touches[0]; if (!t) return;
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (!axis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      if (axis !== 'x') return;
      var t = (e.changedTouches && e.changedTouches[0]) || null;
      if (!t) return;
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 40) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.3) return;
      NAV_SWIPED_AT = Date.now();
      stepWork(api, dx < 0 ? 1 : -1);
    }, { passive: true });
    el.addEventListener('touchcancel', function () { tracking = false; }, { passive: true });
  }

  function navKeyAllowed(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return false;
    if (navLightboxOpen()) return true;
    if (!navOrderActive()) return false;
    var m = navById('modal'); if (m && !m.hidden) return false;
    var sh = navById('p24g-allsheet'); if (sh && !sh.hidden) return false;
    var ae = document.activeElement;
    if (ae && ae.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return false;
    if (ae && ae.isContentEditable) return false;
    return true;
  }

  /* 캡처 단계에서 ←/→ · 라이트박스 Tab 을 먼저 받아 다른 핸들러보다 앞에서 처리한다 */
  function onNavKeyDown(e) {
    if (!NAV_READY || !NAV_API) return;
    var api = NAV_API;
    var key = e.key;
    if (key === 'Tab') {
      if (!navLightboxOpen()) return;
      var list = [navById('lightbox-x'), document.querySelector('.p24g-lbnav--prev'), document.querySelector('.p24g-lbnav--next')]
        .filter(function (el) { return !!(el && el.getClientRects && el.getClientRects().length); });
      if (!list.length) return;
      var i = list.indexOf(document.activeElement);
      var n = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i === -1 || i >= list.length - 1 ? 0 : i + 1);
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      navFocus(list[n]);
      return;
    }
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      if (!navKeyAllowed(e)) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      stepWork(api, key === 'ArrowRight' ? 1 : -1);
    }
  }

  function bindNavEvents(api) {
    var box = navById('p24g-figbox');
    var stage = navById('lightbox-stage');
    var thumbs = navById('p24g-thumbs');

    /* 주문서 화살표 — 캡처 단계에서 스와이프 직후의 클릭(라이트박스 오작동)을 막고, 버튼 클릭을 받는다 */
    if (box) {
      box.addEventListener('click', function (e) {
        if (Date.now() - NAV_SWIPED_AT < 450) {
          var t = e.target;
          if (!(t && t.closest && t.closest('[data-p24g-nav]'))) {
            e.preventDefault(); e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            return;
          }
        }
        var b = e.target && e.target.closest ? e.target.closest('[data-p24g-nav]') : null;
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        stepWork(api, Number(b.getAttribute('data-p24g-nav')));
      }, true);
    }
    /* 썸네일 클릭 */
    if (thumbs) {
      thumbs.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-p24g-thumb]') : null;
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        gotoWork(api, b.getAttribute('data-p24g-thumb'));
      });
    }
    /* 라이트박스 화살표 */
    if (stage) {
      stage.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-p24g-lbnav]') : null;
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        stepWork(api, Number(b.getAttribute('data-p24g-lbnav')));
      }, true);
      stage.addEventListener('click', function (e) {
        if (Date.now() - NAV_SWIPED_AT < 450) {
          var t = e.target;
          if (t && t.closest && t.closest('[data-p24g-lbnav]')) return;
          e.preventDefault(); e.stopPropagation();
          if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        }
      }, true);
      /* 라이트박스 스테이지 전체(#lightbox-fig 포함)에서 스와이프 — 한 번만 등록(중복 이동 방지) */
      addNavSwipe(stage, api, '[data-p24g-lbnav]');
    }
    addNavSwipe(navById('art-fig'), api, null);

    document.addEventListener('keydown', onNavKeyDown, true);

    /* 라이트박스에서 작품을 넘긴 뒤 닫히면(popstate) 주문서·히스토리를 방금 보던 작품으로 맞춘다.
       스니펫의 popstate 핸들러(먼저 등록)가 끝난 뒤 실행된다. */
    window.addEventListener('popstate', function () {
      try {
        if (!NAV_READY || !NAV_API) return;
        if (NAV_PENDING_CLOSE_WORK) {
          var w = NAV_PENDING_CLOSE_WORK;
          NAV_PENDING_CLOSE_WORK = null;
          if (!navLightboxOpen() && navOrderActive()) {
            if (api.state.work !== w) { api.state.work = w; api.renderOrder(); }
            syncHistWork(api);
          }
        }
        afterRender(api);
      } catch (e) { logErr(e); }
    });
  }

  function installNav(api) {
    if (NAV_READY) return;
    if (!api || !api.state || typeof api.renderOrder !== 'function' || typeof api.openLightbox !== 'function' || typeof api.fitLightbox !== 'function') return;
    if (!document.getElementById('pan24-artprint-gallery-440')) return;
    if (!document.getElementById('artpanel') || !document.getElementById('art-fig') || !document.getElementById('lightbox') || !document.getElementById('lightbox-stage')) return;
    installNavCss();
    if (!buildOrderNav()) return;
    buildLightboxNav();
    NAV_API = api;
    NAV_READY = true;
    attachNavApi(api);
    installRenderObserver(api);
    bindNavEvents(api);
    afterRender(api);
  }

  hook();
})();
