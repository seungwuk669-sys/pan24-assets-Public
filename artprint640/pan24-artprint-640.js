/* PAN24 /85 아트프린트 640점 확장 패치 (2027-01-02 · 500점 + 1차 7종 140점 = 640점 · 32개 컬렉션 · 3그룹)
   · 2027-01-02 14:27 추가: <style id="pan24-640-pc-nav-tight"> 1블록 — PC 사이드바 세로 행간·패딩 축소 + '해상도 주의' 배지·#size-warn 숨김
   · origin: https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/pan24-artprint-640.js
   · /85 페이지의 인라인 갤러리 스니펫(440점 · v19.10)이 실행될 때 window.__pan24 를 가로채
     CATS · CLEAN 에 새 컬렉션 10개(세잔·뭉크·몬드리안·호쿠사이·지중해·보트·시골·내추럴·보헤미안·오언존스, 각 20점)를 추가하고
     컬렉션을 3그룹(명화·클래식 10 / 풍경·공간 4 / 모던·트렌디 18)으로 재배열한 뒤
     사이드바·알약·바텀시트·컬렉션 화면·그룹 표기를 다시 그린다.
   · 기존 440점·가격·주문 로직은 건드리지 않는다(추가만). 같은 스크립트가 두 번 실행돼도 1회만 적용.
   · 다음 라운드(1,000점)에서 컬렉션을 더할 때: GROUPS · SPRITES · NEW_CATS 만 갱신하면 된다. */
(function () {
  'use strict';
  if (window.__PAN24_ARTPRINT_640__) return;
  window.__PAN24_ARTPRINT_640__ = true;
  try {
    var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (path !== '/85') return;
  } catch (e) { return; }

  /* 스프라이트(1700×1840 · 5열×4줄 · 셀 320×420 · 배경 #F3F0E9)
     · artprint640/ — 이번 1차 7종(지중해·보트·시골·내추럴·보헤미안·오언존스·호쿠사이) · 이 커밋 SHA 고정
     · artprint500/ — 500점 때 올린 세잔·뭉크·몬드리안 3장 · 9fd11d9 고정 재사용(무변경) */
  var SPRITE_BASE_640 = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/';
  var SPRITE_BASE_500 = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/';
  var SPRITES = {
    "cezanne": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_cezanne.jpg",
    "munch": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_munch.jpg",
    "mondrian": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@9fd11d9c5510406e9e9ab92c8ce370013c3e973c/artprint500/clean_mondrian.jpg",
    "hokusai": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_hokusai.jpg",
    "mediterranean": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_mediterranean.jpg",
    "boats": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_boats.jpg",
    "countryside": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_countryside.jpg",
    "nature": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_nature.jpg",
    "bohemian": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_bohemian.jpg",
    "owenjones": "https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@1b5d14b38ee91ba602a7f76a85f78accf5afd457/artprint640/clean_owenjones.jpg"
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

  /* 추가할 컬렉션 10개 (각 20점) — 기존 스키마 그대로: key·ko·group·subgroup·eyebrow·works[{code,name,max,sizeKeys,wide,rect}] */
  var NEW_CATS = [{"key":"cezanne","ko":"폴 세잔","group":"classic","subgroup":"인상주의·색채","eyebrow":"PAN24 ART PRINT · PAUL CEZANNE","works":[{"code":"CEZ-001","name":"사과가 있는 정물","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,101,320,257]},{"code":"CEZ-002","name":"몽생빅투아르 (가르단 부근)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,113,320,233]},{"code":"CEZ-003","name":"마르세유만 (레스타크에서)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,113,320,233]},{"code":"CEZ-004","name":"밀짚모자를 쓴 자화상","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,36,320,387]},{"code":"CEZ-005","name":"벨뷔의 비둘기 집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,124,320,211]},{"code":"CEZ-006","name":"몽생빅투아르","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,561,320,258]},{"code":"CEZ-007","name":"체리와 복숭아가 있는 정물","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,559,320,262]},{"code":"CEZ-008","name":"사과와 배가 있는 정물","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,569,320,242]},{"code":"CEZ-009","name":"포플러","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,563,320,254]},{"code":"CEZ-010","name":"굽은 길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,491,320,398]},{"code":"CEZ-011","name":"탁자에 기댄 젊은 이탈리아 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,948,320,403]},{"code":"CEZ-012","name":"페퍼민트 병","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1021,320,257]},{"code":"CEZ-013","name":"가르단","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,950,320,400]},{"code":"CEZ-014","name":"강가의 시골집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,950,320,399]},{"code":"CEZ-015","name":"엑상프로방스 근처의 버려진 집","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1024,320,251]},{"code":"CEZ-016","name":"마른강 둑","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1483,320,253]},{"code":"CEZ-017","name":"몽제룰의 굽은 길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1409,320,401]},{"code":"CEZ-018","name":"바위산의 숲길","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1478,320,264]},{"code":"CEZ-019","name":"할리퀸","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1055,1400,270,420]},{"code":"CEZ-020","name":"제라늄","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,1427,320,366]}]},{"key":"munch","ko":"에드바르 뭉크","group":"classic","subgroup":"황금·표현주의","eyebrow":"PAN24 ART PRINT · EDVARD MUNCH","works":[{"code":"MN-001","name":"절규","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,20,315,420]},{"code":"MN-002","name":"다리 위의 소녀들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,55,320,350]},{"code":"MN-003","name":"파도","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,40,320,380]},{"code":"MN-004","name":"해변의 젊은 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,20,320,419]},{"code":"MN-005","name":"베이어란의 꽃밭","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1392,20,276,420]},{"code":"MN-006","name":"크라게뢰의 겨울","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,500,320,380]},{"code":"MN-007","name":"양배추밭","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,570,320,240]},{"code":"MN-008","name":"흐비트스텐의 풍경","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[709,480,281,420]},{"code":"MN-009","name":"운하 옆 나무들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,489,320,402]},{"code":"MN-010","name":"정원의 두 여인","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,490,320,400]},{"code":"MN-011","name":"라파예트 거리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,947,320,406]},{"code":"MN-012","name":"달빛 속의 자화상","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[383,940,254,420]},{"code":"MN-013","name":"프리드리히 니체","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,949,320,402]},{"code":"MN-014","name":"눈 속의 마차와 세인트버나드","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1019,320,261]},{"code":"MN-015","name":"공원의 밀회","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,988,320,324]},{"code":"MN-016","name":"과일을 거두는 여인들","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[30,1400,280,420]},{"code":"MN-017","name":"물가에 기댄 여인의 머리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1422,320,375]},{"code":"MN-018","name":"맞부딪힌 두 머리 (입맞춤)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1488,320,244]},{"code":"MN-019","name":"다리 위의 소녀들 (1918)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1418,320,384]},{"code":"MN-020","name":"무제 4 (모자를 쓴 인물)","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1390,1400,280,420]}]},{"key":"mondrian","ko":"피트 몬드리안","group":"classic","subgroup":"모던·추상 클래식","eyebrow":"PAN24 ART PRINT · PIET MONDRIAN","works":[{"code":"MDR-001","name":"빨강·노랑·파랑의 구성","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,70,320,320]},{"code":"MDR-002","name":"파랑·빨강·노랑·검정의 구성","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,92,320,275]},{"code":"MDR-003","name":"격자 구성 1","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[718,20,264,420]},{"code":"MDR-004","name":"브로드웨이 부기우기","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,69,320,321]},{"code":"MDR-005","name":"빨강과 흰색의 구성 (Nom 1)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,70,320,320]},{"code":"MDR-006","name":"구성 1번 — 그레이·레드","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,525,320,330]},{"code":"MDR-007","name":"파랑과 빨강의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,491,320,397]},{"code":"MDR-008","name":"구성 (노랑 띠와 원색 포인트)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,530,320,320]},{"code":"MDR-009","name":"타블로 2번 · 구성 7번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,546,320,287]},{"code":"MDR-010","name":"구성 (컬러 모자이크)","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1400,480,260,420]},{"code":"MDR-011","name":"흰색·빨강·노랑의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,944,320,411]},{"code":"MDR-012","name":"회색 선이 있는 밝은 색의 구성","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,989,320,321]},{"code":"MDR-013","name":"뉴욕 시티 I","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,990,320,320]},{"code":"MDR-014","name":"빨강·노랑·파랑·검정의 구성 (세로)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1040,940,300,420]},{"code":"MDR-015","name":"빨강·파랑·노랑의 구성 (대형 레드)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,990,320,320]},{"code":"MDR-016","name":"빨강·노랑·파랑·검정의 구성 (가로)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1503,320,213]},{"code":"MDR-017","name":"파랑·빨강·노랑의 구성 (화이트 필드)","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1482,320,256]},{"code":"MDR-018","name":"구성 8번","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[724,1400,252,420]},{"code":"MDR-019","name":"붉은 글라디올러스","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1052,1400,276,420]},{"code":"MDR-020","name":"사과나무 (점묘 버전)","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1489,320,242]}]},{"key":"hokusai","ko":"호쿠사이 우키요에","group":"classic","subgroup":"우키요에·동양 고전","eyebrow":"PAN24 ART PRINT · HOKUSAI","works":[{"code":"HOK-001","name":"매화 가지와 참새","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,115,320,229]},{"code":"HOK-002","name":"벚꽃 핑크 풍경","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[350,123,320,213]},{"code":"HOK-003","name":"검은 구름과 후지","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[690,75,320,310]},{"code":"HOK-004","name":"푸른 후지 문양","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,123,320,213]},{"code":"HOK-005","name":"노란 조롱박","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1370,116,320,228]},{"code":"HOK-006","name":"가나가와 해변의 큰 파도","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,581,320,218]},{"code":"HOK-007","name":"폭포와 여행자들","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,582,320,215]},{"code":"HOK-008","name":"큰 나무 아래 후지","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,582,320,216]},{"code":"HOK-009","name":"범선과 후지","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,581,320,218]},{"code":"HOK-010","name":"흰 매화","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,581,320,218]},{"code":"HOK-011","name":"푸른 꽃 넝쿨","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[30,940,280,420]},{"code":"HOK-012","name":"주황 난초","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1039,320,222]},{"code":"HOK-013","name":"나팔꽃","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,1040,320,219]},{"code":"HOK-014","name":"잉어 두 마리","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1015,320,270]},{"code":"HOK-015","name":"수탉과 꽃","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1370,1043,320,213]},{"code":"HOK-016","name":"분홍 꽃 가지","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1410,320,400]},{"code":"HOK-017","name":"매화와 참새들","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[352,1400,316,420]},{"code":"HOK-018","name":"폭포와 붉은 다리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[709,1400,282,420]},{"code":"HOK-019","name":"물떼새와 파도 문양","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[1030,1501,320,218]},{"code":"HOK-020","name":"푸른 후지와 학","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1503,320,214]}]},{"key":"mediterranean","ko":"지중해 풍경","group":"landscape","subgroup":"지중해·휴양","eyebrow":"PAN24 ART PRINT · MEDITERRANEAN","works":[{"code":"MED-001","name":"덩굴 덮인 초록 대문","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[20,20,300,420]},{"code":"MED-002","name":"흰 꽃과 배 정물","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,115,320,229]},{"code":"MED-003","name":"언덕 마을 파노라마","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,115,320,229]},{"code":"MED-004","name":"계단 위 오커 탑","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1040,20,300,420]},{"code":"MED-005","name":"붉은 담장 골목길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,115,320,229]},{"code":"MED-006","name":"테라코타 저택 정원","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,575,320,229]},{"code":"MED-007","name":"꽃 정원 테라스","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,575,320,229]},{"code":"MED-008","name":"발코니에서 본 지중해","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[700,480,300,420]},{"code":"MED-009","name":"그늘진 안뜰","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,575,320,229]},{"code":"MED-010","name":"레몬 화분과 바다","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1380,480,300,420]},{"code":"MED-011","name":"야자수 테라스","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1035,320,229]},{"code":"MED-012","name":"둥근 탑 골목","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[360,940,300,420]},{"code":"MED-013","name":"흰 집 아치 문","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,1035,320,229]},{"code":"MED-014","name":"해안 마을과 야자수","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1035,320,229]},{"code":"MED-015","name":"레몬 나무와 해안 마을","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,1035,320,229]},{"code":"MED-016","name":"꽃 피운 발코니","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1495,320,229]},{"code":"MED-017","name":"계단 정원의 항구 마을","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[360,1400,300,420]},{"code":"MED-018","name":"오후의 작은 항구","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,1495,320,229]},{"code":"MED-019","name":"돛단배 부두","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1495,320,229]},{"code":"MED-020","name":"창가의 레몬 바구니","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,1495,320,229]}]},{"key":"boats","ko":"보트·하버","group":"landscape","subgroup":"보트·하버","eyebrow":"PAN24 ART PRINT · BOATS","works":[{"code":"BOT-001","name":"안개 일출의 돛단배","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,120,320,219]},{"code":"BOT-002","name":"노을 속 붉은 돛단배들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,121,320,217]},{"code":"BOT-003","name":"분홍 수평선의 돛단배","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,118,320,224]},{"code":"BOT-004","name":"안개 낀 회색 바다의 돛단배","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1030,139,320,182]},{"code":"BOT-005","name":"청록 바다 위 삼색 돛단배","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,126,320,208]},{"code":"BOT-006","name":"노을 지는 하늘 아래 붉은 보트","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,586,320,208]},{"code":"BOT-007","name":"핑크 하늘의 돛단배","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,586,320,208]},{"code":"BOT-008","name":"고요한 물가의 목조 보트","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[710,480,280,420]},{"code":"BOT-009","name":"에메랄드 만의 보트와 마을","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1042,480,296,420]},{"code":"BOT-010","name":"유럽 항구의 정박 보트들","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[1390,480,280,420]},{"code":"BOT-011","name":"글로스터 앞바다의 범선","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[10,1037,320,226]},{"code":"BOT-012","name":"황금 항구의 붉은 보트","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1017,320,265]},{"code":"BOT-013","name":"형형색색 정박 보트들의 반영","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1013,320,273]},{"code":"BOT-014","name":"노을 항구의 어선 실루엣","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1027,320,246]},{"code":"BOT-015","name":"붉은 노을 물결 위 푸른 보트","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[1370,1027,320,246]},{"code":"BOT-016","name":"노을 바다의 작은 보트","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[13,1400,313,420]},{"code":"BOT-017","name":"잔잔한 만의 돛단배들","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,1494,320,232]},{"code":"BOT-018","name":"푸른 파도를 가르는 범선","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[694,1400,312,420]},{"code":"BOT-019","name":"형형색색 요트와 반영","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1496,320,227]},{"code":"BOT-020","name":"노을 아래 돛단배 두 척","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1477,320,265]}]},{"key":"countryside","ko":"시골·유럽 풍경","group":"landscape","subgroup":"시골·유럽 풍경","eyebrow":"PAN24 ART PRINT · COUNTRYSIDE","works":[{"code":"CTY-001","name":"풍차와 오솔길","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,20,300,420]},{"code":"CTY-002","name":"황금 들판과 오두막 마을","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,115,320,229]},{"code":"CTY-003","name":"강가 오두막과 가을 나무","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,115,320,229]},{"code":"CTY-004","name":"강둑 오솔길의 저녁","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,115,320,229]},{"code":"CTY-005","name":"흰 집들과 돌다리","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,115,320,229]},{"code":"CTY-006","name":"안개 낀 고성과 호수","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,575,320,229]},{"code":"CTY-007","name":"안개 목초지의 양 떼","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[350,575,320,229]},{"code":"CTY-008","name":"흰 장미 정물","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,575,320,229]},{"code":"CTY-009","name":"숲속 물레방아","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,575,320,229]},{"code":"CTY-010","name":"비 온 뒤 돌다리 마을","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,575,320,229]},{"code":"CTY-011","name":"흰 작약 정물","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[20,940,300,420]},{"code":"CTY-012","name":"자작나무 길과 마을","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,940,300,420]},{"code":"CTY-013","name":"초원의 검은 말","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1035,320,229]},{"code":"CTY-014","name":"골든 리트리버 초상","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1040,940,300,420]},{"code":"CTY-015","name":"달리는 흰 말","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1035,320,229]},{"code":"CTY-016","name":"숲속의 고딕 성","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[10,1495,320,229]},{"code":"CTY-017","name":"초원과 호수, 저녁 노을","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1495,320,229]},{"code":"CTY-018","name":"장미를 맡는 여인","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[700,1400,300,420]},{"code":"CTY-019","name":"호수 건너편 마을과 배","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1495,320,229]},{"code":"CTY-020","name":"들꽃 초원","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1495,320,229]}]},{"key":"nature","ko":"내추럴·숲","group":"landscape","subgroup":"내추럴·숲","eyebrow":"PAN24 ART PRINT · NATURE","works":[{"code":"NAT-001","name":"블루 자작나무 숲","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[30,20,280,420]},{"code":"NAT-002","name":"황금 나무와 해","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[392,20,235,420]},{"code":"NAT-003","name":"컬러풀 자작나무 숲","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[706,20,288,420]},{"code":"NAT-004","name":"황금 밀밭과 파스텔 하늘","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1050,20,280,420]},{"code":"NAT-005","name":"무지개빛 나무","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,22,320,416]},{"code":"NAT-006","name":"안개 낀 침엽수 숲","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,583,320,213]},{"code":"NAT-007","name":"보랏빛 노을 산맥","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,562,320,255]},{"code":"NAT-008","name":"가을 숲과 낙엽 카펫","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,584,320,212]},{"code":"NAT-009","name":"곰 클로즈업 초상","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,583,320,213]},{"code":"NAT-010","name":"사하라 황금 모래언덕","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,583,320,213]},{"code":"NAT-011","name":"안개 숲의 늑대","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[10,1045,320,209]},{"code":"NAT-012","name":"연못 위 아치 다리","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1043,320,213]},{"code":"NAT-013","name":"노을 호수 반영","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[690,1043,320,213]},{"code":"NAT-014","name":"햇살 드는 가을 숲길","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1030,1049,320,201]},{"code":"NAT-015","name":"붉은 단풍과 안개 아침","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1370,1043,320,213]},{"code":"NAT-016","name":"안개 호수의 나무들","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[10,1503,320,213]},{"code":"NAT-017","name":"말굽 협곡","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[350,1490,320,240]},{"code":"NAT-018","name":"안개 숲과 호수 반영","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[690,1417,320,386]},{"code":"NAT-019","name":"붉은 협곡과 계곡","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1030,1503,320,213]},{"code":"NAT-020","name":"그랜드 프리즈매틱 온천","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1370,1503,320,213]}]},{"key":"bohemian","ko":"보헤미안·플랜트","group":"modern","subgroup":"보헤미안·플랜트","eyebrow":"PAN24 ART PRINT · BOHEMIAN","works":[{"code":"BOH-001","name":"테라코타 화병의 검은 잎","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,20,315,420]},{"code":"BOH-002","name":"블랙 선버스트","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[360,20,300,420]},{"code":"BOH-003","name":"사막 선인장과 오렌지 해","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[700,20,300,420]},{"code":"BOH-004","name":"화이트 캣과 화분","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1041,20,297,420]},{"code":"BOH-005","name":"피치 배경 몬스테라 잎","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1372,20,315,420]},{"code":"BOH-006","name":"러스트 오렌지 추상 꽃","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,480,315,420]},{"code":"BOH-007","name":"파스텔 꽃다발","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[352,480,315,420]},{"code":"BOH-008","name":"오렌지 데이지와 그린 잎","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[692,480,315,420]},{"code":"BOH-009","name":"그레이 야자잎 콜라주","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1032,480,315,420]},{"code":"BOH-010","name":"틸·옐로 잎 콜라주","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1372,480,315,420]},{"code":"BOH-011","name":"그린·오렌지 야자잎","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,940,315,420]},{"code":"BOH-012","name":"몬스테라 그린·골드","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[352,940,315,420]},{"code":"BOH-013","name":"골드 선버스트 아치","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[692,940,315,420]},{"code":"BOH-014","name":"핑크 산과 해","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1032,940,315,420]},{"code":"BOH-015","name":"블랙 잎 실루엣","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1372,940,315,420]},{"code":"BOH-016","name":"골드 튤립","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[12,1400,315,420]},{"code":"BOH-017","name":"아치 라인과 레인보우","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[352,1400,315,420]},{"code":"BOH-018","name":"핑크 플로럴","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[692,1400,315,420]},{"code":"BOH-019","name":"틸·오렌지 몬스테라","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1032,1400,315,420]},{"code":"BOH-020","name":"핑크·그린 몬스테라","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1372,1400,315,420]}]},{"key":"owenjones","ko":"오언 존스 패턴","group":"modern","subgroup":"장식 패턴·오언 존스","eyebrow":"PAN24 ART PRINT · OWEN JONES","works":[{"code":"OJN-001","name":"그리스 문양 6번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[28,20,283,420]},{"code":"OJN-002","name":"자연의 잎 1번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[369,20,282,420]},{"code":"OJN-003","name":"자연의 잎 4번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[707,20,285,420]},{"code":"OJN-004","name":"자연의 잎 7번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1049,20,282,420]},{"code":"OJN-005","name":"중세 문양 5번","max":"A0 (84×118.9cm) · 120dpi","sizeKeys":["A2","A1","50x70","A0"],"wide":false,"rect":[1392,20,276,420]},{"code":"OJN-006","name":"들꽃 보태니컬 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[29,480,281,420]},{"code":"OJN-007","name":"레드·블루 아라베스크 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[365,480,289,420]},{"code":"OJN-008","name":"플로럴 패널 모음 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[711,480,278,420]},{"code":"OJN-009","name":"이집트 꽃 캐피털 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1052,480,275,420]},{"code":"OJN-010","name":"이집트·페르시아 장식 패널 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1392,480,275,420]},{"code":"OJN-011","name":"이집트 컬러 밴드 문양 도판","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[10,946,320,408]},{"code":"OJN-012","name":"기하 타일 문양 도판","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[350,945,320,410]},{"code":"OJN-013","name":"이슬람 기하 별문양 도판","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[690,975,320,350]},{"code":"OJN-014","name":"타일 패턴 그리드 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1054,940,271,420]},{"code":"OJN-015","name":"블루·골드 아라베스크 타일 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1389,940,281,420]},{"code":"OJN-016","name":"르네상스 원형 모자이크 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[28,1400,284,420]},{"code":"OJN-017","name":"레드·그린 다마스크 패널 도판","max":"50×70cm · A2","sizeKeys":["A2","50x70"],"wide":false,"rect":[350,1407,320,405]},{"code":"OJN-018","name":"장식 밴드 스트립 도판","max":"A2 (42×59.4cm) · 120dpi","sizeKeys":["A2"],"wide":false,"rect":[690,1441,320,338]},{"code":"OJN-019","name":"컬러 기하 밴드 문양 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1050,1400,279,420]},{"code":"OJN-020","name":"페르시아 블루 타일 모자이크 도판","max":"A1 (59.4×84cm) · 120dpi","sizeKeys":["A2","A1","50x70"],"wide":false,"rect":[1389,1400,282,420]}]}];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function findCat(cats, key) { for (var i = 0; i < cats.length; i++) if (cats[i].key === key) return cats[i]; return null; }
  function logErr(e) { try { console.error('[pan24-artprint-640]', e); } catch (_) {} }

  /* ── 2027-01-02 대표님 추가 지시 (같은 <style id="pan24-640-pc-nav-tight"> 1블록) ──
     1) PC(≥1024px) 우측 카테고리 사이드바 세로 행간·패딩만 살짝 축소 — "pc버전 카테고리 세로행간으루조금 줄여도 될듯"
        · 글씨 크기(font-size 14px)는 그대로(노안 가독성) · 세로 패딩·행간·간격만 줄임
        · 모바일 바텀시트(.p24g-sheet__*)·터치 타깃은 건드리지 않는다(@media (min-width:1024px) 한정)
     2) 규격 선택 칩의 '해상도 주의' 배지 숨김 — "해상도 주의 배지 삭제" / "권장사이즈만 표기"
        · .size__warn 은 와이드 작품의 '주문제작' 배지와 같은 클래스라, 텍스트가 '해상도 주의'인 것만 p24g-dpi-badge-off 로 숨긴다
     3) 하단 주황 경고문 #size-warn 숨김 · #art-max(권장 최대 A1 …)는 그대로 유지 */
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
    if (!document.getElementById('pan24-640-pc-nav-tight')) {
      var st = document.createElement('style');
      st.id = 'pan24-640-pc-nav-tight';
      st.textContent = UI_PATCH_CSS;
      (document.body || document.head || document.documentElement).appendChild(st);
    }
    var box = document.getElementById('size-chips');
    if (box) {
      markDpiBadges();
      if (!window.__PAN24_ARTPRINT_640_CHIPS_OBS__ && typeof MutationObserver !== 'undefined') {
        window.__PAN24_ARTPRINT_640_CHIPS_OBS__ = true;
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
    if (window.__PAN24_ARTPRINT_640_OBS__) return;
    if (typeof MutationObserver === 'undefined') return;
    window.__PAN24_ARTPRINT_640_OBS__ = true;
    var mo = new MutationObserver(function () { fixCollectionTexts(api); });
    var ids = ['crumbs', 'hero-eyebrow'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) mo.observe(el, { childList: true, characterData: true, subtree: true });
    }
  }

  function wrapRenderNav(api, cats) {
    if (!api.renderNav || api.renderNav.__p24_640) return;
    var orig = api.renderNav;
    var wrapped = function () {
      var r = orig.apply(api, arguments);
      try { relabelNav(cats); } catch (e) { logErr(e); }
      return r;
    };
    wrapped.__p24_640 = true;
    api.renderNav = wrapped;
  }

  function apply(api) {
    if (!api || !Array.isArray(api.cats) || !api.clean || typeof api.renderNav !== 'function' || typeof api.renderCollection !== 'function') return false;
    installUiPatch();
    var cats = api.cats;
    var i, j;

    /* 이미 적용됐으면(새 컬렉션이 모두 있으면) 아무 것도 하지 않는다 */
    var missing = 0;
    for (i = 0; i < NEW_CATS.length; i++) { if (!findCat(cats, NEW_CATS[i].key)) missing++; }
    if (missing === 0) return true;

    /* 1) clean 스프라이트 등록 — file 에 절대 URL 을 넣으면 p24CdnUrl_() 가 그대로 사용(ASSET_MAP 미등록 파일은 ASSET+file) */
    for (i = 0; i < NEW_CATS.length; i++) {
      var k = NEW_CATS[i].key;
      if (SPRITES[k]) api.clean[k] = { file: SPRITES[k], w: 1700, h: 1840 };
    }

    /* 2) CATS 재배열: 그룹 순서(명화·클래식 → 풍경·공간 → 모던·트렌디)대로 기존 컬렉션 뒤에 새 컬렉션을 붙인다.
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

    /* 3) 정적 표기 갱신 (22개→32개 · 440점→640점) */
    $$('.colsel.colsel--total').forEach(function (el) { el.innerHTML = '컬렉션 ' + cats.length + '개 · <b>총 ' + total + '점</b>'; });
    $$('.p24g-sheet__meta').forEach(function (el) { el.textContent = cats.length + '개 · 총 ' + total + '점'; });
    $$('.p24g-mobbar__guide').forEach(function (el) { el.textContent = '컬렉션 ' + cats.length + '개 · 옆으로 밀어 더 보기 →'; });
    $$('.p24g-allbtn').forEach(function (el) { el.setAttribute('aria-label', '명화 컬렉션 ' + cats.length + '개 한눈에 보기'); });

    /* 4) 숨김 #col-select optgroup 도 3그룹으로 동기화 */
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

    /* 5) 내비게이션(사이드바·알약·바텀시트) + 현재 컬렉션 화면 다시 그리기 */
    wrapRenderNav(api, cats);
    api.renderNav();
    api.renderCollection(false);
    try { if (typeof api.syncNav === 'function') api.syncNav(false); } catch (e3) {}
    installTextObserver(api);
    fixCollectionTexts(api);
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
  hook();
})();
