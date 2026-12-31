/* PAN24 Product Detail Route Loader (v19.36 - 20261231c: 자체 푸터(#pan24-foot-v18) 유틸 링크 행에 「전시 일정」(/exhibitions) 1개 추가(오시는 길 · 회사소개 · 작품 보증서 발급 · 전시 일정 · 이용약관 · 개인정보처리방침) · v19.35 - 20261231b: 홈 #customer 4번째 칸 Instagram 6컷 그리드 → 「1월 주요 전시 일정」 5줄 목록(지역·무료/유료 배지 · 공식 안내 링크) + 하단 링크(더보기 → 네이버 블로그 224537961167 · 작품 보증서 /coa · 인스타그램 한 줄) · PAN24_EXHIBITIONS 데이터 분리(매달 배열만 교체) · 중고딕 500 · v19.34 - 20261231a: 자체 푸터(#pan24-foot-v18) 유틸 링크 행에 「작품 보증서 발급」(/coa) 1개 추가(오시는 길 · 회사소개 · 작품 보증서 발급 · 이용약관 · 개인정보처리방침) · v19.33 - 20261230d: 홈 #best ↔ #artprint 위쪽 간격 축소 — #best padding-bottom PC 34.56→18px·모바일 12→10px, #artprint padding-top PC 26→12px·모바일 10→6px만 조정(다른 섹션·하단 패딩 무접촉) · v19.32 - 20261230c: 상세 7종 공통 「한 점 한 점, 직접 검수해 보냅니다」 섹션(#p24d-craft) 위치를 상품 구성을 보여 주는 섹션 바로 아래로 이동 (알루미늄·우드·무테캔버스·오픈개폐형 = 재질·구성 아래 · 학회포스터 = 소프트천 아래 · 출력/보드/X배너/브로마이드 = X배너 아래 · 아크릴 = 추천 공간 바로 위) · 홈 #guides(액자 가이드)에서 섹션 부제(.sec__lead)·카드 설명글(.guide__d) 숨김(모달 #guideModal 무관) · v19.31 - 2026-12-30b: 상세 7종 공통 — ① 중립 공통 「한 점 한 점, 직접 검수해 보냅니다」 섹션(#p24d-craft, 사진 3장)을 #p24d-detail 맨 아래(구매평·Q&A 위)에 삽입 ② 상단 고정(sticky) 1줄 꼭지 바로가기 바(#p24d-toc — h2 자동 스캔 · 짧은 라벨 · 스크롤 스파이 · 헤더·탭바 실측 top · 부드러운 이동) · 홈 #about 에서 「한 점 한 점, 직접 검수」 본문·사진(.split__top·.split__media) 숨기고 「판24 제작 스토리」 카드만 남김 · v19.30 - 2026-12-30a: 홈 WebP 전환(화면 표시 26장 — 정적 20 + #about 제작 스토리 2 + #spaces 새 공간 4, 반 고흐 표준 q82) · #spaces 새 공간 연출 4장(01 거실 해바라기·02 매장·식당 서예·03 로비 연혁 보드·04 오피스·회의실 세계지도, 1280×800 16:10) + 문구·팔레트·alt 교체 · .space__media img object-position center center · v19.28 - 2026-12-29e: 홈 #collections 제목 라벨 → 글씨칸만 딱 감싸는 얇은 왼쪽 정렬 네모 블랙 라벨(width:fit-content · PC 14px/약 26px · 모바일 12.5px/약 24px · 강제 높이 없음) · v19.27 - 2026-12-29d: 홈 #collections 중복 버튼(.col__cta) 제거 + h3.col__title 슬림 블랙 박스 링크 전환(PC·모바일) + PC(≥800px) 히어로 제목→설명→버튼 세로 배치 + PC #boards-top↔#spaces 간격 38% 축소 + PC #boards-top 3단 게시판 행 높이 43px(작업현황 기준) 통일) · v19.26 - 2026-12-29c: 홈 메인 3단 게시판(#boards-top: 질문/견적과 답변·작업현황·네이버페이 리뷰) 스킨 통일 — v19.24 게시판 스킨(/51·/52·/67)과 같은 중고딕 500 톤·콤팩트 행·pill 상태 배지·선명한 별점, 홈 전용 스타일 주입) · v19.25 - 2026-12-29b: /59 회사소개 · /54 오시는 길 확정 시안 라이브 반영(경로 스코프 전용 · 아임웹 헤더/푸터 유지 · 본문만 교체 · 지도 클릭→네이버 길찾기 · 주소 복사) + 모바일 홈 마퀴 3번째↔4번째 구분점 복구 · v19.24 - 2026-12-29a: 게시판 5곳(/51·/52·/67·/64·/66) 스킨 통일(중고딕 500 톤·검정 형광펜 제목 제거·필 탭·검색바·콤팩트 행·상태 배지·리뷰 별점 보정·포트폴리오 카드·페이지네이션) + 홈 게시판 자동연동 fetch 지연(IntersectionObserver 500px)·sessionStorage 5분 캐시 + 중복 Pretendard 제거(vendor-cdn 기본만, 없을 때만 jsDelivr 폴백) + 모바일 로고 헤더 46px(54→46, PC 무변동) + 홈 모바일 마퀴 PC 5문구 그대로 가로 흐름(28초/1바퀴, 2벌 복제) · v19.23 - 2026-12-28k: 브로마이드 4종 1·4·2·3 · 모바일 2.5장 · v19.22 - 2026-12-28j: 홈 #about 「판24 제작 스토리」 모바일(≤768px) 「고객님,」 가로 위치 복구(v19.20대로 사진 바로 오른쪽 칼럼·'판24 제작 스토리' 배지 아래) + 세로 위치만 아래로 내림(배지 상단 정렬·제목 사진 아랫선 정렬·본문 8px 아래 · PC ≥769px 1px 무변동) · v19.21 - 2026-12-28i: 홈 #about 「판24 제작 스토리」 모바일(≤768px) 「고객님,」 제목을 상단 행에서 아래 본문 블록 맨 위로 이동(상단 행 = 102×72 썸네일 + '판24 제작 스토리' 배지 세로 중앙 정렬 · PC ≥769px 1px 무변동) + 브로마이드(84·74·85) tight 크롭 이미지 5종(블루·선셋·레드·와이드·볼체인) 교체 · 4종 가로 1줄 실비율(--ar)·여백 0·같은 높이 · 모바일 고정 높이 210px 스와이프 · v19.20 - 2026-12-28h: 학회포스터(/47)·브로마이드(84·74·85) 이미지 교체(맑고 밝은 톤 보정 · 4종 가로 1줄 · 볼체인 디테일 인셋) + 홈 #about 「판24 제작 스토리」 PC 3열(좌 대표님 사진 · 본문 · 우 플로터 사진) · PC 문구 확대(배지 13·제목 22·본문 14.5px) · 각주 제거 · v19.19 - 2026-12-28g: 홈 #about 체크리스트에 4번째(순서상 3번째) 항목 '고해상도 피그먼트 출력' 삽입('완전 조립 포장' 바로 위·기존과 동일한 li>b+span 구조) + 「판24 제작 스토리」 카드 대표님 확정 문구(제목 '고객님,'·본문 2문단) 및 슬림형 리뉴얼(PC 사진 176×112 좌측·세로 중앙 정렬·padding 14px 20px · 모바일 상단 썸네일 102×72 + 배지·제목 헤더 행 + 아래 본문) · v19.18 - 2026-12-28f: #about 첫 문단 조사 중복 정리('프레임에 담기 전, 대형 피그먼트 장비에서…') + 알루미늄·우드·출력/보드·무테캔버스 4종 상세에 대형 피그먼트 장비·엡손 정품 울트라크롬 잉크 문구 보강(알루미늄·우드·출력/보드 인화지 항목은 국내산 정품 인화지까지, 무테캔버스는 캔버스 원단이라 미포함) · v19.17 - 2026-12-28e: 홈 #about 「판24 제작 스토리」 가로 카드 + 첫 문단 엡손 울트라크롬·국내산 정품 인화지 문구 보강 (initAboutMakerStory, 메인 전용) · v19.15 - 2026-12-28b: 홈 3단 게시판(.board--qa ← /51 · .board--work ← /52 · .board--rv ← /67) + 하단 Instagram(.cs__iggrid ← /64 위젯 최신 6컷, #portfolio 와 /64 응답 1회 재사용) 자동 연동 · v19.14 - 2026-12-28a: 홈 #portfolio .pf-grid → /64 게시판 최신 15건 자동 연동(syncPortfolioFromBoard) · v19.13 - 2026-12-27f: 디아섹 유광·무광 통합(idx44) — 옛 무광 idx=45 → /44/?idx=44&p24_surface=matte 리다이렉트 · pan24-acrylic 라우트 [44]) */
(function(){
  var html = document.documentElement;
  /* ===== [V194] v19.4 자투리 16건 — Header Code 를 건드리지 않고 로더가 늦게(파싱 끝난 뒤 head 끝에) 주입하는 CSS =====
     · 삼선(≡) 부제 PAJU 제거 · PC/모바일 삼선 메뉴 순서(아트프린트 3번째) · 닫기 × 44×44 정중앙 · PC 헤더 우측 회원·장바구니 아이콘
     · 배경톤 한 톤 더 연하게(#FFFFFF ↔ #FCFBF8) · #customer 하단 여백 · 푸터 톤 완화 */
  var PAN24_V194_CSS = [
    "#pc_slide_menu_wrap .pc_slide_menu_title a::after{content:'맞춤 액자 공방' !important;}",
    "#pc_slide_menu_wrap .pc-navbar-toggle{color:#3F3A32;position:absolute!important;top:10px!important;right:10px!important;margin:0!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:18px!important;line-height:1!important;z-index:60!important;border:0!important;background:transparent!important;border-radius:50%;}",
    "#pc_slide_menu_wrap .pc-navbar-toggle i{display:block!important;width:18px;height:18px;line-height:18px;font-size:18px;margin:0;padding:0;}",
    "#pc_slide_menu_wrap .viewport-nav.pc{display:flex!important;flex-direction:column!important;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01{order:50;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m202105071de80ec764586\"]{order:1;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905275ceb2b958d1dc\"]{order:2;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m2026122525c46ea4e6c72\"]{order:3;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce75417e36af\"]{order:4;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce7544c20121\"]{order:5;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce7545b026c4\"]{order:6;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce754a701123\"]{order:7;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce754b993db0\"]{order:8;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce755157b3ca\"]{order:9;}",
    "#pc_slide_menu_wrap .viewport-nav.pc > li.depth-01[data-code=\"m201905245ce7557fd2a37\"]{order:10;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile{display:flex!important;flex-direction:column!important;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > .profile-area{order:0;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01{order:50;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m202105071de80ec764586\"]{order:1;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905275ceb2b958d1dc\"]{order:2;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m2026122525c46ea4e6c72\"]{order:3;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce75417e36af\"]{order:4;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce7544c20121\"]{order:5;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce7545b026c4\"]{order:6;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce754a701123\"]{order:7;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce754b993db0\"]{order:8;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce755157b3ca\"]{order:9;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m201905245ce7557fd2a37\"]{order:10;}",
    "#mobile_slide_menu_wrap .slide-close{display:flex!important;align-items:center!important;justify-content:center!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;padding:0!important;margin:0!important;top:10px!important;right:10px!important;line-height:1!important;border:0!important;background:transparent!important;z-index:1200!important;box-sizing:border-box!important;}",
    "#mobile_slide_menu_wrap .slide-close i{display:block!important;width:18px;height:18px;line-height:18px;font-size:18px;margin:0;padding:0;}",
    "#mobile_slide_menu_wrap .viewport-nav.mobile > li.depth-01[data-code=\"m2026122525c46ea4e6c72\"]{margin-bottom:0 !important;}",
    /* [V196] M3: 히어로 밑 띠(마퀴) 모바일 1줄 고정 — 360/384px 에서 줄바꿈 0 (3개 문구 그대로, 글씨 11px · 구분점 간격 축소) */
    "@media (max-width:480px){#p24m-root .marquee{padding:9px 0 !important;}#p24m-root .marquee__track{justify-content:center !important;}#p24m-root .marquee__list{flex-wrap:nowrap !important;row-gap:0 !important;white-space:nowrap !important;font-size:12.5px !important;font-weight:500 !important;letter-spacing:.03em !important;padding:0 6px !important;text-align:center;}#p24m-root .marquee__list li{flex:0 1 auto !important;min-width:0 !important;white-space:nowrap !important;}#p24m-root .marquee__list li:nth-child(4),#p24m-root .marquee__list li:nth-child(5){display:none !important;}#p24m-root .marquee__list li::after{margin:0 9px !important;width:3px !important;height:3px !important;}#p24m-root .marquee__list li:nth-child(2)::after{display:block !important;}#p24m-root .marquee__list li:nth-child(3)::after{display:none !important;}}",
    "#pan24-hdr-icons{display:none;}",
    "@media (min-width:992px){#doz_header_wrap #s201905235ce5ecb8dc681 .inline-col-group-right .inline-col #pan24-hdr-icons{display:inline-flex!important;align-items:center!important;gap:0!important;margin-left:12px!important;padding-left:10px!important;border-left:1px solid #ECE7DC!important;height:22px!important;flex:0 0 auto!important;}#pan24-hdr-icons .pan24-hdr-ic{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:44px!important;height:44px!important;color:#2C2925!important;text-decoration:none!important;border-radius:50%;flex:0 0 auto;}#pan24-hdr-icons .pan24-hdr-ic:hover{color:#18181B!important;background:#F6F4EF!important;}#pan24-hdr-icons svg{display:block;width:21px;height:21px;}}",
    /* [V196] 8번: 베스트 셀러 밑 #boards-top(질문/견적답변·네이버페이 리뷰) 추가 → 섹션 배경 #FFFFFF ↔ #FCFBF8 교차 재정렬 */
    /* [V197] #community(작업현황 단독) 제거 → #boards-top 3열로 합침. 배경 교차: spaces #FFF · best #FCFBF8 · boards-top #FFF · artprint #FCFBF8 · collections #FFF · portfolio #FCFBF8 · reviews #FFF · about #FCFBF8 · guides #FFF · customer #FCFBF8 */
    "#p24m-root #boards-top{background:#FFFFFF !important;padding-top:calc(clamp(10px,1.1vw,15px) + 1px + clamp(10px,1.1vw,14px)) !important;}",
    "#p24m-root #best,#p24m-root #artprint,#p24m-root #portfolio,#p24m-root #about,#p24m-root #customer{background:#FCFBF8 !important;}",
    "#p24m-root #spaces,#p24m-root #boards-top,#p24m-root #collections,#p24m-root #reviews,#p24m-root #guides{background:#FFFFFF !important;}",
    "#p24m-root #customer{padding-bottom:78px !important;}",
    "@media (max-width:899px){#p24m-root #customer{padding-bottom:52px !important;}}",
    /* [V1912] 2026-12-27: 모바일(<=719px) 전용 — 홈 섹션 간 세로 여백 축소. PC(>=720px)는 1px도 변경 없음.
       기존 모바일: 각 섹션 padding-bottom 24px + 다음 섹션 padding-top 21px = 45px (#artprint 상단 16px · #customer 상단 21px · #customer 하단 52px)
       변경: 섹션 pt/pb 12px → 섹션 사이 24px · #artprint pt 10px / pb 12px · #customer pt 12px / pb 32px */
    "@media (max-width:719px){#p24m-root section#collections,#p24m-root section#best,#p24m-root section#artprint,#p24m-root section#boards-top,#p24m-root section#spaces,#p24m-root section#portfolio,#p24m-root section#reviews,#p24m-root section#about,#p24m-root section#guides{padding-top:12px !important;padding-bottom:12px !important;}#p24m-root section#artprint{padding-top:10px !important;padding-bottom:12px !important;}#p24m-root section#customer{padding-top:12px !important;padding-bottom:32px !important;}}",
    "#pan24-foot-v18{background:#FAF9F6 !important;border-top:1px solid #ECE9E2 !important;}",
    "#pan24-foot-v18 .p24f__biz{border-top:1px solid #ECE9E2 !important;}",
    /* ===== [V195] 2026-12-27: 스크롤 시 상단 로고 + 카테고리 메뉴 고정 헤더 + 위젯 sticky 오프셋 ===== */
    "html.pan24-hdr-stuck #doz_header_wrap{margin-bottom:var(--pan24-hdr-comp,0px)!important;}",
    /* v19.11: 최상단 검은 유틸 띠(dc643)도 스크롤 시 함께 고정 — util(top 0, z 997) → 로고행(top var(--pan24-hdr-top)) → 카테고리행(menu-top) 3단 · 1000P 파란 말풍선 잘림 방지 overflow:visible */
    "html.pan24-hdr-stuck #doz_header_wrap #s201905235ce5ecb8dc643{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;margin:0!important;z-index:997!important;overflow:visible!important;}",
    "html.pan24-hdr-stuck #doz_header_wrap #s201905235ce5ecb8dc681{position:fixed!important;top:var(--pan24-hdr-top,0px)!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;margin:0!important;z-index:996!important;background:#FFFFFF!important;border-bottom:1px solid #EAE6DF!important;}",
    "html.pan24-hdr-stuck #doz_header_wrap #s201905235ce607c67b4b4{position:fixed!important;top:var(--pan24-hdr-menu-top,76px)!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;margin:0!important;z-index:995!important;background:#FFFFFF!important;border-bottom:1px solid #EAE6DF!important;}",
    "html.pan24-hdr-stuck #inline_header_mobile #s201905235ce5ecb8e4a50{position:fixed!important;top:var(--pan24-hdr-top,32px)!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;margin:0!important;z-index:996!important;background:#FFFFFF!important;border-bottom:1px solid #EAE6DF!important;}",
    "html.pan24-hdr-stuck #doz_header_wrap #s201905235ce5ecb8dc681>.section_bg_color,html.pan24-hdr-stuck #doz_header_wrap #s201905235ce607c67b4b4>.section_bg_color,html.pan24-hdr-stuck #inline_header_mobile #s201905235ce5ecb8e4a50>.section_bg_color{background-color:#FFFFFF!important;}",
    "html.pan24-hdr-stuck ._prod_detail_tab_fixed[style*=\"position: fixed\"]{top:var(--pan24-hdr-h,121px)!important;}",
    "html.p24-skin{--pan24-sticky-top:var(--pan24-hdr-h,121px)!important;}",
    "@media (min-width:1200px){html.p24-skin{--pan24-sticky-top:calc(var(--pan24-hdr-h,121px) / 1.12)!important;}}",
    "@media (max-width:991px){html.p24-skin{--pan24-sticky-top:var(--pan24-hdr-h,87px)!important;}}",
    "#p24m-root section[id],#p24m-root footer[id]{scroll-margin-top:calc(var(--pan24-hdr-h,121px) + 12px)!important;}",
    "html.pan24-hdr-on{scroll-padding-top:calc(var(--pan24-hdr-h,121px) + 12px);}"

    ,
    /* ===== [V196] 2026-12-27 (b): 모바일 v15 헤더(로그인 바·알약 카테고리·회원 아이콘) + 모바일 고정 헤더(검정 바 스크롤 아웃 → 로고+카테고리 고정) ===== */
    /* v19.11: 모바일 최상단 검정 바 — 다시 fixed(top 0 · z 997) 로 스크롤 따라 고정, 자리표시(#pan24-mob-topbar-space 32px)도 흐름 점유 복원 (p24mt__l·p24mt__tip 디자인 무변경) */
    "@media (max-width:991px){#pan24-mob-topbar{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:auto !important;z-index:997 !important;justify-content:space-between !important;height:32px !important;padding:0 12px !important;overflow:hidden !important;white-space:nowrap !important;}#pan24-mob-topbar-space{display:block !important;width:100% !important;height:32px !important;}}",
    "#pan24-mob-topbar .p24mt__l{display:flex !important;align-items:center !important;min-width:0 !important;white-space:nowrap !important;}",
    "#pan24-mob-topbar .p24mt__l a{display:inline-flex !important;align-items:center !important;height:32px !important;padding:0 1px !important;margin:0 !important;color:#E9E6E0 !important;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif !important;font-size:12px !important;font-weight:400 !important;line-height:1 !important;letter-spacing:0 !important;text-decoration:none !important;white-space:nowrap !important;background:transparent !important;border:0 !important;}",
    "#pan24-mob-topbar .p24mt__l a .text{color:#E9E6E0 !important;font-size:12px !important;line-height:1 !important;letter-spacing:0 !important;}",
    "#pan24-mob-topbar .p24mt__l a:hover .text,#pan24-mob-topbar .p24mt__l a:focus-visible .text{color:#FFFFFF !important;}",
    "#pan24-mob-topbar .p24mt__sep{display:inline-block !important;width:1px !important;height:10px !important;margin:0 7px !important;background:#6F6C69 !important;flex:0 0 auto !important;}",
    "#pan24-mob-topbar .p24mt__l .badge_wrap{display:inline-flex !important;align-items:center !important;margin-left:4px !important;position:static !important;}",
    "#pan24-mob-topbar .p24mt__l .badge{position:static !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;min-width:14px !important;height:14px !important;padding:0 3px !important;margin:0 !important;border-radius:999px !important;background:#8A8680 !important;color:#FFFFFF !important;font-size:10px !important;font-weight:700 !important;line-height:1 !important;transform:none !important;}",
    "#pan24-mob-topbar .p24mt__tip{display:inline-flex !important;align-items:center !important;flex:0 0 auto !important;height:20px !important;margin:0 0 0 8px !important;padding:0 8px !important;border-radius:999px !important;background:#00b8ff !important;color:#FFFFFF !important;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif !important;font-size:11px !important;font-weight:700 !important;letter-spacing:0 !important;line-height:1 !important;text-decoration:none !important;white-space:nowrap !important;box-shadow:0 1px 0 rgba(0,0,0,.28) !important;}",
    /* 모바일 로고 줄 우측 회원 아이콘 (v15: 회원 + 쇼핑백 + 검색) */
    "@media (max-width:991px){#inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-iccol{width:24px !important;vertical-align:top !important;}#inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-icwrap{display:inline-flex !important;align-items:center !important;justify-content:center !important;height:54px !important;line-height:1 !important;}#inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-ic{display:inline-flex !important;align-items:center !important;justify-content:center !important;width:24px !important;height:54px !important;color:#18181B !important;text-decoration:none !important;}#inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-ic svg{display:block !important;width:21px !important;height:21px !important;}}",
    /* M2: 모바일 카테고리 바 — v15 스타일 둥근 흰 알약 + 연한 웜 오프화이트(#F6F4EF) 배경 */
    "@media (max-width:991px){#mobile_carousel_menu{background:#F6F4EF !important;border-bottom:1px solid #E3DDD2 !important;box-shadow:none !important;padding:0 !important;margin:0 !important;}#mobile_carousel_menu>.inline-inside{padding:0 !important;max-width:none !important;width:100% !important;}#mobile_carousel_menu .mobile_carousel_nav{background:transparent !important;border:0 !important;box-shadow:none !important;height:auto !important;padding:8px 0 9px !important;margin:0 !important;}#mobile_carousel_menu .mobile_carousel_nav .mobile_nav_depth{background:transparent !important;border:0 !important;box-shadow:none !important;display:flex !important;align-items:center !important;gap:8px !important;padding:0 14px !important;white-space:nowrap !important;overflow-x:auto !important;overflow-y:hidden !important;-webkit-overflow-scrolling:touch !important;scrollbar-width:none !important;}#mobile_carousel_menu .mobile_carousel_nav .mobile_nav_depth::-webkit-scrollbar{display:none !important;}}",
    "@media (max-width:991px){#mobile_carousel_menu .nav-item{display:inline-flex !important;align-items:center !important;justify-content:center !important;flex:0 0 auto !important;height:34px !important;margin:0 !important;padding:0 14px !important;border-radius:999px !important;border:1px solid #DDD7CC !important;background:#FFFFFF !important;box-shadow:0 1px 2px rgba(24,24,27,.06) !important;box-sizing:border-box !important;vertical-align:middle !important;}#mobile_carousel_menu .nav-item:before{display:none !important;content:none !important;}#mobile_carousel_menu .nav-item>a{display:inline-flex !important;align-items:center !important;height:32px !important;line-height:32px !important;padding:0 !important;margin:0 !important;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif !important;font-size:13px !important;font-weight:600 !important;letter-spacing:-.01em !important;color:#2E2C27 !important;white-space:nowrap !important;background:transparent !important;border:0 !important;}#mobile_carousel_menu .nav-item>a .plain_name{color:#2E2C27 !important;font-size:13px !important;font-weight:600 !important;letter-spacing:-.01em !important;}#mobile_carousel_menu .nav-item.active{border-color:#18181B !important;background:#18181B !important;box-shadow:0 4px 10px -6px rgba(24,24,27,.5) !important;}#mobile_carousel_menu .nav-item.active>a,#mobile_carousel_menu .nav-item.active>a .plain_name{color:#FFFFFF !important;background:transparent !important;}#mobile_carousel_menu .nav-item.active>a{height:32px !important;line-height:32px !important;padding:0 !important;border:0 !important;}}",
    /* v19.11 모바일 고정 상태: 검은 상단 바(top 0) 아래 로고 행(top var(--pan24-hdr-top) = 32px 바 높이 - 1px) · 카테고리 바는 로고 행 바로 아래(1px 겹침 → 서브픽셀 틈 0) */
    "html.pan24-hdr-stuck #inline_header_mobile #s201905235ce5ecb8e4a50{top:var(--pan24-hdr-top, 31px) !important;}",
    "html.pan24-hdr-stuck #mobile_carousel_menu{position:fixed !important;top:var(--pan24-hdr-mobmenu-top,55px) !important;left:0 !important;right:0 !important;width:100% !important;max-width:none !important;margin:0 !important;z-index:995 !important;background:#F6F4EF !important;border-bottom:1px solid #E3DDD2 !important;box-shadow:0 1px 0 rgba(24,24,27,.04) !important;}",
    /* ===== [V197] 2026-12-27 (c): 모바일 상단 카테고리 순서(아트프린트 3번째) + 카테고리 바 없는 페이지에 알약 바 주입·고정 ===== */
    "@media (max-width:991px){#mobile_carousel_menu .mobile_nav_depth > .nav-item{order:50 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m202105071de80ec764586\"]{order:1 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905275ceb2b958d1dc\"]{order:2 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m2026122525c46ea4e6c72\"]{order:3 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce75417e36af\"]{order:4 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce7544c20121\"]{order:5 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce7545b026c4\"]{order:6 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce754a701123\"]{order:7 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce754b993db0\"]{order:8 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce755157b3ca\"]{order:9 !important;}#mobile_carousel_menu .mobile_nav_depth > .nav-item[data-code=\"m201905245ce7557fd2a37\"]{order:10 !important;}}",
    "@media (max-width:991px){#pan24-mob-catbar{display:block !important;background:#F6F4EF !important;border-bottom:1px solid #E3DDD2 !important;box-shadow:none !important;margin:0 !important;padding:0 !important;}#pan24-mob-catbar .p24mc__in{display:flex !important;align-items:center !important;gap:8px !important;padding:8px 14px 9px !important;margin:0 !important;overflow-x:auto !important;overflow-y:hidden !important;white-space:nowrap !important;-webkit-overflow-scrolling:touch !important;scrollbar-width:none !important;}#pan24-mob-catbar .p24mc__in::-webkit-scrollbar{display:none !important;}#pan24-mob-catbar .p24mc__item{flex:0 0 auto !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;height:34px !important;margin:0 !important;padding:0 14px !important;border-radius:999px !important;border:1px solid #DDD7CC !important;background:#FFFFFF !important;box-shadow:0 1px 2px rgba(24,24,27,.06) !important;box-sizing:border-box !important;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',sans-serif !important;font-size:13px !important;font-weight:600 !important;letter-spacing:-.01em !important;line-height:1 !important;color:#2E2C27 !important;text-decoration:none !important;white-space:nowrap !important;}#pan24-mob-catbar .p24mc__item:hover,#pan24-mob-catbar .p24mc__item:focus-visible{color:#18181B !important;}}",
    "@media (min-width:992px){#pan24-mob-catbar{display:none !important;}}",
    "html.pan24-hdr-stuck #pan24-mob-catbar{position:fixed !important;top:var(--pan24-hdr-mobmenu-top,55px) !important;left:0 !important;right:0 !important;width:100% !important;max-width:none !important;margin:0 !important;z-index:995 !important;box-shadow:0 1px 0 rgba(24,24,27,.04) !important;}",
    /* [V1924] v19.24 (2026-12-29a): 모바일 로고 헤더 행 54→46px(PC 무변동) + 홈 모바일 마퀴 가로 흐름(PC 5문구 그대로) */
    "@media (max-width:768px){#doz_header_wrap #inline_header_mobile #s201905235ce5ecb8e4a50 .inline-col-group{height:46px !important;}#doz_header_wrap #inline_header_mobile #w201905235ce5ecb8e1624 a{height:46px !important;line-height:46px !important;}#doz_header_wrap #inline_header_mobile #w201905235ce5ecb8e2817 a,#doz_header_wrap #inline_header_mobile #w20251110a8d5fa8723efd a{height:46px !important;}#doz_header_wrap #inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-icwrap{height:46px !important;}#doz_header_wrap #inline_header_mobile #s201905235ce5ecb8e4a50 .pan24-mob-ic{height:46px !important;}#inline_header_mobile #s201905235ce5ecb8e4a50 .inline-inside,#inline_header_mobile #s201905235ce5ecb8e4a50 .inline-section{height:46px !important;}}",
    "@media (max-width:768px){#p24m-root .marquee{overflow:hidden !important;padding:9px 0 !important;}#p24m-root .marquee__track{display:flex !important;width:max-content !important;justify-content:flex-start !important;animation:p24mMarqueeMob 28s linear infinite !important;will-change:transform !important;}#p24m-root .marquee__list{display:flex !important;align-items:center !important;flex:0 0 auto !important;flex-wrap:nowrap !important;row-gap:0 !important;white-space:nowrap !important;padding:0 !important;font-size:12.5px !important;letter-spacing:.03em !important;font-weight:500 !important;color:#F4EFE4 !important;text-align:left !important;}#p24m-root .marquee__list + .marquee__list{display:flex !important;}#p24m-root .marquee__list li{display:flex !important;align-items:center !important;white-space:nowrap !important;}#p24m-root .marquee__list li:nth-child(4),#p24m-root .marquee__list li:nth-child(5){display:flex !important;}#p24m-root .marquee__list li::after{display:block !important;content:'' !important;width:4px !important;height:4px !important;border-radius:50% !important;background:#C89B4B !important;margin:0 10px !important;flex:0 0 auto !important;}#p24m-root .marquee__list li:last-child::after{display:block !important;}}",
    "@keyframes p24mMarqueeMob{from{transform:translate3d(0,0,0);}to{transform:translate3d(-50%,0,0);}}",
    "@media (max-width:768px) and (prefers-reduced-motion:reduce){#p24m-root .marquee__track{animation:none !important;transform:none !important;width:auto !important;justify-content:center !important;}#p24m-root .marquee__list + .marquee__list{display:none !important;}#p24m-root .marquee__list{flex-wrap:wrap !important;justify-content:center !important;row-gap:4px !important;padding:0 10px !important;white-space:normal !important;}}",
    /* [V1925] 2026-12-29b: 모바일 마퀴 3번째↔4번째 구분점 복구 — 옛 ≤480px 규칙(li:nth-child(3)::after{display:none} · li::after 3px/9px)이
       특이성(1,2,2 > 1,1,2)으로 이겨 숨던 것 무력화. 모든 항목(1~5번째·2벌 경계 5↔1 포함)에 같은 4px/10px 금색 점. */
    "@media (max-width:768px){#p24m-root .marquee__list li:nth-child(1)::after,#p24m-root .marquee__list li:nth-child(2)::after,#p24m-root .marquee__list li:nth-child(3)::after,#p24m-root .marquee__list li:nth-child(4)::after,#p24m-root .marquee__list li:nth-child(5)::after{display:block !important;content:'' !important;width:4px !important;height:4px !important;border-radius:50% !important;background:#C89B4B !important;margin:0 10px !important;flex:0 0 auto !important;}}",
  ].join('\n');
  function pan24V194Style() {
    try {
      if (document.getElementById('pan24-v194-css')) return;
      var h = (location.hostname || '').toLowerCase();
      if (h !== 'pan24.com' && h !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      var st = document.createElement('style');
      st.id = 'pan24-v194-css';
      st.textContent = PAN24_V194_CSS;
      (document.head || document.documentElement).appendChild(st);
    } catch (_e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pan24V194Style);
  else pan24V194Style();
  window.addEventListener('load', pan24V194Style);


  /* ===== [V1924] v19.24 (2026-12-29a) 게시판 5곳(/51·/52·/67·/64·/66) 스킨 통일 — 경로 스코프 전용 =====
     · html.p24-board-page.p24-board-{번호} 로만 한정 → 홈(/)·/54·/59·상품 상세 등 다른 페이지에는 적용 0.
     · 제목(검정 형광펜 박스 제거 · 중고딕 500 톤) · 서브 탭 필 · 검색바 · 글쓰기 · 콤팩트 목록 행 ·
       /52 상태 배지(제작진행·제작완료·주문완료) · /67 리뷰 별점 폰트 보정 · /64 카드 · 페이지네이션 · 모바일 서브메뉴 펼침. */
  var PAN24_BOARD_SKIN_CSS = [
    "/* ===== v19.24 (2026-12-29a) PAN24 게시판 스킨 통일 — /51·/52·/67·/64·/66 전용 경로 스코프 ===== */",
    "/* 중고딕 톤: 굵기 500 이하(700/800 금지) · 진한 먹 #18181B / 그레이 #52525B */",
    "/* 1) 제목: 옛 검정 형광펜 박스 → 투명 배경 + 진한 먹 타이틀 */",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6{margin:0 !important;padding:0 !important;text-align:center !important;line-height:1.3 !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget{margin-top:0 !important;padding-top:0 !important;padding-bottom:0 !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-btitle{margin:0 0 4px !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:30px !important;font-weight:500 !important;letter-spacing:-0.02em !important;color:#18181B !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-btitle > span,",
    "html.p24-board-page .widget_text_wrap .text-table h6 > span[style*=\"background-color: rgb(0, 0, 0)\"]{background-color:transparent !important;color:#18181B !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:30px !important;font-weight:500 !important;letter-spacing:-0.02em !important;line-height:1.3 !important;padding:0 !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-bsub{margin:0 !important;font-size:15px !important;line-height:1.55 !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-bsub > span{background-color:transparent !important;color:#52525B !important;font-size:15px !important;font-weight:400 !important;letter-spacing:-0.01em !important;line-height:1.55 !important;padding:0 !important;}",
    "/* 2) 상단 서브 탭/카테고리 메뉴 — 둥근 필 */",
    "html.p24-board-page .sub-menu{margin:0 0 2px !important;}",
    "html.p24-board-page .sub-menu > ul{display:block !important;text-align:center !important;font-size:0 !important;line-height:0 !important;}",
    "html.p24-board-page .sub-menu > ul > li{display:inline-block !important;vertical-align:middle !important;margin:0 3px 6px !important;padding:0 !important;line-height:1 !important;}",
    "html.p24-board-page .sub-menu > ul > li > a{display:inline-flex !important;align-items:center !important;justify-content:center !important;height:36px !important;margin:0 !important;padding:0 16px !important;border-radius:999px !important;border:1px solid #E4E0D8 !important;background:#FFFFFF !important;color:#4B4A45 !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:13.5px !important;font-weight:500 !important;line-height:1 !important;letter-spacing:-0.01em !important;text-decoration:none !important;white-space:nowrap !important;box-sizing:border-box !important;}",
    "html.p24-board-page .sub-menu > ul > li > a:hover{color:#18181B !important;border-color:#C6C1B6 !important;background:#FAF9F6 !important;}",
    "html.p24-board-page .sub-menu > ul > li > a.active,",
    "html.p24-board-page .sub-menu > ul > li.active > a{background:#18181B !important;border-color:#18181B !important;color:#FFFFFF !important;}",
    "html.p24-board-page .sub-menu > ul > li > a .plain_name{font-size:inherit !important;color:inherit !important;font-weight:inherit !important;letter-spacing:inherit !important;background:transparent !important;}",
    "/* 3) 목록 상단: 제목 + 글쓰기 + 검색바 */",
    "html.p24-board-page .board-head{display:flex !important;align-items:center !important;justify-content:space-between !important;flex-wrap:wrap !important;gap:8px 16px !important;padding:0 0 10px !important;}",
    "html.p24-board-page .board-head .heading{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:12px !important;float:none !important;margin:0 !important;padding:0 !important;min-width:0 !important;}",
    "html.p24-board-page .board-head .heading > header{float:none !important;margin:0 !important;padding:0 !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:16px !important;font-weight:500 !important;letter-spacing:-0.01em !important;color:#18181B !important;line-height:1.4 !important;}",
    "html.p24-board-page .board-head .heading > header em{font-style:normal !important;margin-left:4px !important;font-size:12.5px !important;font-weight:500 !important;color:#8B877D !important;letter-spacing:0 !important;}",
    "html.p24-board-page .board-head .tools{float:none !important;margin:0 !important;padding:0 !important;}",
    "html.p24-board-page .board-head .tools form{position:relative !important;display:block !important;width:240px !important;max-width:100% !important;margin:0 0 0 auto !important;padding:0 !important;border:0 !important;}",
    "html.p24-board-page .board-head .tools .form-control{display:block !important;width:100% !important;height:38px !important;margin:0 !important;padding:0 40px 0 14px !important;border:1px solid #DDD8CE !important;border-radius:10px !important;background:#FAF9F6 !important;color:#18181B !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:13.5px !important;font-weight:400 !important;line-height:36px !important;box-shadow:none !important;box-sizing:border-box !important;outline:none !important;}",
    "html.p24-board-page .board-head .tools .form-control:focus{border-color:#18181B !important;background:#FFFFFF !important;}",
    "html.p24-board-page .board-head .tools .form-control::placeholder{color:#9A958A !important;opacity:1 !important;}",
    "html.p24-board-page .board-head .tools a.ico-search{position:absolute !important;top:0 !important;right:0 !important;display:flex !important;align-items:center !important;justify-content:center !important;width:40px !important;height:38px !important;margin:0 !important;padding:0 !important;color:#52525B !important;text-decoration:none !important;}",
    "html.p24-board-page .board-head .tools a.ico-search i{font-size:15px !important;color:#52525B !important;line-height:1 !important;}",
    "html.p24-board-page .widget.board .btn-write{float:none !important;margin:0 !important;}",
    "html.p24-board-page .widget.board .btn-write a.btn,",
    "html.p24-board-page .widget.board .btn-block-right a.btn{display:inline-flex !important;align-items:center !important;justify-content:center !important;height:36px !important;margin:0 !important;padding:0 16px !important;border-radius:9px !important;border:1px solid #18181B !important;background:#18181B !important;color:#FFFFFF !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:13px !important;font-weight:500 !important;line-height:1 !important;letter-spacing:-0.01em !important;text-decoration:none !important;box-sizing:border-box !important;}",
    "html.p24-board-page .widget.board .btn-write a.btn:hover,",
    "html.p24-board-page .widget.board .btn-block-right a.btn:hover{background:#2B2B31 !important;border-color:#2B2B31 !important;color:#FFFFFF !important;}",
    "/* 4) 표 목록 (/51·/52·/66) — PC */",
    "html.p24-board-page .li_board{font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;color:#18181B !important;}",
    "html.p24-board-page .li_board > ul.li_header{background:#FAF9F6 !important;border-top:1px solid #ECEAE4 !important;border-bottom:1px solid #E2DDD3 !important;}",
    "html.p24-board-page .li_board > ul.li_header > li{padding:9px 10px !important;border:0 !important;font-size:12.5px !important;font-weight:500 !important;color:#77736A !important;letter-spacing:-0.01em !important;vertical-align:middle !important;background:transparent !important;}",
    "html.p24-board-page .li_board > ul.li_header > li.no,",
    "html.p24-board-page .li_board > ul.li_header > li.date,",
    "html.p24-board-page .li_board > ul.li_header > li.time{text-align:center !important;}",
    "html.p24-board-page .li_board > ul.li_body{background:#FFFFFF !important;border-bottom:1px solid #ECEAE4 !important;transition:background-color .12s ease !important;}",
    "html.p24-board-page .li_board > ul.li_body:hover{background:#F8F7F4 !important;}",
    "html.p24-board-page .li_board > ul.li_body > li{height:auto !important;padding:11px 10px !important;border:0 !important;font-size:13.5px !important;font-weight:400 !important;color:#52525B !important;line-height:1.4 !important;vertical-align:middle !important;box-sizing:border-box !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.count{font-size:12.5px !important;color:#9A958A !important;font-variant-numeric:tabular-nums !important;text-align:center !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.name{font-size:13px !important;color:#52525B !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.time{font-size:13px !important;color:#77736A !important;text-align:center !important;}",
    "html.p24-board-page .li_board > ul.li_body a.list_text_title{color:#18181B !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14.5px !important;font-weight:500 !important;line-height:1.4 !important;letter-spacing:-0.01em !important;text-decoration:none !important;}",
    "html.p24-board-page .li_board > ul.li_body a.list_text_title span{font-size:inherit !important;color:inherit !important;font-weight:inherit !important;}",
    "html.p24-board-page .li_board > ul.li_body:hover a.list_text_title{color:#046C3B !important;}",
    "html.p24-board-page .li_board > ul.li_body span.comment-count{font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:12.5px !important;font-weight:500 !important;color:#8B877D !important;}",
    "html.p24-board-page .li_board > ul.li_body .bt-lock{color:#6E6A61 !important;}",
    "html.p24-board-page .li_board > ul.li_body .tit_ico{display:inline-block !important;}",
    "/* 상태 배지 (제작진행 · 제작완료 · 주문완료) */",
    "html.p24-board-page .li_board em.p24-pill{height:23px !important;margin:0 6px 0 0 !important;padding:0 9px !important;border-radius:999px !important;font-style:normal !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:12px !important;font-weight:500 !important;line-height:1 !important;letter-spacing:-0.01em !important;white-space:nowrap !important;vertical-align:middle !important;box-sizing:border-box !important;}",
    "html.p24-board-page .li_board em.p24-pill--order{background:#EEECE7 !important;color:#44403C !important;}",
    "html.p24-board-page .li_board em.p24-pill--ing{background:#FDF0D5 !important;color:#8A4B08 !important;}",
    "html.p24-board-page .li_board em.p24-pill--done{background:#E3F1E6 !important;color:#1E5B37 !important;}",
    "html.p24-board-page .li_board li.category em.p24-pill{display:inline-flex !important;align-items:center !important;justify-content:center !important;}",
    "@media (max-width:767px){",
    "html.p24-board-page .li_board li.category em.p24-pill{display:none !important;}",
    "html.p24-board-page .li_board li.tit em.p24-pill{display:inline-flex !important;align-items:center !important;justify-content:center !important;}",
    "}",
    "/* 5) 페이지네이션 */",
    "html.p24-board-page .paging-block{text-align:center !important;padding:4px 0 0 !important;}",
    "html.p24-board-page ul.pagination{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:4px !important;margin:22px 0 8px !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:transparent !important;}",
    "html.p24-board-page ul.pagination > li{display:inline-block !important;margin:0 !important;padding:0 !important;}",
    "html.p24-board-page ul.pagination > li > a{display:inline-flex !important;align-items:center !important;justify-content:center !important;min-width:34px !important;height:34px !important;margin:0 !important;padding:0 8px !important;border-radius:9px !important;border:1px solid transparent !important;background:transparent !important;color:#52525B !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:13.5px !important;font-weight:500 !important;line-height:1 !important;text-decoration:none !important;box-sizing:border-box !important;}",
    "html.p24-board-page ul.pagination > li > a:hover{background:#F3F1EC !important;color:#18181B !important;border-color:#E4E0D8 !important;}",
    "html.p24-board-page ul.pagination > li.active > a{background:#18181B !important;border-color:#18181B !important;color:#FFFFFF !important;}",
    "html.p24-board-page ul.pagination > li > a.disabled{color:#C6C2B8 !important;pointer-events:none !important;}",
    "html.p24-board-page ul.pagination > li > a i{font-size:12px !important;line-height:1 !important;}",
    "html.p24-board-page .li_footer{margin:4px 0 0 !important;}",
    "/* 6) /67 네이버페이 리뷰게시판 */",
    "html.p24-board-67 .li_table{display:block !important;width:100% !important;}",
    "html.p24-board-67 .li_table ul.list{margin:0 !important;padding:0 !important;border-bottom:1px solid #ECEAE4 !important;background:#FFFFFF !important;transition:background-color .12s ease !important;}",
    "html.p24-board-67 .li_table ul.list:hover{background:#F8F7F4 !important;}",
    "html.p24-board-67 .li_table ul.list > span.post_link_wrap{display:table !important;width:100% !important;padding:12px 10px !important;box-sizing:border-box !important;}",
    "html.p24-board-67 .li_table .board_thumb_wrap{width:80px !important;padding:0 16px 0 0 !important;vertical-align:top !important;box-sizing:border-box !important;}",
    "html.p24-board-67 .li_table .board_thumb_wrap img.board_thumb{display:block !important;width:62px !important;height:62px !important;object-fit:cover !important;border-radius:10px !important;border:1px solid #ECEAE4 !important;background:#F4F2ED !important;}",
    "html.p24-board-67 .li_table .list_text_title{vertical-align:top !important;padding:0 !important;}",
    "html.p24-board-67 .li_table .list_text_title li.tit{margin:0 0 4px !important;padding:0 !important;font-size:14.5px !important;line-height:1.4 !important;color:#18181B !important;}",
    "html.p24-board-67 .li_table .list_text_title li.tit > a:first-child{display:block !important;margin:0 0 2px !important;padding:0 !important;font-size:13px !important;line-height:1.4 !important;color:#52525B !important;text-decoration:none !important;}",
    "html.p24-board-67 .li_table .list_text_title li.tit > a:first-child .text-primary{font-size:13px !important;color:#52525B !important;font-weight:500 !important;}",
    "html.p24-board-67 .li_table a.title_link{display:inline-block !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14.5px !important;font-weight:500 !important;line-height:1.4 !important;color:#18181B !important;letter-spacing:-0.01em !important;text-decoration:none !important;}",
    "html.p24-board-67 .li_table a.title_link span{font-size:inherit !important;color:inherit !important;font-weight:inherit !important;}",
    "html.p24-board-67 .li_table ul.list:hover a.title_link{color:#046C3B !important;}",
    "html.p24-board-67 .li_table .list_text_title li.author{margin:1px 0 0 !important;padding:0 10px 0 0 !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:12.5px !important;font-weight:400 !important;color:#77736A !important;line-height:1.6 !important;}",
    "html.p24-board-67 .li_table .list_text_title li.author img{width:32px !important;height:auto !important;vertical-align:middle !important;margin-left:4px !important;}",
    "html.p24-board-67 .li_table .list_text_title li.grade{margin:0 !important;padding:0 10px 0 0 !important;vertical-align:middle !important;}",
    "html.p24-board-67 .li_table .interlock_star_point{align-items:center !important;gap:1px !important;}",
    "html.p24-board-67 .li_table .interlock_star_point span.bt-star{display:inline-block !important;width:auto !important;height:auto !important;margin:0 !important;padding:0 !important;font-size:13px !important;line-height:1 !important;}",
    "html.p24-board-67 .li_table .interlock_star_point span.bt-star::before{content:'★' !important;display:inline-block !important;font-family:'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif !important;font-size:13px !important;font-weight:400 !important;line-height:1 !important;color:#D5D0C5 !important;}",
    "html.p24-board-67 .li_table .interlock_star_point span.bt-star.active::before{color:#E9A319 !important;}",
    "/* 7) /64 포트폴리오 갤러리 */",
    "html.p24-board-64 .list-style .list-style-card .card_wrapper{border-radius:10px !important;border-color:#ECEAE4 !important;}",
    "html.p24-board-64 .list-style .list-style-card .card-body{padding:8px 2px 10px !important;}",
    "html.p24-board-64 .list-style .list-style-card .title{font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:13.5px !important;font-weight:500 !important;line-height:1.4 !important;color:#18181B !important;letter-spacing:-0.01em !important;}",
    "html.p24-board-64 .list-style .list-style-card .title em{font-style:normal !important;font-size:12.5px !important;font-weight:500 !important;color:#8B877D !important;}",
    "html.p24-board-64 .list-style .list-style-card:hover .title{color:#046C3B !important;}",
    "/* 8) 모바일 (<=991px): 서브메뉴 펼침 + 제목 가림 해소 / (<=767px): 목록형 보드 모바일 */",
    "@media (max-width: 991px){",
    "html.p24-board-page .section_first.mobile_section_first.section_wrap{padding-top:calc(var(--pan24-hdr-h,137px) + 12px) !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-btitle{margin:0 0 6px !important;font-size:23px !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-btitle > span,",
    "html.p24-board-page .widget_text_wrap .text-table h6 > span[style*=\"background-color: rgb(0, 0, 0)\"]{font-size:23px !important;}",
    "html.p24-board-page .widget_text_wrap.p24-btitle-widget .text-table h6.p24-bsub > span{font-size:14px !important;}",
    "html.p24-board-page .pc_section .sub_menu_hide{display:block !important;width:100% !important;max-width:100% !important;overflow-x:auto !important;overflow-y:hidden !important;-webkit-overflow-scrolling:touch !important;scrollbar-width:none !important;padding:4px 15px 6px !important;margin:0 !important;box-sizing:border-box !important;}",
    "html.p24-board-page .pc_section .sub_menu_hide::-webkit-scrollbar{display:none !important;}",
    "html.p24-board-page .sub-menu > ul{display:flex !important;justify-content:flex-start !important;flex-wrap:nowrap !important;gap:7px !important;width:max-content !important;min-width:100% !important;padding:0 !important;text-align:left !important;white-space:nowrap !important;}",
    "html.p24-board-page .sub-menu > ul > li{margin:0 !important;flex:0 0 auto !important;}",
    "html.p24-board-page .sub-menu > ul > li > a{height:34px !important;padding:0 14px !important;font-size:13px !important;}",
    "html.p24-board-page .board-head{padding:0 15px 9px !important;gap:6px !important;}",
    "html.p24-board-page .board-head .heading{width:100% !important;}",
    "html.p24-board-page .board-head .tools{width:100% !important;}",
    "html.p24-board-page .board-head .tools form{width:100% !important;margin:0 !important;}",
    "html.p24-board-page .board-head .tools .form-control{height:40px !important;font-size:14px !important;line-height:38px !important;background:#FFFFFF !important;}",
    "html.p24-board-page .board-head .tools a.ico-search{height:40px !important;width:42px !important;}",
    "}",
    "@media (max-width: 767px){",
    "html.p24-board-page .li_board{display:block !important;width:100% !important;}",
    "html.p24-board-page .li_board > ul.li_body{padding:11px 15px !important;min-height:0 !important;position:relative !important;}",
    "html.p24-board-page .li_board > ul.li_body > li{height:auto !important;padding:0 !important;font-size:13px !important;line-height:1.45 !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.tit{margin:0 0 3px !important;padding-right:52px !important;line-height:1.4 !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.name,",
    "html.p24-board-page .li_board > ul.li_body > li.time{display:inline-block !important;padding:0 !important;font-size:12.5px !important;line-height:1.4 !important;}",
    "html.p24-board-page .li_board > ul.li_body > li.time{margin-left:9px !important;}",
    "html.p24-board-page .li_board > ul.li_body a.list_text_title{font-size:15px !important;line-height:1.4 !important;}",
    "html.p24-board-page .li_board > ul.li_body span.comment-count{position:absolute !important;top:11px !important;right:15px !important;margin:0 !important;font-size:12.5px !important;color:#77736A !important;}",
    "html.p24-board-page .li_board > ul.li_body .bt-lock{font-size:16px !important;width:13px !important;height:16px !important;}",
    "html.p24-board-page .li_board em.p24-pill{height:22px !important;padding:0 8px !important;font-size:11.5px !important;}",
    "html.p24-board-67 .li_table ul.list > span.post_link_wrap{padding:11px 15px !important;}",
    "html.p24-board-67 .li_table .board_thumb_wrap{width:70px !important;padding:0 10px 0 0 !important;}",
    "html.p24-board-67 .li_table .board_thumb_wrap img.board_thumb{width:58px !important;height:58px !important;border-radius:8px !important;}",
    "html.p24-board-67 .li_table .list_text_title li.tit{font-size:14.5px !important;}",
    "html.p24-board-67 .li_table a.title_link{font-size:14.5px !important;}",
    "html.p24-board-67 .li_table .list_text_title li.tit > a:first-child .text-primary{font-size:12.5px !important;}",
    "html.p24-board-64 .list-style .list-style-card .title{font-size:13px !important;}",
    "html.p24-board-64 .list-style .list-style-card .title em{font-size:12px !important;}",
    "}",
  ].join('\n');
  function pan24BoardSkin() {
    try {
      var h = (location.hostname || '').toLowerCase();
      if (h !== 'pan24.com' && h !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      var m = /^\/(51|52|67|64|66)(?:\/|$)/.exec(path);
      if (!m) return;
      if (!html.classList.contains('p24-board-page')) html.classList.add('p24-board-page');
      if (!html.classList.contains('p24-board-' + m[1])) html.classList.add('p24-board-' + m[1]);
      if (document.getElementById('pan24-board-skin-css')) return;
      var st = document.createElement('style');
      st.id = 'pan24-board-skin-css';
      st.textContent = PAN24_BOARD_SKIN_CSS;
      (document.head || document.documentElement).appendChild(st);
    } catch (_e) {}
  }
  function pan24BoardSkinMark() {
    try {
      if (!html.classList.contains('p24-board-page')) return;
      /* 1) 검정 형광펜 제목 → p24-btitle / p24-bsub (투명 배경 · 진한 먹 500) */
      var spans = document.querySelectorAll('.widget_text_wrap .text-table h6 span');
      for (var i = 0; i < spans.length; i++) {
        var sp = spans[i];
        if (!/background-color:\s*rgb\(\s*0\s*,\s*0\s*,\s*0\s*\)/i.test(sp.getAttribute('style') || '')) continue;
        var h6 = sp.parentNode;
        if (h6 && h6.tagName === 'H6') h6.classList.add('p24-btitle');
        var w = h6;
        while (w && w !== document.body) {
          if (w.classList && w.classList.contains('widget_text_wrap')) { w.classList.add('p24-btitle-widget'); break; }
          w = w.parentNode;
        }
      }
      var heads = document.querySelectorAll('.widget_text_wrap.p24-btitle-widget .text-table h6');
      for (var j = 0; j < heads.length; j++) {
        if (!heads[j].classList.contains('p24-btitle') && !heads[j].classList.contains('p24-bsub')) heads[j].classList.add('p24-bsub');
      }
      /* 2) 상태 배지: [주문완료] [제작진행] [제작완료] → 둥근 pill (대괄호 제거, 텍스트 동일 매칭만) */
      var ems = document.querySelectorAll('.li_board li.category em, .li_board li.tit em');
      for (var k = 0; k < ems.length; k++) {
        var em = ems[k];
        var t = (em.textContent || '').replace(/\s+/g, ' ').trim();
        var mm = /^\[?\s*(주문완료|제작진행|제작완료)\s*\]?$/.exec(t);
        if (!mm) continue;
        var kind = mm[1] === '제작진행' ? 'ing' : (mm[1] === '제작완료' ? 'done' : 'order');
        if (em.classList.contains('p24-pill--' + kind)) continue;
        em.classList.add('p24-pill', 'p24-pill--' + kind);
        if (t.charAt(0) === '[') em.textContent = mm[1];
      }
    } catch (_e) {}
  }
  pan24BoardSkin();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { pan24BoardSkin(); pan24BoardSkinMark(); });
  else { pan24BoardSkin(); pan24BoardSkinMark(); }
  window.addEventListener('load', pan24BoardSkinMark);

  /* ===== [V1926] v19.26 (2026-12-29c) 홈 메인 3단 게시판(#boards-top) 스킨 통일 — v19.24 게시판 스킨과 같은 톤 =====
     · 홈(/) 또는 #boards-top 이 있는 페이지에서만 html.p24-home-boards 클래스 + <style id="pan24-home-boards-css"> 주입 → 다른 페이지·/admin 영향 0.
     · 스타일은 CSS 로만 적용 — 정적 폴백 HTML 과 pan24SyncBoards() 가 다시 그린 행 모두 같은 규칙을 받는다(동기화 로직 무변경).
     · 작업현황 상태 배지([제작진행]·[제작완료]·[주문완료])만 대괄호를 떼고 pill(p24-pill--ing/done/order)로 마킹한다 —
       텍스트·마스킹 제목·링크·날짜는 그대로(개인 실명 추가 노출 없음 · innerHTML 문자열 주입 없음). */
  var PAN24_HOME_BOARDS_CSS = [
    "/* ===== v19.26 (2026-12-29c) 홈 메인 3단 게시판(#boards-top) — v19.24 게시판 스킨(/51·/52·/67)과 같은 톤 ===== */",
    "/* 스코프: html.p24-home-boards #p24m-root #boards-top (홈 전용 · 다른 페이지·/admin 영향 0) */",
    "/* 1) 그리드 — PC 3열(간격 28px) / ≤1023px 1열(작업현황만 · 기존 표시 규칙 유지) */",
    "html.p24-home-boards #p24m-root #boards-top .boards, html.p24-home-boards #p24m-root #boards-top .boards--top{display:grid !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:0 28px !important;margin-top:0 !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board{min-width:0 !important;}",
    "/* 2) 카드 헤더 — 밝은 흰 배경 + 하단 1px #ECEAE4 + 진한 먹 500 제목 + 더보기(#77736A → hover #046C3B) */",
    "html.p24-home-boards #p24m-root #boards-top .board__head{display:flex !important;align-items:center !important;justify-content:space-between !important;gap:10px !important;padding:0 0 10px !important;border-bottom:1px solid #ECEAE4 !important;background:#FFFFFF !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__title{font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:16px !important;font-weight:500 !important;line-height:1.4 !important;letter-spacing:-0.01em !important;color:#18181B !important;text-decoration:none !important;}",
    "html.p24-home-boards #p24m-root #boards-top a.board__title:hover{color:#046C3B !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__more{flex:0 0 auto !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:12px !important;font-weight:500 !important;line-height:1.4 !important;letter-spacing:-0.01em !important;color:#77736A !important;text-decoration:none !important;white-space:nowrap !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__more:hover{color:#046C3B !important;text-decoration:underline !important;text-underline-offset:3px !important;}",
    "/* 3) 컴팩트 행 — 세로 10px · 구분선 1px #ECEAE4(마지막 행 선 제거) · hover #F8F7F4 · 읽는 글씨 14px/500 #18181B */",
    "html.p24-home-boards #p24m-root #boards-top .board__row{display:flex !important;align-items:center !important;gap:8px !important;min-height:0 !important;margin:0 !important;padding:10px 0 !important;border-bottom:1px solid #ECEAE4 !important;background:transparent !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14px !important;font-weight:500 !important;line-height:1.42 !important;letter-spacing:-0.01em !important;color:#18181B !important;transition:background-color .12s ease !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row:last-child{border-bottom-color:transparent !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row:hover{background:#F8F7F4 !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row a.rowlink{display:flex !important;align-items:center !important;gap:7px !important;flex:1 1 auto !important;min-width:0 !important;margin:0 !important;padding:0 !important;background:transparent !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14px !important;font-weight:500 !important;line-height:1.42 !important;letter-spacing:-0.01em !important;color:#18181B !important;text-decoration:none !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row:hover a.rowlink .board__txt, html.p24-home-boards #p24m-root #boards-top .board__row a.rowlink:hover .board__txt{color:#046C3B !important;text-decoration:none !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__txt{min-width:0 !important;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14px !important;font-weight:500 !important;line-height:1.42 !important;letter-spacing:-0.01em !important;color:#18181B !important;text-decoration:none !important;}",
    "/* 4) 질문/견적 비밀글 자물쇠 — #8B877D 톤 (작성자·본문 미노출 유지) */",
    "html.p24-home-boards #p24m-root #boards-top .board__lock{flex:0 0 auto !important;width:12px !important;height:12px !important;color:#8B877D !important;}",
    "/* 5) 작업현황 상태 배지 — /52 와 같은 둥근 pill (대괄호 없이 · .p24-pill 팔레트 그대로) */",
    "html.p24-home-boards #p24m-root #boards-top .board__em{display:inline-flex !important;align-items:center !important;justify-content:center !important;height:22px !important;margin:0 6px 0 0 !important;padding:0 8px !important;border-radius:999px !important;font-style:normal !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:11.5px !important;font-weight:500 !important;line-height:1 !important;letter-spacing:-0.01em !important;white-space:nowrap !important;vertical-align:middle !important;box-sizing:border-box !important;background:#EEECE7 !important;color:#44403C !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__em--order, html.p24-home-boards #p24m-root #boards-top .p24-pill--order{background:#EEECE7 !important;color:#44403C !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__em--ing, html.p24-home-boards #p24m-root #boards-top .p24-pill--ing{background:#FDF0D5 !important;color:#8A4B08 !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__em--done, html.p24-home-boards #p24m-root #boards-top .p24-pill--done{background:#E3F1E6 !important;color:#1E5B37 !important;}",
    "/* 6) 날짜/보조 메타 — 12.5px/400 #77736A */",
    "html.p24-home-boards #p24m-root #boards-top .board__date{flex:0 0 auto !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:12.5px !important;font-weight:400 !important;line-height:1.4 !important;letter-spacing:0 !important;color:#77736A !important;white-space:nowrap !important;}",
    "/* 7) 네이버페이 리뷰 별점 — /67 과 같은 선명한 별 (#E9A319 / #D5D0C5 · Malgun Gothic 폴백) */",
    "html.p24-home-boards #p24m-root #boards-top .board__stars{flex:0 0 auto !important;display:inline-flex !important;align-items:center !important;gap:1px !important;font-size:13px !important;line-height:1 !important;letter-spacing:0 !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__stars i{font-style:normal !important;font-family:'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif !important;font-size:13px !important;font-weight:400 !important;line-height:1 !important;letter-spacing:0 !important;color:#D5D0C5 !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__stars i.on{color:#E9A319 !important;}",
    "/* 8) 반응형 — ≤1023px 1열(작업현황만) · ≤767px 컴팩트 */",
    "@media (max-width:1023px){",
    "html.p24-home-boards #p24m-root #boards-top .boards, html.p24-home-boards #p24m-root #boards-top .boards--top{grid-template-columns:minmax(0,1fr) !important;gap:0 !important;}",
    "}",
    "@media (max-width:767px){",
    "html.p24-home-boards #p24m-root #boards-top .board__head{padding:0 0 9px !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row{gap:7px !important;min-height:0 !important;padding:10px 0 !important;font-size:13px !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__row a.rowlink{font-size:13px !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__txt{font-size:13px !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__date{font-size:12px !important;}",
    "html.p24-home-boards #p24m-root #boards-top .board__em{height:22px !important;padding:0 8px !important;font-size:11.5px !important;}",
    "}"
  ].join('\n');
  function pan24HomeBoardsSkin() {
    try {
      var h = (location.hostname || '').toLowerCase();
      if (h !== 'pan24.com' && h !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      var isHome = (path === '/' || path === '' || path === '/index.html');
      if (!isHome && !document.getElementById('boards-top')) return;
      if (!html.classList.contains('p24-home-boards')) html.classList.add('p24-home-boards');
      if (document.getElementById('pan24-home-boards-css')) return;
      var st = document.createElement('style');
      st.id = 'pan24-home-boards-css';
      st.textContent = PAN24_HOME_BOARDS_CSS;
      (document.head || html).appendChild(st);
    } catch (_e) {}
  }
  function pan24HomeBoardsMark() {
    try {
      if (!html.classList.contains('p24-home-boards')) return;
      var ems = document.querySelectorAll('#boards-top .board--work em.board__em');
      for (var i = 0; i < ems.length; i++) {
        var em = ems[i];
        var t = (em.textContent || '').replace(/\s+/g, ' ').trim();
        var mm = /^\[?\s*(주문완료|제작진행|제작완료)\s*\]?$/.exec(t);
        if (!mm) continue;
        var kind = mm[1] === '제작진행' ? 'ing' : (mm[1] === '제작완료' ? 'done' : 'order');
        var cls = 'board__em board__em--' + kind + ' p24-pill p24-pill--' + kind;
        if (em.className !== cls) em.className = cls;
        if (t.charAt(0) === '[') em.textContent = mm[1];
      }
    } catch (_e) {}
  }
  function pan24HomeBoardsWatch() {
    try {
      pan24HomeBoardsSkin();
      pan24HomeBoardsMark();
      if (window.__PAN24_HB_WATCH__) return;
      var board = document.querySelector('#boards-top .board--work');
      if (!board) return;
      window.__PAN24_HB_WATCH__ = true;
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { pan24HomeBoardsMark(); });
        mo.observe(board, { childList: true, subtree: true, characterData: true });
      }
    } catch (_e) {}
  }
  pan24HomeBoardsSkin();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pan24HomeBoardsWatch);
  else pan24HomeBoardsWatch();
  window.addEventListener('load', pan24HomeBoardsWatch);
  setTimeout(pan24HomeBoardsWatch, 900);
  setTimeout(pan24HomeBoardsMark, 2600);

  /* ===== [V1927] v19.27 (2026-12-29d) 홈 메인 4건 · v19.28 (2026-12-29e) 1) 컬렉션 제목 = 얇은 글씨칸 네모 블랙 라벨(width:fit-content · 왼쪽 정렬 · 강제 높이 없음) =====
     1) 컬렉션(#collections): 중복 CTA 버튼(.col__cta) 숨김 + h3.col__title 을 글씨칸만 감싸는 얇은 왼쪽 정렬 네모 블랙 라벨(링크 · width:fit-content)로 — PC·모바일 공통(v19.28 수정).
     2) PC(>=800px) 메인 히어로: .hero__inner 세로 배치(제목 → 설명 → 버튼) — 사이트 자체 PC 전환점이 800px 이라 그 구간에만 적용, 모바일(<=799px) 규칙 없음 = 0px 변경.
     · 홈(/) 또는 #collections / #p24m-root 가 있을 때만 html.p24-v1927 + <style id="pan24-v1927-css"> 주입 → 다른 페이지·/admin 영향 0.
     · 제목 링크 감싸기는 textContent / createElement('a') 만 사용(innerHTML 문자열 주입 없음) · data-p24-v1927 로 1회 멱등.
     3) C: PC(>=769px) #boards-top padding-bottom · #spaces padding-top → clamp(14px,1.4vw,20px) (1440 기준 64.6→40px, 약 38% 축소).
     4) D: PC(>=1024px) #boards-top .board__row height 43px 고정 + padding 0 → 작업현황(.board--work) 행 높이 기준으로 3개 보드 행·구분선 일치. */
  var PAN24_V1927_CSS = [
    "/* ===== v19.28 (2026-12-29e) 홈 #collections — 중복 버튼(.col__cta) 숨김 유지 + 제목 라벨 = 글씨칸만 딱 감싸는 얇은 왼쪽 정렬 네모 블랙 라벨(PC·모바일) ===== */",
    "/* 스코프: html.p24-v1927 #p24m-root #collections (홈 전용 · 다른 페이지·/admin 영향 0) */",
    "/* 1) 기존 아래 검정 버튼(알루미늄 액자 보기 등) 숨김 — CSS 로만(깜박임 0 · 되돌리기 쉬움) */",
    "html.p24-v1927 #p24m-root #collections .col__cta{display:none !important;}",
    "/* 2) h3.col__title = 글씨칸만 감싸는 얇은 네모 블랙 라벨 — width:fit-content(절대 100% 금지) · align-self:flex-start(원래 글씨 자리 왼쪽 정렬) · margin-top 9px · 강제 height/min-height 없음 */",
    "html.p24-v1927 #p24m-root #collections .col__title{display:block !important;flex:0 0 auto !important;width:fit-content !important;max-width:100% !important;min-width:0 !important;align-self:flex-start !important;box-sizing:border-box !important;margin:9px 0 0 !important;padding:0 !important;background:#18181B !important;color:#FFFFFF !important;border-radius:4px !important;overflow:hidden !important;font-family:'Pretendard','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;font-size:14px !important;font-weight:500 !important;line-height:1.25 !important;letter-spacing:-0.01em !important;text-align:left !important;word-break:keep-all !important;transition:background-color .15s ease !important;}",
    "html.p24-v1927 #p24m-root #collections .col__title:hover{background:#046C3B !important;}",
    "html.p24-v1927 #p24m-root #collections .col__title > a{display:block !important;width:100% !important;box-sizing:border-box !important;padding:4px 10px !important;color:#FFFFFF !important;font:inherit !important;font-weight:500 !important;line-height:inherit !important;letter-spacing:inherit !important;text-align:left !important;text-decoration:none !important;word-break:keep-all !important;}",
    "html.p24-v1927 #p24m-root #collections .col__title > a:hover, html.p24-v1927 #p24m-root #collections .col__title > a:focus-visible{color:#FFFFFF !important;text-decoration:none !important;}",
    "/* 3) 모바일(≤767px): 12.5px · line-height 1.28 · 패딩 4px 8px → 1줄 약 24px (3번째 무테캔버스액자 1줄 · 4번째 출력/보드/X배너/브로마이드만 자연 2줄) */",
    "@media (max-width:767px){",
    "html.p24-v1927 #p24m-root #collections .col__title{font-size:12.5px !important;line-height:1.28 !important;}",
    "html.p24-v1927 #p24m-root #collections .col__title > a{padding:4px 8px !important;}",
    "}",
    "/* ===== v19.27 (2026-12-29d) PC 히어로(≥800px) — 제목 → 설명 → 버튼 세로 정렬 (모바일·700~799px 은 규칙 없음 = 0px 변경) ===== */",
    "@media (min-width:800px){",
    "html.p24-v1927 #p24m-root .hero__inner{flex-direction:column !important;align-items:flex-start !important;justify-content:flex-end !important;gap:0 !important;}",
    "html.p24-v1927 #p24m-root .hero__sub{margin-top:12px !important;}",
    "html.p24-v1927 #p24m-root .hero__cta{flex:0 0 auto !important;flex-wrap:wrap !important;align-self:flex-start !important;width:auto !important;margin-top:22px !important;padding-bottom:0 !important;gap:10px !important;}",
    "}",
    "/* ===== v19.27 (2026-12-29d) C. PC(>=769px) #boards-top ↔ #spaces 간격 축소 — 1440 기준 34.56+30=64.6px → 20+20=40px (약 38% 축소) · 모바일(<=719px) 규칙 무변경 ===== */",
    "@media (min-width:769px){",
    "html.p24-v1927 #p24m-root #boards-top{padding-bottom:clamp(14px,1.4vw,20px) !important;}",
    "html.p24-v1927 #p24m-root #spaces{padding-top:clamp(14px,1.4vw,20px) !important;}",
    "}",
    "/* ===== v19.27 (2026-12-29d) D. PC(>=1024px) #boards-top 3단 게시판 행 높이 통일 — 작업현황(.board--work) 실측 43px 기준 ===== */",
    "/* 작업현황 행 = pill 22px + 상하 패딩 20px + 구분선 1px = 43px. 고정 height 43px(border-box) + 상하 패딩 0 + flex 중앙정렬 → 3개 보드 1~7행 top/bottom Δ<=0.5px */",
    "@media (min-width:1024px){",
    "html.p24-v1927 #p24m-root #boards-top .board__row{height:43px !important;min-height:43px !important;padding-top:0 !important;padding-bottom:0 !important;box-sizing:border-box !important;align-items:center !important;}",
    "}"
  ].join('\n');
  function pan24V1927Skin() {
    try {
      var h = (location.hostname || '').toLowerCase();
      if (h !== 'pan24.com' && h !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      var isHome = (path === '/' || path === '' || path === '/index.html');
      if (!isHome && !document.getElementById('collections') && !document.getElementById('p24m-root')) return;
      if (!html.classList.contains('p24-v1927')) html.classList.add('p24-v1927');
      if (document.getElementById('pan24-v1927-css')) return;
      var st = document.createElement('style');
      st.id = 'pan24-v1927-css';
      st.textContent = PAN24_V1927_CSS;
      (document.head || html).appendChild(st);
    } catch (_e) {}
  }
  function pan24V1927Collections() {
    try {
      if (!html.classList.contains('p24-v1927')) return;
      var titles = document.querySelectorAll('#collections article.col h3.col__title');
      for (var i = 0; i < titles.length; i++) {
        var t = titles[i];
        if (t.getAttribute('data-p24-v1927') === '1') continue;
        var card = t.parentNode;
        while (card && card.nodeType === 1 && !(card.tagName === 'ARTICLE' || (card.classList && card.classList.contains('col')))) { card = card.parentNode; }
        var media = (card && card.querySelector) ? card.querySelector('.col__media') : null;
        var href = media ? (media.getAttribute('href') || '') : '';
        if (!href) continue;
        if (t.querySelector('a')) { t.setAttribute('data-p24-v1927', '1'); continue; }
        var txt = (t.textContent || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        if (!txt) continue;
        while (t.firstChild) t.removeChild(t.firstChild);
        var a = document.createElement('a');
        a.setAttribute('href', href);
        a.className = 'p24-col-link';
        a.textContent = txt;
        t.appendChild(a);
        t.setAttribute('data-p24-v1927', '1');
      }
    } catch (_e) {}
  }
  function pan24V1927Watch() {
    try {
      pan24V1927Skin();
      pan24V1927Collections();
    } catch (_e) {}
  }
  pan24V1927Skin();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pan24V1927Watch);
  else pan24V1927Watch();
  window.addEventListener('load', pan24V1927Watch);
  setTimeout(pan24V1927Watch, 700);
  setTimeout(pan24V1927Watch, 2400);

  /* [V1924] 중복 Pretendard 제거 — Header Code 의 jsDelivr Pretendard <link> 삭제에 따른 안전망.
     아임웹 기본 Pretendard(vendor-cdn.imweb.me/fonts/pretendard) <link> 가 없는 페이지에서만 jsDelivr 폴백 1회 주입. */
  function pan24PretendardFallback() {
    try {
      var h = (location.hostname || '').toLowerCase();
      if (h !== 'pan24.com' && h !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      var ls = document.querySelectorAll('link[rel="stylesheet"]');
      for (var i = 0; i < ls.length; i++) {
        var href = ls[i].href || '';
        if (href.indexOf('vendor-cdn.imweb.me/fonts/pretendard') !== -1) return;
      }
      if (document.getElementById('pan24-pretendard-fallback')) return;
      var l = document.createElement('link');
      l.id = 'pan24-pretendard-fallback';
      l.rel = 'stylesheet';
      l.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css';
      (document.head || document.documentElement).appendChild(l);
    } catch (_e) {}
  }
  pan24PretendardFallback();

   /* ===== [V1924] v19.24 (2026-12-29a): 모바일 짧은 문구 치환 제거 — PC 5문구 그대로(3번째 '폴리카보네이트(고급 아크릴) 전면창' 통일)
      · 모바일(<=768px)은 가로 흐름 마퀴(2벌 복제 · 28초/1바퀴 · V194 CSS 끝 [V1924] 규칙), PC(>=769px)는 기존 정지 1줄 그대로.
      · 원문 텍스트는 data-orig 에 보존 */
   function pan24MarqueeMobText() {
     try {
       var PC_THIRD = '폴리카보네이트(고급 아크릴) 전면창';
       var apply = function () {
         try {
           var root = document.getElementById('p24m-root');
           if (!root) return;
           var lists = root.querySelectorAll('.marquee__list');
           for (var l = 0; l < lists.length; l++) {
             var lis = lists[l].children;
             for (var i = 0; i < lis.length; i++) {
               var li = lis[i];
               if (!li.hasAttribute('data-orig')) li.setAttribute('data-orig', li.textContent);
               var want = (i === 2) ? PC_THIRD : li.getAttribute('data-orig');
               if (li.textContent !== want) li.textContent = want;
             }
           }
         } catch (_eA) {}
       };
       apply();
       window.addEventListener('resize', apply);
       window.addEventListener('orientationchange', apply);
       window.addEventListener('load', apply);
       setTimeout(apply, 500);
       setTimeout(apply, 1600);
     } catch (_eB) {}
   }
   if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pan24MarqueeMobText);
   else pan24MarqueeMobText();
   window.addEventListener('load', pan24MarqueeMobText);

  /* ===== [V195] 2026-12-27: 스크롤 시 상단 로고 + 카테고리 메뉴 바 고정 =====================
     · PC: 최상단 #2f2f2f 유틸 바(40px) + PAN24 로고 행 + 10개 카테고리 메뉴 행 3단 모두 화면 상단에 붙어 따라온다 (v19.11 — 검은 띠도 고정, top 0 / 39px / 114px).
     · 모바일: 검은 상단 바(32px, fixed) 아래에 PAN24 로고 행(54px) + 카테고리 바가 붙어 따라온다 (v19.11 — top 0 / 31px / 84px · spacer 32px).
     · 아임웹 테마 scrollToFixed 는 홈·일반 페이지에서만 헤더에 붙고 제품 상세(/71·/60·/41 …)에서는 헤더에 안 붙는다.
       → 로더가 헤더 3요소(로고행 s681 · 메뉴행 7b4b4 · 모바일행 e4a50)의 테마 scrollToFixed 를 해제하고 모든 페이지에 같은 고정을 적용한다.
     · 고정 시 #doz_header_wrap 에 margin-bottom = 고정된 행 높이(--pan24-hdr-comp) 를 넣어 흐름 높이를 보전 → 레이아웃 점프 0.
     · --pan24-hdr-h(화면 맨 위 ~ 고정 헤더 맨 아래, PC 121px · 모바일 87px)를 html 에 올려
       위젯(.p24-topbar·.p24-aside) sticky top, 상세 탭바(_prod_detail_tab_fixed), 홈 앵커 scroll-margin 이 이 값을 쓴다.
     · 헤더는 #doz_header_wrap(테마 z 1000) 안에 있어 슬라이드 메뉴(9999·배경 1100) 아래, 본문·위젯(z 60~70) 위. */
  var PAN24_HDR_IDS = ['s201905235ce5ecb8dc643', 's201905235ce5ecb8dc681', 's201905235ce607c67b4b4', 's201905235ce5ecb8e4a50'];
  function pan24HeaderSticky() {
    try {
      if (window.__PAN24_HDR_STICKY__) return;
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      if (!document.getElementById('doz_header_wrap')) return;
      window.__PAN24_HDR_STICKY__ = true;
      var docEl = document.documentElement;
      var pcLogo = document.getElementById('s201905235ce5ecb8dc681');
      var pcMenu = document.getElementById('s201905235ce607c67b4b4');
      var pcUtil = document.getElementById('s201905235ce5ecb8dc643');
      var mobRow = document.getElementById('s201905235ce5ecb8e4a50');
      var mobTop = document.getElementById('pan24-mob-topbar');

      function neutral() {
        try {
          var $ = window.jQuery;
          for (var i = 0; i < PAN24_HDR_IDS.length; i++) {
            var el = document.getElementById(PAN24_HDR_IDS[i]);
            if (!el) continue;
            if ($) { try { $(el).removeData('ScrollToFixed'); $(el).off('.ScrollToFixed'); } catch (_e1) {} }
            var nx = el.nextElementSibling;
            if (nx && nx.className && String(nx.className).indexOf('spacer') !== -1 && nx.parentNode) nx.parentNode.removeChild(nx);
            el.style.position = ''; el.style.top = ''; el.style.left = ''; el.style.width = ''; el.style.zIndex = ''; el.style.marginLeft = '';
            if (el.classList) { el.classList.remove('scroll-to-fixed-fixed'); el.classList.add('_fixed_header_section'); }
            if (el.parentElement && el.parentElement.classList) el.parentElement.classList.remove('tansparent_bg');
          }
          /* v19.6: 모바일 카테고리 바(#mobile_carousel_menu)도 테마 scrollToFixed 해제 — 로더가 로고 행 바로 아래에 고정 */
          var mc = document.getElementById('mobile_carousel_menu');
          if (mc) {
            if ($) { try { $(mc).removeData('ScrollToFixed'); $(mc).off('.ScrollToFixed'); } catch (_e1b) {} }
            var mnx = mc.nextElementSibling;
            if (mnx && (mnx.id === 'spacer' || (mnx.className && String(mnx.className).indexOf('spacer') !== -1)) && mnx.parentNode) mnx.parentNode.removeChild(mnx);
            mc.style.position = ''; mc.style.top = ''; mc.style.left = ''; mc.style.width = ''; mc.style.zIndex = ''; mc.style.marginLeft = '';
          }
        } catch (_e2) {}
      }
      function themeAttached() {
        try {
          var $ = window.jQuery;
          if (!$) return false;
          for (var ti = 0; ti < PAN24_HDR_IDS.length; ti++) { if ($('#' + PAN24_HDR_IDS[ti]).data('ScrollToFixed')) return true; }
          return !!$('#mobile_carousel_menu').data('ScrollToFixed');
        } catch (_e3) { return false; }
      }
      function shown(el) {
        if (!el) return false;
        var r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }
      function hh(el) { if (!el) return 0; var r = el.getBoundingClientRect(); return Math.round(r.height * 100) / 100; }

      var ticking = false;
      function update() {
        ticking = false;
        try {
          if (!document.body) return;
          if (themeAttached()) neutral();
          var sy = window.pageYOffset || window.scrollY || docEl.scrollTop || 0;
          var hdrH = 0, comp = 0, menuTop = 0, top = 0, stuck = false, mobMenuTop = 0;
          if (shown(pcLogo) && shown(pcMenu)) {
            var logoH = hh(pcLogo), menuH = hh(pcMenu), utilH = shown(pcUtil) ? hh(pcUtil) : 0;
            /* v19.11: 최상단 검은 유틸 띠(dc643, top 0) → 로고 행(top = utilH - 1) → 카테고리 행(menuTop) 3단 고정.
               · --pan24-hdr-top = util 띠 실측 높이 - 1px (로고 행이 검은 띠 바로 아래 1px 겹침)
               · --pan24-hdr-comp = utilH + logoH + menuH (검은 띠도 fixed 라 흐름에서 빠지므로 함께 보전) */
            top = Math.max(0, utilH - 1);
            menuTop = Math.max(0, top + logoH - 1);
            hdrH = Math.round((menuTop + menuH) * 100) / 100;
            comp = Math.round((utilH + logoH + menuH) * 100) / 100;
            stuck = sy > 0;
          } else if (shown(mobRow)) {
            var rowH = hh(mobRow);
            var mtEl = document.getElementById('pan24-mob-topbar');
            var topH = (mtEl && shown(mtEl)) ? hh(mtEl) : 0;
            var mcEl = document.getElementById('mobile_carousel_menu') || document.getElementById('pan24-mob-catbar');
            var mcH = (mcEl && shown(mcEl)) ? hh(mcEl) : 0;
            /* v19.11: 모바일도 검은 상단 바(top 0 · fixed) + 로고 행(top = topH - 1) + 카테고리 바(mcEl) 로고 행 바로 아래 고정.
               · --pan24-hdr-top = topH - 1 (로고 행이 검은 바 바로 아래 1px 겹침)
               · --pan24-hdr-mobmenu-top = top + rowH - 1
               · spacer(#pan24-mob-topbar-space 32px)가 이미 흐름 32px 를 점유 → comp = rowH + mcH 만 보전 */
            top = Math.max(0, topH - 1);
            mobMenuTop = Math.max(0, top + rowH - 1);
            menuTop = 0;
            hdrH = Math.round(((mcH > 0 ? (mobMenuTop + mcH) : (top + rowH))) * 100) / 100;
            comp = Math.round(((mcH > 0 ? (rowH + mcH) : rowH)) * 100) / 100;
            stuck = sy > 0;
          } else {
            return;
          }
          docEl.style.setProperty('--pan24-hdr-h', hdrH + 'px');
          docEl.style.setProperty('--pan24-hdr-comp', comp + 'px');
          docEl.style.setProperty('--pan24-hdr-menu-top', menuTop + 'px');
          docEl.style.setProperty('--pan24-hdr-top', top + 'px');
          docEl.style.setProperty('--pan24-hdr-mobmenu-top', mobMenuTop + 'px');
          docEl.classList.add('pan24-hdr-on');
          if (stuck) docEl.classList.add('pan24-hdr-stuck'); else docEl.classList.remove('pan24-hdr-stuck');
        } catch (_e4) {}
      }
      window.__PAN24_HDR_UPDATE__ = update;
      function onScroll() {
        if (window.requestAnimationFrame) { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
        else update();
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      window.addEventListener('orientationchange', onScroll);
      function late() { neutral(); update(); }
      if (document.readyState === 'complete') late();
      else window.addEventListener('load', late);
      window.addEventListener('pageshow', function () { setTimeout(late, 0); });
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', update);
      else update();
      setTimeout(late, 600);
      setTimeout(late, 1800);
    } catch (_e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pan24HeaderSticky);
  else pan24HeaderSticky();
  window.addEventListener('load', pan24HeaderSticky);

  var guardReleased = false;
  var CURTAIN_ID = 'pan24-soft-curtain';
  var CURTAIN_CSS_ID = 'pan24-curtain-css';
  var CURTAIN_CSS = "#pan24-soft-curtain{position:fixed;top:0;left:0;right:0;bottom:0;margin:0;padding:0;border:0;background:#FAF9F5;z-index:2147483000;opacity:1;transition:opacity 180ms ease;display:flex;align-items:center;justify-content:center;box-sizing:border-box;}#pan24-soft-curtain.pan24-sc-out{opacity:0 !important;pointer-events:none !important;}#pan24-soft-curtain .pan24-sc-box{display:flex;flex-direction:column;align-items:center;gap:12px;font-family:-apple-system,BlinkMacSystemFont,'Pretendard','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:13px;font-weight:500;letter-spacing:.02em;line-height:1.2;color:#8B8474;}#pan24-soft-curtain .pan24-sc-spin{display:block;width:22px;height:22px;border-radius:50%;border:2px solid #E7E2D4;border-top-color:#A69B7D;box-sizing:border-box;animation:pan24scspin .7s linear infinite;}#pan24-soft-curtain .pan24-sc-bar{position:absolute;left:0;top:0;width:100%;height:3px;overflow:hidden;background:rgba(166,155,125,.18);}#pan24-soft-curtain .pan24-sc-bar i{position:absolute;top:0;left:0;width:32%;height:100%;background:#B3A98C;border-radius:0 3px 3px 0;animation:pan24scbar 1.1s ease-in-out infinite;}@keyframes pan24scspin{to{transform:rotate(360deg)}}@keyframes pan24scbar{0%{left:-34%}100%{left:100%}}@media (prefers-reduced-motion:reduce){#pan24-soft-curtain .pan24-sc-spin{animation:none;}#pan24-soft-curtain .pan24-sc-bar i{animation:none;left:34%;}}";

  /* ===== [L] v1.5 (2026-12-26h): 7개 라인업 메뉴·버튼 → 대표 주문서 직통 연결 + v18 푸터 주입 =====
     · /71 /60 /41 /43 /44 /45 /47 — 정확히 이 7개 pathname(끝에 '/' 하나만 더 허용)만
       같은 경로 '/71/?idx=204' 형태로 href만 교체한다. (하위 경로 /71/xxx 는 건드리지 않음)
     · search 에 idx= 가 이미 있으면 절대 건드리지 않음(기존 특정 상품 링크 보존).
       그 밖의 쿼리·해시는 그대로 두고 idx= 만 덧붙인다.
     · 동일 오리진(pan24.com / www.pan24.com) + data-pan24-mode="live" 또는 ?pan24_new=1 에서만,
       /admin 에서는 절대 동작하지 않는다.
     · idx 있는 대상 143개 상품 페이지가 아니어도(홈·목록·게시판) 실행돼야 하므로 idx 라우트 블록보다 먼저 호출한다.
     · DOMContentLoaded 전체 스캔 + MutationObserver(추가 노드/ href 변경) + 캡처 click 리스너(안전망).
     · 같은 1회 배포에 v18 푸터(#pan24-foot-v18)도 1회 주입한다(기존 아임웹 푸터는 Header Code CSS로 숨김).
     · v1.6 (2026-12-26i): 1000P 적립 말풍선 숨김 제거(아임웹 원래 파란 말풍선 복구) · 홈 '어떤 공간에 걸까' 4컷 밝기 보정본 교체 · PC 알루미늄액자(/71) 소메뉴 숨김 클래스(pan24-nosub) 부여.
     · v1.7 (2026-12-26j): 모바일(<=991px) 최상단 #2f2f2f 얇은 상단 바(판24는 단 하나의 제품도 소중히 제작합니다) 1회 주입 — PC 헤더의 검은 유틸리티 바가 모바일 헤더에 없어서.
       베스트 셀러 5번(우드 중형 내추럴) ↔ 6번(알루미늄 일반형 화이트) DOM 노드 통째로 교환(PC·모바일 공통, 이름·가격·별점·이미지·링크 세트 이동). */
  var PAN24_DIRECT_IDX = {'/71': 584, '/75': 585, '/60': 586, '/41': 90, '/43': 33, '/44': 44, '/45': 30, '/47': 92};
  var PAN24_FOOTER_HTML = [
    '<footer id="pan24-foot-v18" class="p24f" aria-label="판24 푸터">',
    '<div class="p24f__in">',
    '<div class="p24f__top">',
    '<div class="p24f__brand">',
    '<p class="p24f__wm">PAN24</p>',
    '<p class="p24f__line">내 사진에 꼭 맞는 크기로 인화해, 완성된 액자로 보내드립니다.</p>',
    '<nav class="p24f__nav" aria-label="푸터 메뉴">',
    '<a href="/71/?idx=584">알루미늄액자</a>',
    '<a href="/60/?idx=586">우드액자</a>',
    '<a href="/85">아트프린트</a>',
    '<a href="/41/?idx=90">무테캔버스액자</a>',
    '<a href="/43/?idx=33">오픈개폐형액자</a>',
    '<a href="/44/?idx=44">아크릴액자</a>',
    '<a href="/45/?idx=30">출력/보드/X배너/브로마이드</a>',
    '<a href="/47/?idx=92">학회포스터</a>',
    '<a href="/51">커뮤니티</a>',
    '<a href="/50">개인결제</a>',
    '</nav>',
    '<p class="p24f__util">',
    '<a href="/54">오시는 길</a>',
    '<a href="/59">회사소개</a>',
    '<a href="/coa">작품 보증서 발급</a>',
    '<a href="/exhibitions">전시 일정</a>',
    '<a href="/?mode=policy">이용약관</a>',
    '<a href="/?mode=privacy">개인정보처리방침</a>',
    '</p>',
    '</div>',
    '<dl class="p24f__contact">',
    '<div><dt>전화</dt><dd><a href="tel:031-975-0628">031-975-0628</a></dd></div>',
    '<div><dt>이메일</dt><dd><a href="mailto:intu669@naver.com">intu669@naver.com</a></dd></div>',
    '<div><dt>상담시간</dt><dd>평일 09:00~18:00 · 토요일 09:00~13:00(전화상담)<br>일요일·공휴일 휴무 · 점심 12:00~13:00</dd></div>',
    '</dl>',
    '</div>',
    '<div class="p24f__biz">',
    '<p><strong>판24</strong> · 대표 정승욱 · 사업자등록번호 <span class="p24f__nw">512-12-21364</span></p>',
    '<p>전화 <span class="p24f__nw">031-975-0628</span> · 팩스 <span class="p24f__nw">031-975-0629</span></p>',
    '<p>주소 경기도 파주시 가온로 205 · 공장 경기도 파주시 탄현면 장릉로 30-7 1동, 2동</p>',
    '<p>통신판매업신고번호 2025-경기파주-4383호 · 개인정보관리책임자 정승욱</p>',
    '<p class="p24f__copy">© 2026 PAN24 · <span class="p24f__host">Hosting by (주)아임웹</span></p>',
    '</div>',
    '</div>',
    '</footer>'
  ].join('');

  function pan24DirectHref(cur) {
    if (cur == null) return null;
    var raw = String(cur).replace(/^\s+|\s+$/g, '');
    if (!raw || raw.charAt(0) === '#') return null;
    if (/^(javascript|mailto|tel|sms|data|blob):/i.test(raw)) return null;
    var u;
    try { u = new URL(raw, location.href); } catch (_e) { return null; }
    var host = (u.hostname || '').toLowerCase();
    if (host !== 'pan24.com' && host !== 'www.pan24.com') return null;
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    var p = u.pathname || '';
    var key = (p.length > 1 && p.charAt(p.length - 1) === '/') ? p.slice(0, -1) : p;
    if (!Object.prototype.hasOwnProperty.call(PAN24_DIRECT_IDX, key)) return null;
    if (p !== key && p !== key + '/') return null;   /* /71/xxx 같은 하위 경로는 제외 */
    var s = u.search || '';
    if (/[?&]idx=/i.test(s)) return null;            /* 이미 idx= 있으면 절대 건드리지 않음 */
    if (/[?&]page=/i.test(s)) return null;           /* 목록 페이지 페이징(?page=) 링크는 목록 유지(주문서로 덮지 않음) */
    var q = (s && s !== '?') ? s : '';
    var sep = q ? (q.charAt(q.length - 1) === '&' ? '' : '&') : '?';
    var tail = q + sep + 'idx=' + PAN24_DIRECT_IDX[key] + (u.hash || '');
    var outPath = key + '/';
    var isAbs = /^(https?:)?\/\//i.test(raw);
    return isAbs ? (u.origin + outPath + tail) : (outPath + tail);
  }

  /* [S] v1.6 (2026-12-26i): 홈 '어떤 공간에 걸까' 4컷 밝기 보정본(jsDelivr spaces/) 교체.
     · 아임웹 홈 위젯 HTML 은 그대로 두고, 로더가 준비되자마자 img[data-slot="space-*"] 의 src 만 바꾼다.
     · 4장 모두 loading="lazy" + 접힌 아래 섹션이라 화면에 보이기 전에 교체 완료 → 깜박임 없음.
     · 주소는 Header Code 가 넘겨주는 data-pan24-base(@SHA/) 를 그대로 쓴다.
     · v19.30 (2026-12-30a): 새 공간 연출 4장(1280×800 16:10 WebP → spaces/<slot>.webp) + 카드 문구·팔레트·alt 갱신.
       위젯 HTML 이 이미 .../spaces/<slot>.webp 를 가리키면(하이브리드 B안) 다시 쓰지 않는다. 구 .jpg 는 GitHub 에 롤백용으로 남김. */
  var PAN24_SPACES = {'space-living':1, 'space-gallery':1, 'space-lobby':1, 'space-office':1};
  /* [V1930] 새 사진에 맞춘 카드 문구·팔레트 점 3색·alt (대표님 확정: 02 '갤러리' → '매장·식당') */
  var PAN24_SPACE_TEXT = {
    'space-living': { name: '거실', desc: '원목 콘솔 위 블랙 알루미늄 액자에 담은 해바라기', alt: '밝은 베이지 벽 앞 원목 콘솔 위에 놓인 블랙 알루미늄 액자와 해바라기 그림', pal: ['#1E1E20', '#E5B519', '#C7AE8D'] },
    'space-gallery': { name: '매장·식당', desc: '한식당 벽면에 걸린 월넛우드 관액자와 대형 서예 작품', alt: '한식당 벽면에 걸린 월넛우드 관액자와 대형 서예 작품, 아래 식탁과 의자', pal: ['#4B3621', '#EDE6D6', '#1F1F1F'] },
    'space-lobby': { name: '로비', desc: '밝은 리셉션 벽에 걸린 무테캔버스 연혁 보드', alt: '밝은 리셉션 벽에 걸린 무테캔버스 연혁 보드, 왼쪽 화분과 오른쪽 창가', pal: ['#FFFFFF', '#D8D8D8', '#1A1A1A'] },
    'space-office': { name: '오피스·회의실', desc: '회의실 벽에 걸린 대형 화이트 알루미늄 세계지도', alt: '회의실 벽에 걸린 대형 화이트 알루미늄 액자의 세계지도, 아래 원목 콘솔과 의자', pal: ['#E5E5E5', '#9FC5E8', '#C9B79C'] }
  };
  var PAN24_SPACE_LEAD = '같은 액자도 공간에 따라 전혀 다른 표정이 됩니다. 거실·매장·로비·오피스 네 가지 설치 연출을 먼저 만나보세요.';
  function pan24SpaceCss() {
    try {
      if (document.getElementById('pan24-v1930-css')) return;
      var st = document.createElement('style');
      st.id = 'pan24-v1930-css';
      st.textContent = '#p24m-root #spaces .space__media img{object-position:center center !important;}';
      (document.head || document.documentElement).appendChild(st);
    } catch (_e) {}
  }
  function pan24SpaceCopy(img, slot) {
    try {
      var t = PAN24_SPACE_TEXT[slot];
      if (!t) return;
      if (img.getAttribute('alt') !== t.alt) img.setAttribute('alt', t.alt);
      var art = (img.closest ? img.closest('.space') : null) || (img.parentNode && img.parentNode.parentNode && img.parentNode.parentNode.tagName === 'ARTICLE' ? img.parentNode.parentNode : null);
      if (!art) return;
      var nm = art.querySelector('.space__name');
      if (nm && nm.textContent !== t.name) nm.textContent = t.name;
      var ds = art.querySelector('.space__desc');
      if (ds && ds.textContent !== t.desc) ds.textContent = t.desc;
      var dots = art.querySelectorAll('.space__pal i');
      for (var k = 0; k < dots.length && k < t.pal.length; k++) {
        if (dots[k].getAttribute('data-p24-pal') !== t.pal[k]) {
          dots[k].style.background = t.pal[k];
          dots[k].setAttribute('data-p24-pal', t.pal[k]);
        }
      }
    } catch (_e) {}
  }
  function pan24SwapSpaces(base, stats) {
    try {
      pan24SpaceCss();
      var lead = document.querySelector('#spaces .sec__lead');
      if (lead && lead.textContent !== PAN24_SPACE_LEAD) lead.textContent = PAN24_SPACE_LEAD;
      var list = document.querySelectorAll('img[data-slot^="space-"]');
      for (var i = 0; i < list.length; i++) {
        var img = list[i];
        var slot = img.getAttribute('data-slot');
        if (!slot || !PAN24_SPACES[slot]) continue;
        pan24SpaceCopy(img, slot);
        if (!base) continue;
        var cur = img.getAttribute('src') || '';
        if (cur.indexOf('spaces/' + slot + '.webp') !== -1) continue;
        img.setAttribute('src', base + 'spaces/' + slot + '.webp');
        if (stats) stats.spaces++;
      }
    } catch (_e) {}
  }

  /* [M] v1.6 (2026-12-26i): PC 헤더 '알루미늄액자'(/71) 드롭다운 소메뉴만 숨김 — Header Code CSS :has() 의 JS 폴백.
     · 커뮤니티(/51) 하위 메뉴와 회원(Alarm/마이페이지/로그아웃) 드롭다운은 건드리지 않는다. */
  function pan24MarkNoSub(stats) {
    try {
      var list = document.querySelectorAll('#s201905235ce607c67b4b4 .viewport-nav.desktop > li.dropdown');
      for (var i = 0; i < list.length; i++) {
        var li = list[i];
        var a = null;
        for (var k = 0; k < li.children.length; k++) {
          if (li.children[k].tagName === 'A') { a = li.children[k]; break; }
        }
        var href = a ? (a.getAttribute('href') || '') : '';
        if (href.indexOf('/71') !== -1 && !li.classList.contains('pan24-nosub')) {
          li.classList.add('pan24-nosub');
          if (stats) stats.nosub++;
        }
      }
    } catch (_e) {}
  }

  /* [T] v1.7 (2026-12-26j): 모바일 최상단 #2f2f2f 얇은 상단 바 1회 주입.
     · 아임웹 PC 헤더(#inline_header_normal)의 검은 유틸리티 바(#s201905235ce5ecb8dc643)는 모바일(<=991px)에서 통째로 display:none 이라 안 보인다.
     · 그래서 #inline_header_mobile 맨 앞에 바(#pan24-mob-topbar, position:fixed top:0 · v19.11 복원) + 자리표시(#pan24-mob-topbar-space, 32px · v19.11 복원)를 한 번만 넣는다(중복 0).
     · 높이·색·글자는 Header Code CSS(@media max-width 991px)가 담당. PC(>=992px)에서는 둘 다 display:none. */
  /* v19.6(M1): 모바일 최상단 검정 바 = v15 스타일 — 좌측 로그인 | 회원가입 | 장바구니(아임웹 PC 유틸 바 #s...dc643 의 로그인 위젯을 그대로 복제 → 로그인 상태에선 테마가 렌더한 로그아웃/마이페이지 등이 자연스럽게 따라옴)
     · 우측 파란 말풍선 '바로 쓰는 1000P 적립!' (회원가입과 같은 동작). 스크롤 시 검정 바는 in-flow 라 위로 사라진다. */
  function pan24Logged() {
    try {
      var g = document.querySelector('#inline_header_mobile .member-info.guest, #mobile_slide_menu_wrap .member-info.guest, .member-info.guest');
      if (g) return false;
      if (document.querySelector('.member-info')) return true;
      if (document.querySelector('#s201905235ce5ecb8dc643 a[href*="logout"], #s201905235ce5ecb8dc643 a[href*="mypage"]')) return true;
      return false;
    } catch (_e) { return false; }
  }
  function pan24MobileTopbar(stats) {
    try {
      var ih0 = document.getElementById('inline_header_mobile');
      if (document.getElementById('pan24-mob-topbar')) {
        /* v19.11: 바는 이미 있는데 spacer 가 없으면(구버전 로더로 만든 상태) 한 번 채운다 */
        if (ih0 && !document.getElementById('pan24-mob-topbar-space')) {
          var sp0 = document.createElement('div'); sp0.id = 'pan24-mob-topbar-space'; sp0.setAttribute('aria-hidden', 'true');
          var b0 = document.getElementById('pan24-mob-topbar');
          ih0.insertBefore(sp0, b0.nextSibling);
        }
        return;
      }
      var ih = ih0;
      if (!ih) return;
      var bar = document.createElement('div');
      bar.id = 'pan24-mob-topbar';
      bar.setAttribute('role', 'presentation');
      var left = document.createElement('div');
      left.className = 'p24mt__l';
      var src = document.querySelector('#s201905235ce5ecb8dc643 [data-widget-type="inline_login_btn"] .btn-wrap') || document.querySelector('#doz_header_wrap [data-widget-type="inline_login_btn"] .btn-wrap');
      var joinOnclick = '';
      if (src) {
        var items = src.querySelectorAll('.login_btn_item');
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          var a0 = it.querySelector('a');
          if (!a0) {
            if (it.querySelector('.line')) { var sep = document.createElement('span'); sep.className = 'p24mt__sep'; left.appendChild(sep); }
            continue;
          }
          var txt = (a0.textContent || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
          if (!txt) continue;
          var cp = a0.cloneNode(true);
          cp.removeAttribute('data-toggle'); cp.removeAttribute('data-placement'); cp.removeAttribute('data-original-title'); cp.removeAttribute('title'); cp.className = 'p24mt__a';
          if ((cp.getAttribute('onclick') || '').indexOf('openJoinPatternChoice') !== -1) joinOnclick = cp.getAttribute('onclick');
          if (cp.querySelector('.text')) cp.querySelector('.text').className = 'text';
          left.appendChild(cp);
        }
      } else {
        var lg = pan24Logged();
        left.innerHTML = '<a class="p24mt__a" href="' + (lg ? '/logout' : '/login') + '"><span class="text">' + (lg ? '로그아웃' : '로그인') + '</span></a>'
          + '<span class="p24mt__sep"></span><a class="p24mt__a" href="/shop_cart"><span class="text">장바구니</span></a>';
      }
      bar.appendChild(left);
      var tip = document.createElement('a');
      tip.className = 'p24mt__tip';
      tip.textContent = '바로 쓰는 1000P 적립!';
      if (joinOnclick) tip.setAttribute('onclick', joinOnclick);
      tip.setAttribute('href', joinOnclick ? 'javascript:;' : '/login');
      bar.appendChild(tip);
      ih.insertBefore(bar, ih.firstChild);
      /* v19.11: 최상단 검은 바가 fixed(top 0) 라 흐름 32px 를 spacer 로 점유 (중복 생성 0) */
      if (!document.getElementById('pan24-mob-topbar-space')) {
        var sp = document.createElement('div'); sp.id = 'pan24-mob-topbar-space'; sp.setAttribute('aria-hidden', 'true');
        ih.insertBefore(sp, bar.nextSibling);
      }
      if (stats) stats.topbar = 1;
    } catch (_e) {}
  }
  /* v19.6(M1): 모바일 로고 줄 우측에 회원 아이콘(→ /login, 로그인 시 /shop_mypage) — 기존 쇼핑백(+검색) 왼쪽에 추가 */
  function pan24MobHeaderIcons(stats) {
    try {
      if (document.getElementById('pan24-mob-account')) return;
      var row = document.getElementById('s201905235ce5ecb8e4a50');
      if (!row) return;
      var right = row.querySelector('.inline-col-group-right');
      if (!right) return;
      var logged = pan24Logged();
      var col = document.createElement('div');
      col.setAttribute('data-type', 'grid');
      col.className = 'inline-col pan24-mob-iccol';
      var wrap = document.createElement('div');
      wrap.className = 'pan24-mob-icwrap';
      var a = document.createElement('a');
      a.className = 'pan24-mob-ic';
      a.id = 'pan24-mob-account';
      a.href = logged ? '/shop_mypage' : '/login';
      a.setAttribute('aria-label', logged ? '마이페이지' : '로그인');
      a.innerHTML = PAN24_HDR_ICON_ACC;
      wrap.appendChild(a); col.appendChild(wrap);
      right.insertBefore(col, right.firstChild);
      if (stats) stats.mobAcc = 1;
    } catch (_e) {}
  }

  /* [H] v1.9 (2026-12-26q): PC 헤더 오른쪽(Search 옆) 회원(→/login 또는 로그인 시 /mypage)·장바구니(→/shop_cart) 아이콘 2개.
     · 모바일 헤더에는 이미 장바구니/검색 아이콘이 있어서 PC(>=992px)에서만 보이게 Header Code CSS 가 #pan24-hdr-icons 를 숨긴다.
     · 선 SVG 아이콘은 main-v2(index.html) 헤더의 회원·쇼핑백 아이콘과 같은 모양(24x24, stroke 1.6, round). */
  var PAN24_HDR_ICON_ACC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 19.5c1.2-3.4 3.9-5.2 7.2-5.2s6 1.8 7.2 5.2"/></svg>';
  var PAN24_HDR_ICON_CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.2h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>';
  function pan24PcHeaderIcons(stats) {
    try {
      if (document.getElementById('pan24-hdr-icons')) return;
      var row = document.getElementById('s201905235ce5ecb8dc681');
      if (!row) return;
      var col = row.querySelector('.inline-col-group-right .inline-col');
      if (!col) return;
      var logged = pan24Logged();
      var wrap = document.createElement('div');
      wrap.id = 'pan24-hdr-icons';
      wrap.setAttribute('role', 'group');
      wrap.setAttribute('aria-label', '회원 · 장바구니');
      var accHref = logged ? '/shop_mypage' : '/login';
      var accLabel = logged ? '마이페이지' : '로그인';
      wrap.innerHTML = '<a class="pan24-hdr-ic" id="pan24-hdr-account" href="' + accHref + '" aria-label="' + accLabel + '">' + PAN24_HDR_ICON_ACC + '</a>'
        + '<a class="pan24-hdr-ic" id="pan24-hdr-cart" href="/shop_cart" aria-label="장바구니">' + PAN24_HDR_ICON_CART + '</a>';
      col.appendChild(wrap);
      if (stats) stats.hdrIcons = 1;
    } catch (_e) {}
  }

  /* [B] v1.7 (2026-12-26j): 베스트 셀러 5번 ↔ 6번 위치 교환.
     · 5번 '우드액자 중형 내추럴' 바로 뒤에 6번 '알루미늄 일반형 화이트'가 있으면 화이트 노드를 통째로 내추럴 앞으로 옮긴다.
     · .prod 한 덩어리(href·이미지·가격·별점·상품명)가 세트로 움직여 PC 그리드·모바일 스와이프 둘 다 ⑤ 화이트 ⑥ 내추럴. 이미 바뀌었으면 아무것도 안 함. */
  function pan24SwapBest(stats) {
    try {
      var track = document.querySelector('#p24m-root #best #prodTrack');
      if (!track) return;
      var list = [], i;
      for (i = 0; i < track.children.length; i++) {
        var c = track.children[i];
        if (c.classList && c.classList.contains('prod')) list.push(c);
      }
      if (list.length < 6) return;
      var natural = null, white = null, idxN = -1, idxW = -1;
      for (i = 0; i < list.length; i++) {
        var nm = list[i].querySelector('.prod__name');
        var t = nm ? (nm.textContent || '') : '';
        t = t.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
        if (t.indexOf('중형 내추럴') !== -1) { natural = list[i]; idxN = i; }
        if (t.indexOf('일반형 화이트') !== -1) { white = list[i]; idxW = i; }
      }
      if (!natural || !white) return;
      if (idxW === idxN + 1) {
        track.insertBefore(white, natural);
        if (stats) stats.bestSwap = 1;
      }
    } catch (_e) {}
  }

  /* [PF] v19.14 (2026-12-28): 홈 '#portfolio .pf-grid' — 게시판 /64 최신 15건 자동 연동(syncPortfolioFromBoard).
     · pan24.com/www.pan24.com 동일 오리진 + /admin 제외, '#portfolio .pf-grid' 가 있는 홈에서만 실행.
     · fetch('/64', {credentials:'same-origin', cache:'no-cache'}) → DOMParser(text/html) → a.post_link_wrap 에서
       idx 중복 제거·최대 15건 추출 (idx · .card-thumbnail-wrap 배경 url · .title-block em(.notice-block 제외) · 제목).
     · 검증 가드: 파싱 성공 5건 미만이거나 fetch/파싱 실패면 기존 정적 15장을 그대로 두고 아무것도 덮어쓰지 않는다.
     · 기존 카드 idx 목록과 다를 때만 DOM API(createElement/textContent — innerHTML 문자열 주입 없음)로 교체.
       기존 카드와 같은 마크업·클래스: article.pf-card > a.pf-card__media > img + h3.pf-card__title > a > em + 제목. */
  /* [PF] v19.15: /64 게시판 HTML 을 한 번만 가져와 #portfolio(15건) 와 하단 Instagram(.cs__iggrid 6컷)이 같은 응답을 재사용한다. */
  /* [V1924] v19.24 (2026-12-29a): 홈 자동연동 fetch 지연 로드 + sessionStorage 5분 캐시.
     · 첫 로드에서 /64·/51·/52·/67 HTML 전체(합계 약 1.84MB)를 바로 받지 않는다.
       해당 섹션이 뷰포트 500px 앞에 올 때(IntersectionObserver rootMargin '500px 0px')만 1회 요청.
       미지원/실패 시 requestIdleCallback(timeout 2500) → setTimeout 2500 폴백.
     · 같은 탭 재방문(5분 TTL 300,000ms)은 파싱된 소형 JSON 만 sessionStorage 에 저장해 재사용(HTML 통째 저장 0).
     · 캐시·fetch·파싱 실패면 조용히 기존 정적 폴백(15장·6컷·7행)을 그대로 둔다. */
  var P24_BCACHE_PREFIX = 'p24bc1:';
  var P24_BCACHE_TTL = 300000;
  function pan24CacheGet(path) {
    try {
      var raw = sessionStorage.getItem(P24_BCACHE_PREFIX + path);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || typeof o.t !== 'number') return null;
      var age = Date.now() - o.t;
      if (age < 0 || age > P24_BCACHE_TTL) { try { sessionStorage.removeItem(P24_BCACHE_PREFIX + path); } catch (_e0) {} return null; }
      return o.d || null;
    } catch (_e) { return null; }
  }
  function pan24CacheSet(path, data) {
    try {
      if (!data) return;
      sessionStorage.setItem(P24_BCACHE_PREFIX + path, JSON.stringify({ t: Date.now(), d: data }));
    } catch (_e) {}
  }
  function pan24WhenNear(el, cb) {
    var fired = false;
    function fire() { if (fired) return; fired = true; try { cb(); } catch (_e) {} }
    try {
      if (el && window.IntersectionObserver) {
        var io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i] && entries[i].isIntersecting) { try { io.disconnect(); } catch (_e0) {} fire(); return; }
          }
        }, { rootMargin: '500px 0px' });
        io.observe(el);
        return;
      }
    } catch (_e1) {}
    try {
      if (window.requestIdleCallback) { window.requestIdleCallback(function () { fire(); }, { timeout: 2500 }); return; }
    } catch (_e2) {}
    setTimeout(fire, 2500);
  }
  function pan24Trim(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  var __p24Board64Promise = null;
  function pan24FetchBoard64() {
    if (!__p24Board64Promise) {
      __p24Board64Promise = fetch('/64', { credentials: 'same-origin', cache: 'no-cache' })
        .then(function (res) {
          if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : '?'));
          return res.text();
        });
      try { __p24Board64Promise.catch(function () { __p24Board64Promise = null; }); } catch (_e0) {}
    }
    return __p24Board64Promise;
  }

  /* /64 응답 Document 에서 포트폴리오 15건 추출 */
  function pan24ExtractPfItems(doc) {
    var out = [], seen = {}, i, j;
    if (!doc) return out;
    var links = doc.querySelectorAll('a.post_link_wrap');
    for (i = 0; i < links.length && out.length < 15; i++) {
      var a = links[i];
      var m = /[?&]idx=(\d+)/.exec(a.getAttribute('href') || '');
      if (!m) continue;
      var idx = m[1];
      if (seen[idx]) continue;
      var th = a.querySelector('.card-thumbnail-wrap');
      var um = th ? /url\(\s*["']?(https:\/\/[^"')]+)/i.exec(th.getAttribute('style') || '') : null;
      if (!um) continue;
      var tb = a.querySelector('.title-block');
      if (!tb) continue;
      var cat = '', ems = tb.querySelectorAll('em');
      for (j = 0; j < ems.length; j++) {
        var cls = ' ' + (ems[j].getAttribute('class') || '') + ' ';
        if (cls.indexOf(' notice-block ') !== -1) continue;
        cat = pan24Trim(ems[j].textContent);
        if (cat) break;
      }
      var cl = tb.cloneNode(true);
      var rm = cl.querySelectorAll('em, span');
      for (j = 0; j < rm.length; j++) { if (rm[j].parentNode) rm[j].parentNode.removeChild(rm[j]); }
      var title = pan24Trim(cl.textContent);
      if (!title) continue;
      seen[idx] = 1;
      out.push({ idx: idx, thumb: um[1], cat: cat, title: title });
    }
    return out;
  }

  /* /64 응답 Document 에서 아임웹 인스타 위젯(a.item_container) 최신 6컷 원본 추출(적용 시 현재 그리드와 비교) */
  function pan24ExtractIgRaw(doc) {
    var out = [], seen = {}, i;
    if (!doc) return out;
    var nodes = doc.querySelectorAll('a.item_container');
    for (i = 0; i < nodes.length && out.length < 8; i++) {
      var a = nodes[i];
      var href = pan24Trim(a.getAttribute('href') || '');
      if (!/^https:\/\/(www\.)?instagram\.com\//.test(href)) continue;
      if (seen[href]) continue;
      var iw = a.querySelector('.img_wrap') || a.querySelector('[data-src]');
      var cdn = '';
      if (iw) {
        cdn = pan24Trim(iw.getAttribute('data-src') || '');
        if (!cdn) {
          var um = /url\(\s*["']?(https:\/\/[^"')]+)/i.exec(iw.getAttribute('style') || '');
          cdn = um ? um[1] : '';
        }
      }
      if (!/^https:\/\//.test(cdn)) cdn = '';
      var capEl = a.querySelector('.text_wrap p.title') || a.querySelector('.text_wrap');
      var line = '', txt = capEl ? (capEl.textContent || '') : '', lines = txt.split(/\r?\n/);
      for (var k = 0; k < lines.length; k++) { var t = pan24Trim(lines[k]); if (t) { line = t; break; } }
      if (line.length > 80) line = line.slice(0, 78) + '…';
      seen[href] = 1;
      out.push({ href: href, cdn: cdn, line: line, reel: href.indexOf('/reel/') !== -1 });
    }
    return out;
  }

  /* /64 데이터 { pf: [...15], ig: [...6] } — 캐시(5분) 우선, 없으면 fetch 1회 → 파싱 → 캐시 */
  var __p24Board64DataPromise = null;
  function pan24Board64Data() {
    var cached = pan24CacheGet('/64');
    if (cached && cached.pf && cached.pf.length >= 5) return Promise.resolve(cached);
    if (__p24Board64DataPromise) return __p24Board64DataPromise;
    __p24Board64DataPromise = pan24FetchBoard64()
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        if (!doc) throw new Error('parse failed');
        var pf = pan24ExtractPfItems(doc);
        var ig = pan24ExtractIgRaw(doc);
        var data = { pf: pf, ig: ig };
        if (pf && pf.length >= 5) pan24CacheSet('/64', data);
        return data;
      })
      .catch(function (e) { __p24Board64DataPromise = null; throw e; });
    return __p24Board64DataPromise;
  }

  function pan24SyncPortfolio(stats) {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      if (!window.fetch || !window.DOMParser) return;
      if (window.__PAN24_PF_SYNC__) return;
      var isHome = (path === '/' || path === '/index.html');
      if (!document.querySelector('#portfolio .pf-grid')) {
        if (!isHome) return;
        var w = window.__PAN24_PF_SYNC_WAIT__ || 0;
        if (w < 24) { window.__PAN24_PF_SYNC_WAIT__ = w + 1; setTimeout(function () { pan24SyncPortfolio(stats); }, 250); }
        return;
      }
      window.__PAN24_PF_SYNC__ = true;

      function boardHref(idx) { return 'https://www.pan24.com/64/?idx=' + idx + '&bmode=view'; }

      function buildCard(it) {
        var href = boardHref(it.idx);
        var catPlain = pan24Trim(it.cat.replace(/^\[/, '').replace(/\]$/, ''));
        var label = pan24Trim((catPlain ? catPlain + ' ' : '') + it.title);
        var art = document.createElement('article');
        art.className = 'pf-card';
        var media = document.createElement('a');
        media.className = 'pf-card__media';
        media.setAttribute('href', href);
        media.setAttribute('aria-label', label + ' 보기');
        var img = document.createElement('img');
        img.setAttribute('src', it.thumb);
        img.setAttribute('alt', label);
        img.setAttribute('loading', 'lazy');
        img.setAttribute('decoding', 'async');
        media.appendChild(img);
        art.appendChild(media);
        var h3 = document.createElement('h3');
        h3.className = 'pf-card__title';
        var link = document.createElement('a');
        link.setAttribute('href', href);
        if (it.cat) {
          var em = document.createElement('em');
          em.textContent = it.cat;
          link.appendChild(em);
          link.appendChild(document.createTextNode(' ' + it.title));
        } else {
          link.appendChild(document.createTextNode(it.title));
        }
        h3.appendChild(link);
        art.appendChild(h3);
        return art;
      }

      function applyItems(items) {
        var grid = document.querySelector('#portfolio .pf-grid');
        if (!grid) return;
        var arts = grid.querySelectorAll('article.pf-card'), oldIds = [], i;
        for (i = 0; i < arts.length; i++) {
          var ha = arts[i].querySelector('a[href]');
          var hm = ha ? /[?&]idx=(\d+)/.exec(ha.getAttribute('href') || '') : null;
          oldIds.push(hm ? hm[1] : '');
        }
        var same = oldIds.length === items.length;
        if (same) {
          for (i = 0; i < items.length; i++) { if (oldIds[i] !== items[i].idx) { same = false; break; } }
        }
        if (same) return;
        var frag = document.createDocumentFragment();
        for (i = 0; i < items.length; i++) frag.appendChild(buildCard(items[i]));
        while (grid.firstChild) grid.removeChild(grid.firstChild);
        grid.appendChild(frag);
        if (stats) stats.pfSync = (stats.pfSync || 0) + 1;
      }

      var pfSec = document.querySelector('#portfolio') || document.querySelector('#portfolio .pf-grid');
      pan24WhenNear(pfSec, function () {
        pan24Board64Data()
          .then(function (data) {
            var items = (data && data.pf) || [];
            if (items.length < 5) throw new Error('parsed ' + items.length + ' items (<5) — keep static 15');
            applyItems(items);
          })
          .catch(function (e) {
            if (window.console && console.warn) console.warn('[PAN24 pf-sync] keep static portfolio:', (e && e.message) ? e.message : e);
          });
      });
    } catch (_e) {}
  }

  /* [BOARDS] v19.15 (2026-12-28b): 홈의 남은 실시간 갱신 영역 4곳 자동 연동.
     · .board--qa   ← fetch('/51') 최신 7건 (제목 + 비밀글 자물쇠만 — 작성자·본문 절대 미노출)
     · .board--work ← fetch('/52') 최신 7건 (말머리 배지·이미 마스킹된 제목·날짜 그대로 — 개인 실명 추가 노출 없음)
     · .board--rv   ← fetch('/67') 최신 7건 (리뷰 제목·별점)
     · .cs__iggrid  ← pan24FetchBoard64() 로 이미 받은 /64 HTML 안의 아임웹 인스타 위젯(a.item_container) 최신 6컷 재사용(추가 요청 0)
     · pan24.com/www.pan24.com 동일 오리진, /admin 제외, 홈(#boards-top · .cs__iggrid · #portfolio .pf-grid 중 하나 존재)에서만.
     · innerHTML 문자열 주입 없음(createElement/createElementNS/textContent). 파싱 3건 미만·fetch 실패면 기존 정적 HTML 유지.
     · [V1924] v19.24 (2026-12-29a): 4곳 모두 pan24WhenNear() 로 뷰포트 500px 앞에서만 fetch, 파싱 결과 소형 JSON 만
       sessionStorage 5분 캐시(p24bc1:/51·/52·/67·/64). 실패 시 정적 폴백 유지. */
  function pan24SyncBoards(stats) {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      if (!window.fetch || !window.DOMParser) return;
      if (window.__PAN24_BOARDS_SYNC__) return;
      var hasBoards = !!document.querySelector('#boards-top');
      var hasIg = !!document.querySelector('.cs__iggrid');
      var hasPf = !!document.querySelector('#portfolio .pf-grid');
      if (!hasBoards && !hasIg && !hasPf) return;
      window.__PAN24_BOARDS_SYNC__ = true;

      function trim(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
      function bump(key) { if (stats) stats[key] = (stats[key] || 0) + 1; }
      function warn(where, e) { if (window.console && console.warn) console.warn('[PAN24 board-sync] keep static ' + where + ':', (e && e.message) ? e.message : e); }
      function getBoard(p) {
        return fetch(p, { credentials: 'same-origin', cache: 'no-cache' })
          .then(function (res) {
            if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : '?'));
            return res.text();
          });
      }
      /* 캐시(5분) 우선 → 없으면 fetch → 파싱 소형 배열 → 캐시 저장 */
      function getBoardItems(p, extractFn) {
        var cached = pan24CacheGet(p);
        if (cached && Object.prototype.toString.call(cached) === '[object Array]' && cached.length >= 3) return Promise.resolve(cached);
        return getBoard(p).then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          if (!doc) throw new Error('parse failed');
          var items = extractFn(doc);
          if (items && items.length >= 3) pan24CacheSet(p, items);
          return items || [];
        });
      }

      /* static HTML 과 같은 자물쇠 SVG (svg.board__lock > rect + path) */
      function svgLock() {
        var NS = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'board__lock');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2.2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        var rect = document.createElementNS(NS, 'rect');
        rect.setAttribute('x', '5');
        rect.setAttribute('y', '11');
        rect.setAttribute('width', '14');
        rect.setAttribute('height', '9');
        rect.setAttribute('rx', '1.6');
        svg.appendChild(rect);
        var pth = document.createElementNS(NS, 'path');
        pth.setAttribute('d', 'M8.2 11V8.2a3.8 3.8 0 0 1 7.6 0V11');
        svg.appendChild(pth);
        return svg;
      }
      function isLocked(row) {
        var ic = row.querySelector('i.bt-lock, .bt-lock');
        if (!ic) return false;
        var st = ic.getAttribute('style') || '';
        return st.indexOf('none') === -1;
      }
      function rowIdx(row, ta) {
        var parts = [];
        if (ta) { parts.push(ta.getAttribute('href') || ''); parts.push(ta.getAttribute('onclick') || ''); }
        var la = row.querySelector('.link_area a');
        if (la) { parts.push(la.getAttribute('href') || ''); parts.push(la.getAttribute('onclick') || ''); }
        var m = /[?&]idx=(\d+)/.exec(parts.join(' '));
        return m ? m[1] : '';
      }
      function putList(box, frag) {
        while (box.firstChild) box.removeChild(box.firstChild);
        box.appendChild(frag);
      }
      function sameRows(box, frag, sig) {
        var olds = box.children;
        var n = frag.children.length;
        if (olds.length !== n) return false;
        for (var i = 0; i < n; i++) { if (sig(olds[i]) !== sig(frag.children[i])) return false; }
        return true;
      }

      /* 1) 질문/견적과 답변 (.board--qa) ← /51 최신 7건 — 제목·비밀글 lock 만. 작성자/본문 없음. */
      function extractQa(doc) {
        var src = doc.querySelectorAll('ul.li_body'), out = [], seen = {}, i;
        for (i = 0; i < src.length && out.length < 7; i++) {
          var r = src[i];
          var ta = r.querySelector('a.list_text_title');
          if (!ta) continue;
          var sp = ta.querySelector('span');
          var title = trim((sp || ta).textContent);
          if (!title) continue;
          var idx = rowIdx(r, ta);
          if (idx) { if (seen[idx]) continue; seen[idx] = 1; }
          var lock = isLocked(r) || /confirmSecret/.test(ta.getAttribute('onclick') || '');
          out.push({ idx: idx, title: title, lock: lock });
        }
        return out;
      }
      function renderQa(out) {
        var box = document.querySelector('.board--qa .board__list');
        if (!box) return;
        if (!out || out.length < 3) { warn('qa', new Error('parsed ' + (out ? out.length : 0) + ' items (<3)')); return; }
        function qaHref(it) { return it.idx ? ('https://www.pan24.com/51/?idx=' + it.idx + '&bmode=view') : 'https://www.pan24.com/51'; }
        var frag = document.createDocumentFragment(), i;
        for (i = 0; i < out.length; i++) {
          var it = out[i];
          var li = document.createElement('li');
          li.className = 'board__row';
          var a = document.createElement('a');
          a.className = 'rowlink';
          a.setAttribute('href', qaHref(it));
          if (it.lock) a.appendChild(svgLock());
          var txt = document.createElement('span');
          txt.className = 'board__txt';
          txt.textContent = it.title;
          a.appendChild(txt);
          li.appendChild(a);
          frag.appendChild(li);
        }
        function qaSig(li) {
          var a = li.querySelector('a.rowlink');
          var t = li.querySelector('.board__txt');
          return [(a ? a.getAttribute('href') || '' : ''), trim(t ? t.textContent : ''), li.querySelector('svg.board__lock') ? 'L' : ''].join('\u00a6');
        }
        if (sameRows(box, frag, qaSig)) return;
        putList(box, frag);
        bump('qaSync');
      }

      /* 2) 작업현황 (.board--work) ← /52 최신 7건 — 말머리 배지·마스킹 제목·상대/원본 날짜 그대로. */
      function workEmClass(badge) {
        if (badge.indexOf('제작진행') !== -1) return 'board__em board__em--ing';
        if (badge.indexOf('제작완료') !== -1) return 'board__em board__em--done';
        return 'board__em';
      }
      function extractWork(doc) {
        var src = doc.querySelectorAll('ul.li_body'), out = [], seen = {}, i;
        for (i = 0; i < src.length && out.length < 7; i++) {
          var r = src[i];
          var ta = r.querySelector('a.list_text_title');
          if (!ta) continue;
          var sp = ta.querySelector('span');
          var title = trim((sp || ta).textContent);
          if (!title) continue;
          var idx = rowIdx(r, ta);
          if (idx) { if (seen[idx]) continue; seen[idx] = 1; }
          var em = r.querySelector('li.category em') || r.querySelector('li.tit em');
          var badge = trim(em ? em.textContent : '');
          var tm = r.querySelector('li.time');
          var tTitle = tm ? trim(tm.getAttribute('title') || '') : '';
          var tText = tm ? trim(tm.textContent || '') : '';
          if (!tText) tText = tTitle;
          out.push({ idx: idx, title: title, lock: isLocked(r), badge: badge, tTitle: tTitle, tText: tText });
        }
        return out;
      }
      function renderWork(out) {
        var box = document.querySelector('.board--work .board__list');
        if (!box) return;
        if (!out || out.length < 3) { warn('work', new Error('parsed ' + (out ? out.length : 0) + ' items (<3)')); return; }
        var frag = document.createDocumentFragment(), i;
        for (i = 0; i < out.length; i++) {
          var it = out[i];
          var li = document.createElement('li');
          li.className = 'board__row';
          var a = document.createElement('a');
          a.className = 'rowlink';
          /* 비밀글은 기존처럼 /52 목록으로 (공개글이면 view 링크) */
          a.setAttribute('href', (it.lock || !it.idx) ? 'https://www.pan24.com/52' : ('https://www.pan24.com/52/?idx=' + it.idx + '&bmode=view'));
          if (it.lock) a.appendChild(svgLock());
          var txt = document.createElement('span');
          txt.className = 'board__txt';
          if (it.badge) {
            var bem = document.createElement('em');
            bem.className = workEmClass(it.badge);
            bem.textContent = it.badge;
            txt.appendChild(bem);
          }
          txt.appendChild(document.createTextNode(it.title));
          a.appendChild(txt);
          li.appendChild(a);
          if (it.tText || it.tTitle) {
            var dt = document.createElement('span');
            dt.className = 'board__date';
            if (it.tTitle) dt.setAttribute('title', it.tTitle);
            dt.textContent = it.tText || it.tTitle;
            li.appendChild(dt);
          }
          frag.appendChild(li);
        }
        function workSig(li) {
          var a = li.querySelector('a.rowlink');
          var txt = li.querySelector('.board__txt');
          var em = txt ? txt.querySelector('em') : null;
          var dt = li.querySelector('.board__date');
          var t = '';
          if (txt) {
            var c = txt.cloneNode(true);
            var es = c.querySelectorAll('em');
            for (var k = 0; k < es.length; k++) { if (es[k].parentNode) es[k].parentNode.removeChild(es[k]); }
            t = trim(c.textContent);
          }
          return [(a ? a.getAttribute('href') || '' : ''), em ? em.className : '', em ? trim(em.textContent) : '', t, dt ? (dt.getAttribute('title') || '') : '', dt ? trim(dt.textContent) : '', li.querySelector('svg.board__lock') ? 'L' : ''].join('\u00a6');
        }
        if (sameRows(box, frag, workSig)) return;
        putList(box, frag);
        bump('workSync');
      }

      /* 3) 네이버페이 리뷰 (.board--rv) ← /67 최신 7건 (최신순 확인) — 리뷰 제목(서버 말줄임 그대로)·별점. */
      function extractRv(doc) {
        var src = doc.querySelectorAll('span.post_link_wrap'), out = [], seen = {}, i;
        for (i = 0; i < src.length && out.length < 7; i++) {
          var w = src[i];
          var tl = w.querySelector('a.title_link');
          if (!tl) continue;
          var sp = tl.querySelector('span');
          var text = trim(sp ? sp.textContent : tl.textContent);
          if (!text) continue;
          var idx = rowIdx(w, tl);
          if (idx) { if (seen[idx]) continue; seen[idx] = 1; }
          var all = w.querySelectorAll('span.bt-star');
          var on = w.querySelectorAll('span.bt-star.active').length;
          if (text.length > 80) text = text.slice(0, 79) + '…';
          out.push({ idx: idx, text: text, stars: all.length ? Math.min(5, Math.max(0, on)) : -1 });
        }
        return out;
      }
      function renderRv(out) {
        var box = document.querySelector('.board--rv .board__list');
        if (!box) return;
        if (!out || out.length < 3) { warn('rv', new Error('parsed ' + (out ? out.length : 0) + ' items (<3)')); return; }
        var frag = document.createDocumentFragment(), i;
        for (i = 0; i < out.length; i++) {
          var it = out[i];
          var li = document.createElement('li');
          li.className = 'board__row';
          var a = document.createElement('a');
          a.className = 'rowlink';
          a.setAttribute('href', 'https://www.pan24.com/67');
          var txt = document.createElement('span');
          txt.className = 'board__txt';
          txt.textContent = it.text;
          a.appendChild(txt);
          li.appendChild(a);
          if (it.stars >= 0) {
            var st = document.createElement('span');
            st.className = 'board__stars';
            st.setAttribute('role', 'img');
            st.setAttribute('aria-label', '별점 5점 만점에 ' + it.stars + '점');
            for (var k = 0; k < 5; k++) {
              var ic = document.createElement('i');
              if (k < it.stars) ic.className = 'on';
              ic.textContent = '★';
              st.appendChild(ic);
            }
            li.appendChild(st);
          }
          frag.appendChild(li);
        }
        function rvSig(li) {
          var a = li.querySelector('a.rowlink');
          var t = li.querySelector('.board__txt');
          var st = li.querySelector('.board__stars');
          return [(a ? a.getAttribute('href') || '' : ''), trim(t ? t.textContent : ''), st ? (st.getAttribute('aria-label') || '') : '', st ? String(st.querySelectorAll('i.on').length) : ''].join('\u00a6');
        }
        if (sameRows(box, frag, rvSig)) return;
        putList(box, frag);
        bump('rvSync');
      }

      /* 4) 하단 Instagram (.cs__iggrid) ← /64 응답의 아임웹 라이브 인스타 위젯(a.item_container) 최신 6컷.
            · 현재 그리드에 같은 게시물이 있으면 그 이미지(아임웹 CDN 썸네일)를 재사용.
            · 새 게시물처럼 CDN(scontent-*.cdninstagram.com) 이미지가 필요하면 referrerPolicy=no-referrer 로 미리 로드해
              실제로 불러온 경우에만 교체(하나라도 실패하면 기존 6컷 그대로 유지). */
      function igPreload(url) {
        return new Promise(function (resolve) {
          try {
            var im = new Image();
            var done = false;
            var fin = function (ok) { if (done) return; done = true; resolve(ok); };
            var t = setTimeout(function () { fin(false); }, 6000);
            im.onload = function () { clearTimeout(t); fin(im.naturalWidth > 0 && im.naturalHeight > 0); };
            im.onerror = function () { clearTimeout(t); fin(false); };
            if ('referrerPolicy' in im) im.referrerPolicy = 'no-referrer';
            im.src = url;
          } catch (_e) { resolve(false); }
        });
      }
      function putIg(grid, cands, oldList) {
        var same = oldList.length === cands.length, i;
        if (same) {
          for (i = 0; i < cands.length; i++) {
            if (oldList[i].href !== cands[i].href || oldList[i].src !== cands[i].src) { same = false; break; }
          }
        }
        if (same) return;
        var frag = document.createDocumentFragment();
        for (i = 0; i < cands.length; i++) {
          (function (it) {
            var a = document.createElement('a');
            a.className = 'cs__igitem';
            a.setAttribute('href', it.href);
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener noreferrer');
            if (it.label) a.setAttribute('aria-label', it.label);
            var img = document.createElement('img');
            img.setAttribute('src', it.src);
            img.setAttribute('alt', it.alt);
            img.setAttribute('referrerpolicy', 'no-referrer');
            img.setAttribute('loading', 'lazy');
            img.setAttribute('decoding', 'async');
            var fb = it.reused ? it.cdn : '', triedFb = false;
            img.onerror = function () {
              /* CDN 차단·만료: 같은 게시물의 다른 이미지로 1회 폴백 → 그래도 실패하면 카드 제거(깨진 아이콘 방지) */
              if (fb && !triedFb && img.getAttribute('src') !== fb) { triedFb = true; img.setAttribute('src', fb); return; }
              img.onerror = null;
              var box = img.parentNode;
              if (box && box.parentNode) box.parentNode.removeChild(box);
              bump('igDrop');
            };
            a.appendChild(img);
            frag.appendChild(a);
          })(cands[i]);
        }
        putList(grid, frag);
        bump('igSync');
      }
      function applyIgItems(raw) {
        var grid = document.querySelector('.cs__iggrid');
        if (!grid) return;
        if (!raw || raw.length < 3) { warn('ig', new Error('parsed ' + (raw ? raw.length : 0) + ' items (<3)')); return; }
        var old = grid.querySelectorAll('a.cs__igitem'), map = {}, oldList = [], i;
        for (i = 0; i < old.length; i++) {
          var oh = old[i].getAttribute('href') || '';
          var oi = old[i].querySelector('img');
          oldList.push({ href: oh, src: oi ? (oi.getAttribute('src') || '') : '' });
          if (oh && oi && oi.getAttribute('src')) {
            map[oh] = { src: oi.getAttribute('src'), alt: oi.getAttribute('alt') || '', label: old[i].getAttribute('aria-label') || '' };
          }
        }
        var cands = [];
        for (i = 0; i < raw.length && cands.length < 6; i++) {
          var it = raw[i];
          var ex = map[it.href];
          var src = (ex && ex.src) ? ex.src : it.cdn;
          if (!src) continue;
          var kind = it.reel ? '인스타그램 릴스 보기' : '인스타그램 게시물 보기';
          var alt = (ex && ex.alt) ? ex.alt : (it.line || '판24 인스타그램 작업물');
          var label = (ex && ex.label) ? ex.label : (it.line ? (kind + ': ' + it.line) : kind);
          cands.push({ href: it.href, src: src, cdn: it.cdn, alt: alt, label: label, reused: !!(ex && ex.src) });
        }
        if (cands.length < 3) { warn('ig', new Error('parsed ' + cands.length + ' items (<3)')); return; }
        var need = [], j;
        for (j = 0; j < cands.length; j++) { if (!cands[j].reused) need.push(cands[j]); }
        if (!need.length) { putIg(grid, cands, oldList); return; }
        var jobs = [];
        for (j = 0; j < need.length; j++) jobs.push(igPreload(need[j].cdn));
        Promise.all(jobs).then(function (res) {
          var allOk = true;
          for (var k = 0; k < res.length; k++) { if (!res[k]) allOk = false; }
          if (!allOk) { warn('ig', new Error('Instagram CDN image preload failed — keep static 6')); return; }
          putIg(grid, cands, oldList);
        }).catch(function (e) { warn('ig', e); });
      }

      var qaBox = document.querySelector('.board--qa .board__list');
      if (qaBox) {
        pan24WhenNear(document.querySelector('.board--qa') || qaBox, function () {
          getBoardItems('/51', extractQa).then(renderQa).catch(function (e) { warn('qa', e); });
        });
      }
      var workBox = document.querySelector('.board--work .board__list');
      if (workBox) {
        pan24WhenNear(document.querySelector('.board--work') || workBox, function () {
          getBoardItems('/52', extractWork).then(renderWork).catch(function (e) { warn('work', e); });
        });
      }
      var rvBox = document.querySelector('.board--rv .board__list');
      if (rvBox) {
        pan24WhenNear(document.querySelector('.board--rv') || rvBox, function () {
          getBoardItems('/67', extractRv).then(renderRv).catch(function (e) { warn('rv', e); });
        });
      }
      var igGrid = document.querySelector('.cs__iggrid');
      if (igGrid) {
        pan24WhenNear(igGrid, function () {
          pan24Board64Data()
            .then(function (data) { applyIgItems(data && data.ig); })
            .catch(function (e) { warn('ig', e); });
        });
      }
    } catch (_e) {}
  }

  function pan24InjectFooter(stats) {
    try {
      if (document.getElementById('pan24-foot-v18')) return;
      if (!document.body) return;
      var wrap = document.createElement('div');
      wrap.innerHTML = PAN24_FOOTER_HTML;
      var f = wrap.firstChild;
      if (!f) return;
      var old = document.getElementById('doz_footer_wrap') || document.getElementById('doz_footer');
      if (old && old.parentNode) old.parentNode.insertBefore(f, old);
      else document.body.appendChild(f);
      if (stats) stats.footer = 1;
    } catch (_e) {}
  }

  /* [V197] 모바일 카테고리 알약 바 주입 — #mobile_carousel_menu(아임웹 테마·홈·/85 전용)이 없는 페이지
     (상품 상세 /71·/75·/60·/41 … · /64 포트폴리오 · 게시판)에도 같은 10개 카테고리 알약 바를 넣어
     모바일에서 로고 줄 + 카테고리 줄이 스크롤 시 함께 고정되게 한다. 링크는 scan() 이 직통 주문서로 리라이트. */
  var PAN24_CATBAR_ITEMS = [
    ['/71', '알루미늄액자'], ['/60', '우드액자'], ['/85', '아트프린트'], ['/41', '무테캔버스액자'],
    ['/43', '오픈개폐형액자'], ['/44', '아크릴액자'], ['/45', '출력/보드/X배너/브로마이드'],
    ['/47', '학회포스터'], ['/51', '커뮤니티'], ['/50', '개인결제']
  ];
  function pan24MobileCatbar(stats, scanFn) {
    try {
      if (document.getElementById('pan24-mob-catbar')) return;
      if (document.getElementById('mobile_carousel_menu')) return;
      var ih = document.getElementById('inline_header_mobile');
      if (!ih || !ih.parentNode) return;
      var bar = document.createElement('div');
      bar.id = 'pan24-mob-catbar';
      bar.setAttribute('role', 'navigation');
      bar.setAttribute('aria-label', '카테고리 메뉴');
      var inner = document.createElement('div');
      inner.className = 'p24mc__in';
      for (var i = 0; i < PAN24_CATBAR_ITEMS.length; i++) {
        var a = document.createElement('a');
        a.className = 'p24mc__item';
        a.setAttribute('href', PAN24_CATBAR_ITEMS[i][0]);
        a.textContent = PAN24_CATBAR_ITEMS[i][1];
        inner.appendChild(a);
      }
      bar.appendChild(inner);
      ih.parentNode.insertBefore(bar, ih.nextSibling);
      /* 주입한 알약 링크도 나머지 메뉴와 똑같이 직통 주문서(/71/?idx=584 등)로 리라이트 */
      try { if (scanFn) scanFn(bar); } catch (_e0) {}
      if (stats) stats.catbar = 1;
      try { if (window.__PAN24_HDR_UPDATE__) window.__PAN24_HDR_UPDATE__(); } catch (_e1) {}
    } catch (_e) {}
  }

  function pan24DirectInit(mode, q, base) {
    try {
      if (window.__PAN24_DIRECT_INIT__) return;
      if (!(mode === 'live' || (q && q.get('pan24_new') === '1'))) return;
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var path = location.pathname || '';
      if (path === '/admin' || path.indexOf('/admin/') === 0) return;
      window.__PAN24_DIRECT_INIT__ = true;
      var pan24Base = base || '';
      var stats = window.__PAN24_DIRECT__ = { rewrites: 0, footer: 0, spaces: 0, nosub: 0, topbar: 0, bestSwap: 0, hdrIcons: 0, mobAcc: 0, catbar: 0 };
      try { html.classList.add('pan24-v19'); } catch (_e) {}

      function applyAnchor(a) {
        try {
          if (!a || a.tagName !== 'A') return;
          var cur = a.getAttribute('href');
          if (cur == null) return;
          var next = pan24DirectHref(cur);
          if (next && next !== cur) {
            a.setAttribute('href', next);
            stats.rewrites++;
          }
        } catch (_e) {}
      }
      function scan(root) {
        try {
          if (!root) return;
          if (root.nodeType === 1 && root.tagName === 'A') applyAnchor(root);
          if (root.querySelectorAll) {
            var list = root.querySelectorAll('a[href]');
            for (var i = 0; i < list.length; i++) applyAnchor(list[i]);
          }
        } catch (_e) {}
      }

      var domReady = false;
      function onReady() {
        if (domReady) return;
        domReady = true;
        scan(document);
        pan24MarkNoSub(stats);
        pan24SwapSpaces(pan24Base, stats);
        pan24MobileTopbar(stats);
        pan24MobHeaderIcons(stats);
        pan24MobileCatbar(stats, scan);
        pan24SwapBest(stats);
        pan24PcHeaderIcons(stats);
        pan24InjectFooter(stats);
        pan24SyncPortfolio(stats);
        pan24SyncBoards(stats);
        try {
          var mo = new MutationObserver(function (muts) {
            for (var i = 0; i < muts.length; i++) {
              var m = muts[i];
              if (!m) continue;
              if (m.type === 'attributes') {
                if (m.target && m.target.tagName === 'A') applyAnchor(m.target);
                continue;
              }
              var nodes = m.addedNodes || [];
              for (var j = 0; j < nodes.length; j++) {
                var n = nodes[j];
                if (!n || n.nodeType !== 1) continue;
                if (n.tagName === 'A') applyAnchor(n);
                if (n.querySelectorAll) {
                  var al = n.querySelectorAll('a[href]');
                  for (var k = 0; k < al.length; k++) applyAnchor(al[k]);
                }
                if (n.tagName === 'IMG' && n.getAttribute && (n.getAttribute('data-slot') || '').indexOf('space-') === 0) pan24SwapSpaces(pan24Base, stats);
                if (n.id === 'inline_header_mobile' || n.id === 'prodTrack' || (n.classList && n.classList.contains('prod'))) { pan24MobileTopbar(stats); pan24MobHeaderIcons(stats); pan24MobileCatbar(stats, scan); pan24SwapBest(stats); }
                if (!document.getElementById('pan24-hdr-icons') && (n.id === 's201905235ce5ecb8dc681' || (n.querySelector && n.querySelector('.inline-col-group-right')))) pan24PcHeaderIcons(stats);
              }
            }
          });
          mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
          window.__PAN24_DIRECT_MO__ = mo;
        } catch (_e) {}
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onReady, { once: true });
      } else {
        onReady();
      }

      /* 캡처 click 리스너(안전망): 클릭 직전에 href를 한 번 더 확인·교정. 기본 이동(새 탭 포함)은 그대로 둔다. */
      var onClickCapture = function (ev) {
        try {
          var t = ev && ev.target;
          if (!t) return;
          var a = null;
          if (t.tagName === 'A') a = t;
          else if (t.closest) a = t.closest('a[href]');
          if (a) applyAnchor(a);
        } catch (_e) {}
      };
      window.addEventListener('load', function () { pan24PcHeaderIcons(stats); pan24MobHeaderIcons(stats); });
      window.addEventListener('click', onClickCapture, true);
      window.addEventListener('auxclick', onClickCapture, true);
    } catch (_e) {}
  }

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

    /* ===== [A2] 방법 A 2단계: 옛 알루미늄 116개 idx(202~365) → 통합 상품(584/585) 리다이렉트 =====
       · 기본 OFF. 전환 순간 아래 PAN24_REDIRECT_OLD116 = true 로 바꿔 배포하거나 <script data-pan24-redirect="on">.
       · 위 preview gate(mode="preview")를 통과했을 때만 여기 도달하므로, 미리보기에서는 ?pan24_new=1 일 때만 동작한다.
       · 옛 URL 로 들어온 검색 유입을 통합 상품의 같은 조합(?p24=type.size.colorKey)으로 1회 보낸다.
       · pan24.com / www.pan24.com · /admin 제외. */
    var PAN24_REDIRECT_OLD116 = true;
    if (PAN24_REDIRECT_OLD116 || cur.getAttribute('data-pan24-redirect') === 'on') {
      (function () {
        var TO_P = '584', TO_F = '585';
        var MAP = {
      202: 'p.slim.A4.blackMatte',
      203: 'p.slim.A3.blackMatte',
      204: 'p.slim.A2.blackMatte',
      205: 'p.slim.A1.blackMatte',
      206: 'p.slim.A0.blackMatte',
      207: 'p.slim.50x70.blackMatte',
      208: 'p.slim.60x90.blackMatte',
      209: 'p.slim.90x120.blackMatte',
      210: 'p.slim.30x30.blackMatte',
      211: 'p.slim.40x40.blackMatte',
      212: 'p.slim.50x50.blackMatte',
      213: 'p.slim.60x60.blackMatte',
      214: 'p.slim.70x70.blackMatte',
      215: 'p.slim.80x80.blackMatte',
      216: 'p.slim.B4.blackMatte',
      217: 'p.slim.B3.blackMatte',
      218: 'p.slim.B2.blackMatte',
      219: 'p.slim.B1.blackMatte',
      220: 'p.medium.A4.silverMatte',
      221: 'p.medium.A3.silverMatte',
      222: 'p.medium.A2.silverMatte',
      223: 'p.medium.A1.silverMatte',
      224: 'p.medium.A0.silverMatte',
      225: 'p.medium.50x70.silverMatte',
      226: 'p.medium.60x90.silverMatte',
      227: 'p.medium.90x120.silverMatte',
      228: 'p.medium.30x30.silverMatte',
      229: 'p.medium.40x40.silverMatte',
      230: 'p.medium.50x50.silverMatte',
      231: 'p.medium.60x60.silverMatte',
      232: 'p.medium.70x70.silverMatte',
      233: 'p.medium.80x80.silverMatte',
      234: 'p.medium.B4.silverMatte',
      235: 'p.medium.B3.silverMatte',
      236: 'p.medium.B2.silverMatte',
      237: 'p.medium.B1.silverMatte',
      238: 'p.medium.B0.silverMatte',
      239: 'p.medium.100x150.silverMatte',
      240: 'p.large.A4.silverMatte',
      241: 'p.large.A3.silverMatte',
      242: 'p.large.A2.silverMatte',
      243: 'p.large.A1.silverMatte',
      244: 'p.large.A0.silverMatte',
      245: 'p.large.50x70.silverMatte',
      246: 'p.large.60x90.silverMatte',
      247: 'p.large.90x120.silverMatte',
      248: 'p.large.30x30.silverMatte',
      249: 'p.large.40x40.silverMatte',
      250: 'p.large.50x50.silverMatte',
      251: 'p.large.60x60.silverMatte',
      252: 'p.large.70x70.silverMatte',
      253: 'p.large.80x80.silverMatte',
      254: 'p.large.B4.silverMatte',
      255: 'p.large.B3.silverMatte',
      256: 'p.large.B2.silverMatte',
      257: 'p.large.B1.silverMatte',
      258: 'p.large.B0.silverMatte',
      259: 'p.large.100x150.silverMatte',
      303: 'f.slim.A4.blackMatte',
      304: 'f.slim.A3.blackMatte',
      305: 'f.slim.A2.blackMatte',
      306: 'f.slim.A1.blackMatte',
      307: 'f.slim.A0.blackMatte',
      308: 'f.slim.50x70.blackMatte',
      309: 'f.slim.60x90.blackMatte',
      310: 'f.slim.90x120.blackMatte',
      311: 'f.slim.30x30.blackMatte',
      312: 'f.slim.40x40.blackMatte',
      313: 'f.slim.50x50.blackMatte',
      314: 'f.slim.60x60.blackMatte',
      315: 'f.slim.70x70.blackMatte',
      316: 'f.slim.80x80.blackMatte',
      317: 'f.slim.B4.blackMatte',
      318: 'f.slim.B3.blackMatte',
      319: 'f.slim.B2.blackMatte',
      320: 'f.slim.B1.blackMatte',
      325: 'f.medium.A4.silverMatte',
      326: 'f.medium.A3.silverMatte',
      327: 'f.medium.A2.silverMatte',
      328: 'f.medium.A1.silverMatte',
      329: 'f.medium.A0.silverMatte',
      330: 'f.medium.50x70.silverMatte',
      331: 'f.medium.60x90.silverMatte',
      332: 'f.medium.90x120.silverMatte',
      333: 'f.medium.30x30.silverMatte',
      334: 'f.medium.40x40.silverMatte',
      335: 'f.medium.50x50.silverMatte',
      336: 'f.medium.60x60.silverMatte',
      337: 'f.medium.70x70.silverMatte',
      338: 'f.medium.80x80.silverMatte',
      339: 'f.medium.B4.silverMatte',
      340: 'f.medium.B3.silverMatte',
      341: 'f.medium.B2.silverMatte',
      342: 'f.medium.B1.silverMatte',
      343: 'f.medium.B0.silverMatte',
      344: 'f.medium.100x150.silverMatte',
      345: 'f.large.A4.silverMatte',
      346: 'f.large.A3.silverMatte',
      347: 'f.large.A2.silverMatte',
      348: 'f.large.A1.silverMatte',
      349: 'f.large.A0.silverMatte',
      350: 'f.large.50x70.silverMatte',
      351: 'f.large.60x90.silverMatte',
      353: 'f.large.90x120.silverMatte',
      354: 'f.large.30x30.silverMatte',
      355: 'f.large.40x40.silverMatte',
      356: 'f.large.50x50.silverMatte',
      357: 'f.large.60x60.silverMatte',
      358: 'f.large.70x70.silverMatte',
      359: 'f.large.80x80.silverMatte',
      360: 'f.large.B4.silverMatte',
      361: 'f.large.B3.silverMatte',
      362: 'f.large.B2.silverMatte',
      363: 'f.large.B1.silverMatte',
      364: 'f.large.B0.silverMatte',
      365: 'f.large.100x150.silverMatte'
        };
        if (location.hostname !== 'pan24.com' && location.hostname !== 'www.pan24.com') return;
        if (location.pathname.indexOf('/admin') === 0) return;
        var rm = /[?&]idx=(\d+)/.exec(location.search); if (!rm) return;
        var v = MAP[rm[1]]; if (!v) return;
        var pv = v.split('.');
        try { window.__PAN24_REDIRECTING__ = true; } catch (_e) {}
        location.replace('/' + (pv[0] === 'p' ? '71' : '75') + '/?idx=' + (pv[0] === 'p' ? TO_P : TO_F) + '&p24=' + pv.slice(1).join('.'));
      })();
      /* 떠나는 문서에 번들(위젯)을 더 주입하면 언로드 레이스로 insertBefore null 오류가 나므로 즉시 종료 */
      if (window.__PAN24_REDIRECTING__) return;
    }

    /* ===== [A3] 방법 A 우드: 옛 5개 idx(24·20·21·120·121) → 통합 상품(출력 포함 / 액자만) 리다이렉트 ===== */
    var PAN24_REDIRECT_WOOD = true;   /* 공개 순간 true 로 (또는 <script data-pan24-wood-redirect="on">) */
    if (PAN24_REDIRECT_WOOD || cur.getAttribute('data-pan24-wood-redirect') === 'on') {
      (function () {
        var TO_P = '586', TO_F = '587';
        var MAP = {
          24: 'p.small.A2.walnut',      /* 소형+출력   → 출력 포함 */
          20: 'p.standard.A2.walnut',   /* 일반형+출력 → 출력 포함 */
          21: 'p.medium.A2.walnut',     /* 중형+출력   → 출력 포함 */
          120: 'f.standard.A2.walnut',  /* 일반형 액자만 → 액자만 */
          121: 'f.medium.A2.walnut'     /* 중형 액자만   → 액자만 */
        };
        if (location.hostname !== 'pan24.com' && location.hostname !== 'www.pan24.com') return;
        if (location.pathname.indexOf('/admin') === 0) return;
        var wm = /[?&]idx=(\d+)/.exec(location.search); if (!wm) return;
        var wv = MAP[wm[1]]; if (!wv) return;
        var wp = wv.split('.');
        try { window.__PAN24_REDIRECTING__ = true; } catch (_e) {}
        location.replace('/60/?idx=' + (wp[0] === 'p' ? TO_P : TO_F) + '&p24=' + wp.slice(1).join('.'));
      })();
      /* 떠나는 문서에 번들(위젯)을 더 주입하면 언로드 레이스가 나므로 즉시 종료 */
      if (window.__PAN24_REDIRECTING__) return;
    }

    /* ===== [A4] 디아섹(아크릴) 통합 (2026-12-27 방법 A-1): 옛 무광 idx=45 → /44/?idx=44&p24_surface=matte =====
       · 유광(44)·무광(45)이 idx 44 한 상품의 '표면·사이즈' 옵션 10조합으로 합쳐져, 옛 무광 주소는 통합 상품의
         무광 프리셋으로 1회 보낸다. 판매중 유지 + 진열 해제 + noindex 인 45 를 거치지 않고 바로 통합 상품으로 간다.
       · pan24.com / www.pan24.com · /admin 제외 */
    var PAN24_REDIRECT_ACRYLIC45 = true;
    if (PAN24_REDIRECT_ACRYLIC45 || cur.getAttribute('data-pan24-acrylic-redirect') === 'on') {
      (function () {
        if (location.hostname !== 'pan24.com' && location.hostname !== 'www.pan24.com') return;
        if (location.pathname.indexOf('/admin') === 0) return;
        var am = /[?&]idx=(\d+)/.exec(location.search); if (!am) return;
        if (am[1] !== '45') return;
        try { window.__PAN24_REDIRECTING__ = true; } catch (_e) {}
        location.replace('/44/?idx=44&p24_surface=matte');
      })();
      /* 떠나는 문서에 번들(위젯)을 더 주입하면 언로드 레이스가 나므로 즉시 종료 */
      if (window.__PAN24_REDIRECTING__) return;
    }

    /* [L] v1.5 (2026-12-26h): 카테고리 메뉴·버튼 → 대표 주문서 직통 링크 리라이트 + v18 푸터 주입.
       idx 없는 홈·목록에서도 실행돼야 하므로 idx 라우트 블록보다 먼저 호출한다. /admin 제외. */
    var pan24BaseAttr = cur.getAttribute('data-pan24-base') || '';
    if (pan24BaseAttr && pan24BaseAttr.slice(-1) !== '/') pan24BaseAttr += '/';
    pan24DirectInit(mode, q, pan24BaseAttr);

    var idx = parseInt(q.get('idx') || '', 10);
    if (!idx || isNaN(idx)) return;
    if (window.__PAN24_LOADER_DONE__) return;
    var base = cur.getAttribute('data-pan24-base') || '';
    if (!base) return;
    if (base.slice(-1) !== '/') base += '/';
    var ver = cur.getAttribute('data-pan24-ver') || '20261226';
    var ROUTES = {"pan24-acrylic.js":[44],"pan24-aluminum.js":[202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,353,354,355,356,357,358,359,360,361,362,363,364,365,584,585],"pan24-canvas.js":[90],"pan24-openframe.js":[33,34,35],"pan24-pbb.js":[25,26,27,28,29,30,31,74,84,85,98,370,371],"pan24-poster.js":[91,92,93],"pan24-wood.js":[20,21,24,120,121,586,587]};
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

/* ===== v19.16 (2026-12-28c) 2026 연말 · 2027 신정 배송 안내 팝업 — 메인(/) 전용 독립 IIFE =====
   · 디자인 토큰은 라이브 pan24.com 메인(#p24m-root)과 동일: 웜 아이보리 #FCFBF8 · 화이트 카드 · 라인 #EAE7DF ·
     타이틀 500/-.025em · 버튼 2px 라운드 다크 #18181B · 민트 #B4EFEB 포인트
   · DOM API(createElement/textContent)만 사용 — innerHTML 0건
   · 노출 조건: 경로가 / (또는 /index.html, /main) 이고, 2027-01-04 23:59:59 KST 이전이며,
     localStorage['p24_popup_yearend_2026'] !== 오늘 KST 날짜(YYYY-MM-DD).
   · 끄기/수정: EXPIRY_ISO 만 앞당기거나 이 IIFE 를 제거하고 커밋 → Header Code 로더 URL 의 커밋 SHA·ver 갱신 */
(function initYearEndShippingPopup() {
  'use strict';
  var EXPIRY_ISO = '2027-01-05T23:59:59+09:00';
  var STORAGE_KEY = 'p24_popup_yearend_2026';
  var STYLE_ID = 'p24-yearend-popup-style';
  var ROOT_ID = 'p24-yearend-popup';

  function kstToday() {
    return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  var CSS = [
    '#p24-yearend-popup,#p24-yearend-popup *{box-sizing:border-box;}',
    '#p24-yearend-popup{position:fixed;inset:0;z-index:999990;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,17,17,.42);font-family:\'Pretendard Variable\',Pretendard,-apple-system,BlinkMacSystemFont,\'Apple SD Gothic Neo\',\'Malgun Gothic\',\'Noto Sans KR\',sans-serif;font-size:14.5px;line-height:1.6;letter-spacing:-.01em;color:#3D3B36;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;text-align:left;animation:p24yp-fade .18s ease-out;}',
    '#p24-yearend-popup .p24yp__card{position:relative;width:420px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;background:#FCFBF8;border:1px solid #EAE7DF;border-radius:14px;box-shadow:0 28px 60px -30px rgba(24,24,27,.38),0 2px 8px rgba(24,24,27,.05);color:#3D3B36;word-break:keep-all;overflow-wrap:break-word;animation:p24yp-up .2s ease-out;}',
    '#p24-yearend-popup .p24yp__bar{height:4px;background:#B4EFEB;}',
    '#p24-yearend-popup .p24yp__in{padding:20px 22px 18px;}',
    '#p24-yearend-popup .p24yp__x{position:absolute;top:10px;right:10px;z-index:1;width:40px;height:40px;min-width:40px;min-height:40px;margin:0;padding:0;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:2px;background:transparent;color:#6E6A62;font-family:inherit;font-size:26px;font-weight:400;line-height:1;cursor:pointer;transition:color .15s ease;}',
    '#p24-yearend-popup .p24yp__x:hover{color:#18181B;}',
    '#p24-yearend-popup .p24yp__label{display:inline-flex;align-items:center;margin:0;padding:5px 11px 4px;border-radius:999px;background:#B4EFEB;color:#142624;font-size:12px;font-weight:600;line-height:1.2;letter-spacing:.02em;}',
    '#p24-yearend-popup .p24yp__title{margin:10px 0 0;padding:0 30px 0 0;font-family:inherit;font-size:20px;font-weight:500;line-height:1.32;letter-spacing:-.025em;color:#18181B;}',
    '#p24-yearend-popup .p24yp__hi{margin:8px 0 0;padding:0;font-size:14px;font-weight:500;line-height:1.65;letter-spacing:-.01em;color:#4A453D;}',
    '#p24-yearend-popup .p24yp__sched{margin:14px 0 0;padding:0;background:#FFFFFF;border:1px solid #EAE7DF;border-radius:10px;overflow:hidden;}',
    '#p24-yearend-popup .p24yp__row{display:grid;grid-template-columns:104px minmax(0,1fr);column-gap:12px;align-items:start;margin:0;padding:11px 14px;}',
    '#p24-yearend-popup .p24yp__row + .p24yp__row{border-top:1px solid #F0EDE5;}',
    '#p24-yearend-popup .p24yp__row--hl{background:#F1FAF9;box-shadow:inset 3px 0 0 #B4EFEB;}',
    '#p24-yearend-popup .p24yp__dt{margin:0;padding:0;font-size:13.5px;font-weight:500;line-height:1.5;color:#4A453D;letter-spacing:-.01em;}',
    '#p24-yearend-popup .p24yp__dd{margin:0;padding:0;min-width:0;}',
    '#p24-yearend-popup .p24yp__val{display:block;font-size:15.5px;font-weight:600;line-height:1.5;color:#18181B;letter-spacing:-.015em;}',
    '#p24-yearend-popup .p24yp__row--hl .p24yp__val{color:#142624;}',
    '#p24-yearend-popup .p24yp__sub{display:block;margin-top:1px;font-size:13px;font-weight:500;line-height:1.45;color:#4A453D;letter-spacing:-.01em;}',
    '#p24-yearend-popup .p24yp__note{margin:12px 0 0;padding:0;font-size:13px;font-weight:500;line-height:1.65;letter-spacing:-.01em;color:#4A453D;}',
    '#p24-yearend-popup .p24yp__ask{display:flex;align-items:center;margin:12px 0 0;padding:11px 0 0;border-top:1px solid #EAE7DF;font-size:13.5px;line-height:1.5;color:#4A453D;}',
    '#p24-yearend-popup .p24yp__askk{margin-right:10px;color:#6E6A62;font-weight:500;}',
    '#p24-yearend-popup .p24yp__tel{display:inline-flex;align-items:center;min-height:24px;color:#18181B;font-weight:600;letter-spacing:0;text-decoration:none;}',
    '#p24-yearend-popup .p24yp__tel:hover{text-decoration:underline;text-underline-offset:3px;}',
    '#p24-yearend-popup .p24yp__acts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:14px;}',
    '#p24-yearend-popup .p24yp__btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;margin:0;padding:0 10px;border-radius:2px;font-family:inherit;font-size:13.5px;font-weight:600;line-height:1.2;letter-spacing:-.01em;white-space:nowrap;cursor:pointer;transition:background-color .18s ease,border-color .18s ease,color .18s ease;}',
    '#p24-yearend-popup .p24yp__btn--ghost{border:1px solid rgba(24,24,27,.22);background:transparent;color:#3D3B36;}',
    '#p24-yearend-popup .p24yp__btn--ghost:hover{border-color:rgba(24,24,27,.42);background:rgba(24,24,27,.045);color:#18181B;}',
    '#p24-yearend-popup .p24yp__btn--dark{border:1px solid #18181B;background:#18181B;color:#FAF9F5;}',
    '#p24-yearend-popup .p24yp__btn--dark:hover{background:#2C2C31;border-color:#2C2C31;}',
    '#p24-yearend-popup .p24yp__btn:focus-visible,#p24-yearend-popup .p24yp__x:focus-visible,#p24-yearend-popup .p24yp__tel:focus-visible{outline:2px solid #18181B;outline-offset:2px;}',
    '@keyframes p24yp-fade{from{opacity:0}to{opacity:1}}',
    '@keyframes p24yp-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}',
    '@media (max-width:767px){',
    '  #p24-yearend-popup{display:block;padding:0;}',
    '  #p24-yearend-popup .p24yp__card{position:absolute;left:16px;right:16px;bottom:max(16px,env(safe-area-inset-bottom));width:auto;max-width:420px;margin:0 auto;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);animation-name:p24yp-up-m;}',
    '  #p24-yearend-popup .p24yp__in{padding:15px 16px 14px;}',
    '  #p24-yearend-popup .p24yp__x{top:6px;right:6px;width:44px;height:44px;min-width:44px;min-height:44px;}',
    '  #p24-yearend-popup .p24yp__label{padding:4px 10px 3px;font-size:11.5px;}',
    '  #p24-yearend-popup .p24yp__title{margin-top:8px;padding-right:34px;font-size:19px;line-height:1.3;}',
    '  #p24-yearend-popup .p24yp__hi{margin-top:6px;font-size:13.5px;line-height:1.6;}',
    '  #p24-yearend-popup .p24yp__sched{margin-top:11px;}',
    '  #p24-yearend-popup .p24yp__row{grid-template-columns:88px minmax(0,1fr);column-gap:10px;padding:8px 12px;}',
    '  #p24-yearend-popup .p24yp__dt{font-size:13px;line-height:1.45;}',
    '  #p24-yearend-popup .p24yp__val{font-size:15px;line-height:1.45;}',
    '  #p24-yearend-popup .p24yp__note{margin-top:10px;font-size:13px;line-height:1.6;}',
    '  #p24-yearend-popup .p24yp__ask{margin-top:10px;padding-top:9px;}',
    '  #p24-yearend-popup .p24yp__acts{margin-top:11px;gap:8px;}',
    '  #p24-yearend-popup .p24yp__btn{min-height:46px;padding:0 6px;font-size:13px;}',
    '}',
    '@keyframes p24yp-up-m{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}',
    '@media (prefers-reduced-motion:reduce){#p24-yearend-popup,#p24-yearend-popup .p24yp__card{animation:none;}}'
  ].join('\n');

  function build(onClose) {
    if (!document.getElementById(STYLE_ID)) {
      var st = el('style');
      st.id = STYLE_ID;
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }

    var root = el('div');
    root.id = ROOT_ID;
    root.className = 'p24yp';
    root.setAttribute('role', 'presentation');

    var card = el('div', 'p24yp__card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'p24yp-title');
    card.setAttribute('aria-describedby', 'p24yp-hi');

    var bar = el('div', 'p24yp__bar');
    bar.setAttribute('aria-hidden', 'true');
    card.appendChild(bar);

    var closeX = el('button', 'p24yp__x', '\u00D7');
    closeX.type = 'button';
    closeX.setAttribute('aria-label', '배송 안내 닫기');
    closeX.addEventListener('click', onClose);
    card.appendChild(closeX);

    var inner = el('div', 'p24yp__in');

    inner.appendChild(el('span', 'p24yp__label', '배송 안내'));

    var title = el('h2', 'p24yp__title', '2026 연말 · 2027 신정 배송 안내');
    title.id = 'p24yp-title';
    inner.appendChild(title);

    var hi = el('p', 'p24yp__hi', '한 해 동안 판24를 찾아 주셔서 감사합니다. 연말연시 택배 일정으로 출고가 아래와 같이 운영됩니다.');
    hi.id = 'p24yp-hi';
    inner.appendChild(hi);

    var sched = el('dl', 'p24yp__sched');
    function addRow(label, value, sub, hl) {
      var row = el('div', 'p24yp__row' + (hl ? ' p24yp__row--hl' : ''));
      row.appendChild(el('dt', 'p24yp__dt', label));
      var dd = el('dd', 'p24yp__dd');
      dd.appendChild(el('span', 'p24yp__val', value));
      if (sub) dd.appendChild(el('span', 'p24yp__sub', sub));
      row.appendChild(dd);
      sched.appendChild(row);
    }
    addRow('연말 마지막 출고', '12월 30일(수)', null, false);
    addRow('택배 출고 휴무', '12월 31일(목) ~ 1월 3일(일)', '1월 1일 신정 · 주말 포함', false);
    addRow('정상 발송 재개', '2027년 1월 4일(월) 순차 발송', null, true);
    inner.appendChild(sched);

    inner.appendChild(el('p', 'p24yp__note', '주문제작 상품은 제작 완료 후 출고되며, 연말연시 물량 증가로 배송이 1~2일 지연될 수 있습니다.'));

    var ask = el('div', 'p24yp__ask');
    ask.appendChild(el('span', 'p24yp__askk', '문의'));
    ask.appendChild(document.createTextNode(' '));
    var tel = el('a', 'p24yp__tel', '031-975-0628');
    tel.setAttribute('href', 'tel:031-975-0628');
    ask.appendChild(tel);
    inner.appendChild(ask);

    var acts = el('div', 'p24yp__acts');
    var hideToday = el('button', 'p24yp__btn p24yp__btn--ghost', '오늘 하루 보지 않기');
    hideToday.type = 'button';
    hideToday.addEventListener('click', function () { onClose('today'); });
    var closeBtn = el('button', 'p24yp__btn p24yp__btn--dark', '닫기');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', function () { onClose('close'); });
    acts.appendChild(hideToday);
    acts.appendChild(closeBtn);
    inner.appendChild(acts);

    card.appendChild(inner);
    root.appendChild(card);
    (document.body || document.documentElement).appendChild(root);
    return root;
  }

  function init() {
    try {
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (Date.now() > Date.parse(EXPIRY_ISO)) return;
      if (document.getElementById(ROOT_ID)) return;

      var today = kstToday();
      try {
        if (localStorage.getItem(STORAGE_KEY) === today) return;
      } catch (_e) {}

      var shownAt = Date.now();
      var prevOverflow = null;
      var root = null;
      var closed = false;

      function onKey(e) {
        if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
          try { e.preventDefault(); } catch (_e) {}
          close();
        }
      }

      function close(mode) {
        if (closed) return;
        closed = true;
        if (mode === 'today') {
          try { localStorage.setItem(STORAGE_KEY, today); } catch (_e) {}
        }
        document.removeEventListener('keydown', onKey, true);
        try { if (root && root.parentNode) root.parentNode.removeChild(root); } catch (_e) {}
        try {
          if (prevOverflow !== null) document.documentElement.style.overflow = prevOverflow;
        } catch (_e) {}
        try { window.__PAN24_YE_POPUP__ = { shownAt: shownAt, closedAt: Date.now(), mode: mode || 'close' }; } catch (_e) {}
      }

      function open() {
        root = build(close);
        root.addEventListener('click', function (e) {
          if (e.target === root) close();
        });
        document.addEventListener('keydown', onKey, true);
        try {
          prevOverflow = document.documentElement.style.overflow || '';
          document.documentElement.style.overflow = 'hidden';
        } catch (_e) {}
        try {
          window.__PAN24_YE_POPUP__ = { shownAt: shownAt, closedAt: null, mode: null };
          window.__PAN24_DIRECT__ = window.__PAN24_DIRECT__ || {};
          window.__PAN24_DIRECT__.yearendPopup = 1;
        } catch (_e) {}
      }

      open();
    } catch (e) {
      if (window.console && console.warn) console.warn('[PAN24 yearend popup]', e);
    }
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  } catch (_e) {}
})();

/* ===== v19.17→v19.20 (2026-12-28e→h) 홈 #about 「판24 제작 스토리」·잉크 보강·출력 체크리스트 — 메인(/) 전용 독립 IIFE =====
   · ① #about 첫 .split__p 안의 "고해상도 인화와 무광 코팅을 더합니다." 문장을
        "담기 전, 대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 고해상도 출력하고 무광 코팅을 더해 선명하게 마감합니다."
        로 정확히 치환(텍스트 노드만 교체 — 앞뒤 문장 보존 · v19.18 '프레임에 대형 피그먼트 장비에서' 조사 중복 해소)
   · ② #about .split__facts 체크리스트의 '완전 조립 포장' 바로 위에 4번째(순서상 3번째) 항목 삽입 (v19.19)
        <li><b>고해상도 피그먼트 출력</b><span>대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 출력하고 무광 코팅을 더해 마감합니다.</span></li>
        기존 항목과 완전히 동일한 DOM 구조(li > b + span · 클래스 없음 · 추가 속성 없음) · data-p24-about-facts="1" 가드 + 제목 텍스트 중복 검사 idempotent
   · ③ .split__media 바로 아래에 「판24 제작 스토리」 가로 카드 삽입 — v19.20 PC 3열 대칭 · 대표님 확정 문구
        배지 '판24 제작 스토리'(#B4EFEB/#1F4A46) · 제목 h3 '고객님,' · 본문 1·2(둘째 문단 #26231F·500) · 각주(연출 이미지 안내) 문구·요소 제거
        PC(>768px): [좌 176×112 대표님 사진] · [본문] · [우 176×112 웜 흑백 플로터 사진] 3열 · 세로 중앙 정렬(align-items:center) · padding 16px clamp(28px,5vw,72px) · gap 28px(우측 사진 margin-left:auto)
        PC 문구: 배지 13px · 제목 22px · 본문 clamp(13px, calc(0.9375vw + 1px), 14.5px) (1440px=14.5px · 1280px=13px — 우측 사진과 겹침·줄바꿈 없이 1줄)
        모바일(≤768px): v19.22 2행 그리드(사진 왼쪽 102×72 · 오른쪽 칼럼 = 배지 '판24 제작 스토리'(상단) / 「고객님,」 제목 17.5px(아래로 내려 사진 아랫선에 맞춤)) · 본문 2문단 13px(제목 아래 8px) · 우측 플로터 사진 display:none
   · DOM API(createElement / textContent)만 사용 — innerHTML 0건 · data-p24-about-story="1" idempotent 가드
   · 이미지 jsDelivr 영구 URL: https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@2a70f0daaa6d2ae4be59ef80838642fb88c093aa/assets/maker_side_profile_bw_1228.jpg
        (커밋 2a70f0daaa6d2ae4be59ef80838642fb88c093aa · 1000×562 · JPEG q86 · 124,370B · sha256 be7fed52…)
   · v19.20 우측 플로터 이미지 jsDelivr 영구 URL: https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@671bb150a72c8fb020829cbeea02eef01cb2d2ed/assets/about_plotter_bw_1228.jpg
        (커밋 671bb150a72c8fb020829cbeea02eef01cb2d2ed · 1248×832 · JPEG 171,412B · sha256 0f80d69f…)
   · PC(>768px) 좌우 가로 카드(#about .wrap 안, max-width:100%) / 모바일(≤768px) 썸네일 헤더 + 본문 · 가로 오버플로우 0 */
(function initAboutMakerStory() {
  'use strict';
  var STYLE_ID = 'p24-about-story-style';
  var GUARD_ATTR = 'data-p24-about-story';
  var CARD_ID = 'p24-about-story';
  var FACTS_GUARD = 'data-p24-about-facts';
  var FACT_TITLE = '고해상도 피그먼트 출력';
  var FACT_DESC = '대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 출력하고 무광 코팅을 더해 마감합니다.';
  var FACT_BEFORE = '완전 조립 포장';
  var IMG_URL = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@f0db08e5c7ad1674815136fd52b724bc47b4ef37/assets/home-webp/maker_side_profile_bw_1228.webp';
  var PLOTTER_URL = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@f0db08e5c7ad1674815136fd52b724bc47b4ef37/assets/home-webp/about_plotter_bw_1228.webp';
  var OLD_SENTENCE = '고해상도 인화와 무광 코팅을 더합니다.';
  var NEW_SENTENCE = '담기 전, 대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 고해상도 출력하고 무광 코팅을 더해 선명하게 마감합니다.';
  var CHIP_TEXT = '판24 제작 스토리';
  var TITLE_TEXT = '고객님,';
  var BODY1_TEXT = '디자인·출력·액자 제작·검수·포장까지 한 점 한 점 직접 챙겨, 주문 후 받으시는 기쁨과 설치 후 후회하지 않는 만족감까지 드리고 싶습니다.';
  var BODY2_TEXT = '단 1개의 제품도 허투루 만들지 않겠습니다.';

  var CSS = [
    '#about .p24abs{display:flex;align-items:center;gap:20px;margin:14px 0 0;padding:16px 20px;background:#FCFBF8;border:1px solid #EAE7DF;border-radius:14px;box-sizing:border-box;min-width:0;max-width:100%;font-family:\'Pretendard Variable\',Pretendard,-apple-system,BlinkMacSystemFont,\'Apple SD Gothic Neo\',\'Malgun Gothic\',\'Noto Sans KR\',sans-serif;text-align:left;-webkit-font-smoothing:antialiased;}',
    '#about .p24abs *{box-sizing:border-box;}',
    '#about .p24abs__fig{margin:0;padding:0;flex:0 0 176px;width:176px;height:112px;border-radius:10px;overflow:hidden;background:#EDEAE2;min-width:0;display:block;}',
    '#about .p24abs__fig img{display:block;width:100%;max-width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;object-fit:cover;object-position:60% 38%;}',
    '#about .p24abs__fig--right{display:none;}',
    '#about .p24abs__txt{flex:1 1 auto;min-width:0;max-width:100%;padding:0;}',
    '#about .p24abs__chip{display:inline-flex;align-items:center;margin:0;padding:3px 10px;border-radius:999px;background:#B4EFEB;color:#1F4A46;font-size:12px;font-weight:600;line-height:1.3;letter-spacing:.01em;}',
    '#about .p24abs__title{margin:5px 0 0;padding:0;font-size:20px;font-weight:500;line-height:1.3;letter-spacing:-.025em;color:#18181B;word-break:keep-all;overflow-wrap:break-word;}',
    '#about .p24abs__body{margin:4px 0 0;padding:0;font-size:13px;font-weight:400;line-height:1.55;letter-spacing:-.01em;color:#4A453D;word-break:keep-all;overflow-wrap:break-word;max-width:900px;}',
    '#about .p24abs__body.p24abs__body--strong{margin-top:1px;color:#26231F;font-weight:500;}',
    '@media (min-width:769px){',
    '  #about .p24abs{margin-top:14px;padding:16px clamp(28px, 5vw, 72px);gap:28px;border-radius:14px;}',
    '  #about .p24abs__fig{flex:0 0 176px;width:176px;height:112px;}',
    '  #about .p24abs__fig--right{display:block;flex:0 0 176px;width:176px;height:112px;margin-left:auto;}',
    '  #about .p24abs__fig--right img{object-position:50% 50%;}',
    '  #about .p24abs__txt{flex:1 1 auto;padding:0;}',
    '  #about .p24abs__chip{font-size:13px;}',
    '  #about .p24abs__title{font-size:22px;}',
    '  #about .p24abs__body{font-size:clamp(13px, calc(0.9375vw + 1px), 14.5px);max-width:none;}',
    '}',
    '@media (max-width:768px){',
    '  #about .p24abs{display:grid;grid-template-columns:102px minmax(0,1fr);grid-template-areas:"fig chip" "fig title" "b1 b1" "b2 b2";column-gap:12px;row-gap:0;align-items:center;margin:12px 0 0;padding:14px;border-radius:12px;}',
    '  #about .p24abs__fig{grid-area:fig;flex:none;width:102px;height:72px;align-self:start;border-radius:6px;}',
    '  #about .p24abs__fig img{object-position:60% 35%;}',
    '  #about .p24abs__txt{display:contents;}',
    '  #about .p24abs__chip{grid-area:chip;justify-self:start;align-self:start;margin:2px 0 0;padding:3px 9px;font-size:12px;}',
    '  #about .p24abs__title{grid-area:title;align-self:end;margin:14px 0 0;font-size:17.5px;line-height:1.3;}',
    '  #about .p24abs__body{grid-area:b1;margin:8px 0 0;font-size:13px;line-height:1.55;max-width:none;}',
    '  #about .p24abs__body.p24abs__body--strong{grid-area:b2;margin:0;}',
    '}'
  ].join('\n');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = el('style');
    st.id = STYLE_ID;
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function patchIntroText(about) {
    var ps = about.querySelectorAll('.split__p');
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p || p.textContent.indexOf(OLD_SENTENCE) === -1) continue;
      var hit = false;
      try {
        var walker = document.createTreeWalker(p, 4 /* NodeFilter.SHOW_TEXT */, null, false);
        var node;
        while ((node = walker.nextNode())) {
          var v = node.nodeValue || '';
          if (v.indexOf(OLD_SENTENCE) !== -1) {
            node.nodeValue = v.replace(OLD_SENTENCE, NEW_SENTENCE);
            hit = true;
          }
        }
      } catch (_e1) {}
      if (!hit) {
        /* 문장이 여러 텍스트 노드로 쪼개진 경우 폴백 — textContent 문자열 치환(innerHTML 미사용) */
        p.textContent = p.textContent.replace(OLD_SENTENCE, NEW_SENTENCE);
        hit = true;
      }
      if (hit) return true;
    }
    return false;
  }

  /* v19.19 ① #about .split__facts 체크리스트 — '완전 조립 포장' 바로 위에 '고해상도 피그먼트 출력' 삽입
     기존 항목과 완전히 동일한 DOM 구조: <li><b>제목</b><span>설명</span></li> (클래스·속성 추가 없음) */
  function ensureFactsItem(about) {
    var list = about.querySelector('.split__facts');
    if (!list) return false;
    if (list.getAttribute(FACTS_GUARD) === '1') return true;
    var target = null;
    var items = list.children;
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      if (!li || li.tagName !== 'LI') continue;
      var b = li.querySelector('b');
      var label = b ? (b.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (label === FACT_TITLE) { list.setAttribute(FACTS_GUARD, '1'); return true; }
      if (label === FACT_BEFORE) target = li;
    }
    var item = document.createElement('li');
    var bb = document.createElement('b');
    bb.textContent = FACT_TITLE;
    var sp = document.createElement('span');
    sp.textContent = FACT_DESC;
    item.appendChild(bb);
    item.appendChild(sp);
    if (target) list.insertBefore(item, target);
    else list.appendChild(item);
    list.setAttribute(FACTS_GUARD, '1');
    return true;
  }

  function buildCard() {
    var card = el('div', 'p24abs');
    card.id = CARD_ID;
    card.setAttribute(GUARD_ATTR, '1');
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', '판24 제작 스토리');

    var fig = el('figure', 'p24abs__fig');
    var img = el('img', 'p24abs__img');
    img.src = IMG_URL;
    img.alt = '판24 제작 스토리 연출 이미지';
    img.width = 1000;
    img.height = 562;
    img.loading = 'lazy';
    img.decoding = 'async';
    fig.appendChild(img);
    card.appendChild(fig);

    var txt = el('div', 'p24abs__txt');
    txt.appendChild(el('span', 'p24abs__chip', CHIP_TEXT));
    txt.appendChild(el('h3', 'p24abs__title', TITLE_TEXT));
    txt.appendChild(el('p', 'p24abs__body', BODY1_TEXT));
    txt.appendChild(el('p', 'p24abs__body p24abs__body--strong', BODY2_TEXT));
    card.appendChild(txt);

    /* v19.20 — PC 3열 대칭: 우측 176×112 웜 흑백 플로터 사진 (모바일 ≤768px은 CSS로 display:none) */
    var figR = el('figure', 'p24abs__fig p24abs__fig--right');
    var imgR = el('img', 'p24abs__img');
    imgR.src = PLOTTER_URL;
    imgR.alt = '대형 피그먼트 출력 장비 연출 이미지';
    imgR.width = 1248;
    imgR.height = 832;
    imgR.loading = 'lazy';
    imgR.decoding = 'async';
    figR.appendChild(imgR);
    card.appendChild(figR);

    return card;
  }

  function apply() {
    try {
      var about = document.getElementById('about');
      if (!about) return false;
      var ok = true;
      if (!document.querySelector('[' + GUARD_ATTR + '="1"]')) {
        ensureStyle();
        patchIntroText(about);

        var media = about.querySelector('.split__media');
        if (media && media.parentNode) {
          var card = buildCard();
          media.parentNode.insertBefore(card, media.nextSibling);
        } else {
          ok = false;
        }
      }
      if (!ensureFactsItem(about)) ok = false;
      return ok;
    } catch (e) {
      if (window.console && console.warn) console.warn('[PAN24 about story]', e);
      return false;
    }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (apply()) return;

      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (apply() || tries >= 24) clearInterval(timer);
      }, 250);
      window.addEventListener('load', function () { try { apply(); } catch (_e2) {} });
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();

/* ===== v19.25 (2026-12-29b) /59 회사소개 · /54 오시는 길 — 확정 시안 라이브 반영 (경로 스코프 전용, 독립 IIFE) =====
   · 정확히 /59·/54 두 경로(끝 '/' 허용)에서만 동작 — 다른 페이지·/admin 에서는 CSS·DOM 변화 0.
   · 아임웹 헤더(#doz_header_wrap · 모바일 로고 47px 포함)와 푸터(#doz_footer_wrap · v18 푸터 · 공통 CUSTOMER CENTER 섹션)는 그대로 두고,
     본문 섹션(섹션_first ~)만 확정 시안(preview_59_about.html · preview_54_location.html) 본문 마크업(#p24-al-root)으로 교체한다.
     시안의 '미리보기 시안' 리본·가짜 헤더/푸터는 넣지 않는다.
   · CSS 는 전부 #p24-al-root 로 스코프. 로더가 head 에서 동기 실행되므로 첫 페인트 전에 주입되고,
     옛 본문 섹션은 html.p24-al-59 / html.p24-al-54 규칙으로 즉시 숨긴 뒤 DOMContentLoaded(또는 헤더 등장 즉시) 새 본문을 붙이고 제거한다.
   · 이미지 5장: jsDelivr data-pan24-base + assets/ — clean_workshop_1~3.jpg · maker_side_profile_bw_1228.jpg(기존 재사용) · map_pan24_light.png
   · 링크: /59 → /54 https://www.pan24.com/54 · /54 → /59 https://www.pan24.com/59 · '맞춤 액자 보러 가기' → https://www.pan24.com/
   · /54 지도 이미지 클릭 → 네이버 길찾기(http://naver.me/Gx67V5rM) · 주소 복사 · tel:031-975-0628 · mailto:intu669@naver.com · 카카오맵 보기 동작.
   · 안전망: 8초 안에 새 본문이 붙지 못하면 경로 클래스·스타일을 되돌려 옛 본문이 그대로 보이게 한다. */
(function initAboutLocationPages() {
  'use strict';
  var ABOUT_CSS = "#p24-al-root{--ink:#18181B;\n  --ink-soft:#1D1C19;\n  --body:#4A453D;\n  --muted:#5B564E;\n  --line:rgba(24,24,27,.10);\n  --line-strong:rgba(24,24,27,.16);\n  --ivory:#F7F6F3;\n  --stone:#F2F0EB;\n  --accent:#046C3B;\n  --white:#FFFFFF;\n  --radius:20px;\n  --maxw:1180px;}\n#p24-al-root, #p24-al-root *{box-sizing:border-box;}\n#p24-al-root{margin:0;background:var(--white);color:var(--body);\n  font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif;\n  font-size:15.5px;line-height:1.72;letter-spacing:-.01em;word-break:keep-all;\n  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;}\n#p24-al-root img{display:block;max-width:100%;}\n#p24-al-root a{color:inherit;text-decoration:none;}\n#p24-al-root .wrap{max-width:var(--maxw);margin:0 auto;padding:0 40px;}\n#p24-al-root .eyebrow{display:inline-flex;align-items:center;gap:9px;margin:0 0 18px;font-size:13px;font-weight:500;letter-spacing:.16em;color:var(--accent);text-transform:uppercase;line-height:1.3;}\n#p24-al-root .eyebrow::before{content:\"\";width:22px;height:1.5px;background:var(--accent);display:block;}\n#p24-al-root h1,#p24-al-root h2,#p24-al-root h3{margin:0;color:var(--ink);letter-spacing:-.025em;font-weight:500;}\n#p24-al-root h1{font-size:50px;line-height:1.24;}\n#p24-al-root h2{font-size:31px;line-height:1.32;letter-spacing:-.028em;}\n#p24-al-root h3{font-size:18.5px;line-height:1.42;letter-spacing:-.02em;}\n#p24-al-root .lead{margin:22px 0 0;font-size:17px;line-height:1.68;color:var(--body);font-weight:500;max-width:640px;}\n#p24-al-root .sec-head{margin-bottom:38px;}\n#p24-al-root .sec-head h2 + p{margin:14px 0 0;font-size:15.5px;line-height:1.72;color:var(--muted);max-width:560px;}\n#p24-al-root .hero{background:var(--white);padding:76px 0 58px;}\n#p24-al-root .hero .lead{max-width:620px;}\n#p24-al-root .hero-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px;}\n#p24-al-root .fact{display:inline-flex;align-items:center;gap:8px;padding:8px 15px 8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--ivory);font-size:14px;font-weight:500;color:var(--ink);line-height:1.4;letter-spacing:-.01em;}\n#p24-al-root .fact i{width:6px;height:6px;border-radius:50%;background:var(--accent);display:block;flex:none;}\n#p24-al-root .story{padding:26px 0 84px;}\n#p24-al-root .story-grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:56px;align-items:center;}\n#p24-al-root .story-photo{margin:0;border-radius:var(--radius);overflow:hidden;background:var(--stone);border:1px solid var(--line);}\n#p24-al-root .story-photo img{width:100%;aspect-ratio:16/10.6;object-fit:cover;}\n#p24-al-root .story-copy h2{margin-bottom:22px;}\n#p24-al-root .story-copy p{margin:0 0 16px;font-size:15.5px;line-height:1.78;color:var(--body);}\n#p24-al-root .story-copy p:last-of-type{margin-bottom:0;}\n#p24-al-root .sign{margin-top:26px !important;display:flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:var(--ink);letter-spacing:-.01em;}\n#p24-al-root .sign::before{content:\"\";width:26px;height:1.5px;background:var(--ink);display:block;}\n#p24-al-root .strengths{background:var(--ivory);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:82px 0 86px;}\n#p24-al-root .cards4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;}\n#p24-al-root .card{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:28px 26px 30px;display:flex;flex-direction:column;}\n#p24-al-root .card .ico{width:42px;height:42px;border-radius:12px;background:var(--ivory);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--ink);margin-bottom:20px;}\n#p24-al-root .card .num{font-size:13.5px;font-weight:500;letter-spacing:.08em;color:var(--accent);margin-bottom:8px;}\n#p24-al-root .card h3{margin-bottom:10px;}\n#p24-al-root .card p{margin:0;font-size:15px;line-height:1.7;color:var(--body);}\n#p24-al-root .workshop{padding:84px 0 88px;}\n#p24-al-root .workshop .sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:40px;margin-bottom:34px;}\n#p24-al-root .workshop .sec-head > div{flex:none;}\n#p24-al-root .workshop .sec-head p.note{margin:0;font-size:15px;line-height:1.7;color:var(--muted);max-width:380px;padding-bottom:4px;}\n#p24-al-root .photos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;}\n#p24-al-root .photos figure{margin:0;min-width:0;}\n#p24-al-root .photos .ph{border-radius:16px;overflow:hidden;background:var(--stone);border:1px solid var(--line);}\n#p24-al-root .photos img{width:100%;aspect-ratio:16/10;object-fit:cover;}\n#p24-al-root .photos figcaption{display:flex;align-items:baseline;gap:10px;margin-top:14px;font-size:15px;font-weight:500;color:var(--ink);letter-spacing:-.015em;}\n#p24-al-root .photos figcaption span{font-size:13.5px;font-weight:500;color:var(--accent);letter-spacing:.06em;}\n#p24-al-root .cta{background:var(--ivory);border-top:1px solid var(--line);padding:70px 0 74px;text-align:center;}\n#p24-al-root .cta p{margin:14px 0 0;font-size:15.5px;color:var(--muted);}\n#p24-al-root .cta h2{font-size:28px;}\n#p24-al-root .btns{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:30px;}\n#p24-al-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 28px;border-radius:999px;font-size:15.5px;font-weight:500;letter-spacing:-.01em;line-height:1;border:1px solid var(--ink);}\n#p24-al-root .btn-primary{background:var(--ink);color:#fff;}\n#p24-al-root .btn-line{background:var(--white);color:var(--ink);border-color:var(--line-strong);}\n#p24-al-root .btn .arr{font-weight:500;}\n@media (max-width:991px){\n#p24-al-root .wrap{padding:0 20px;}\n#p24-al-root{font-size:15px;}\n#p24-al-root h1{font-size:31px;line-height:1.3;}\n#p24-al-root h2{font-size:24px;line-height:1.36;}\n#p24-al-root .hero{padding:44px 0 34px;}\n#p24-al-root .lead{font-size:15.5px;margin-top:16px;}\n#p24-al-root .hero-facts{margin-top:22px;gap:8px;}\n#p24-al-root .fact{font-size:13.5px;padding:7px 13px 7px 11px;}\n#p24-al-root .eyebrow{margin-bottom:14px;font-size:13px;}\n#p24-al-root .story{padding:10px 0 56px;}\n#p24-al-root .story-grid{grid-template-columns:1fr;gap:26px;}\n#p24-al-root .story-photo img{aspect-ratio:16/10.5;}\n#p24-al-root .story-copy h2{margin-bottom:16px;}\n#p24-al-root .story-copy p{font-size:15px;line-height:1.74;margin-bottom:13px;}\n#p24-al-root .sign{margin-top:20px !important;font-size:14.5px;}\n#p24-al-root .strengths{padding:52px 0 56px;}\n#p24-al-root .sec-head{margin-bottom:24px;}\n#p24-al-root .sec-head h2 + p,#p24-al-root .workshop .sec-head p.note{font-size:14.5px;}\n#p24-al-root .cards4{grid-template-columns:1fr;gap:10px;}\n#p24-al-root .card{display:grid;grid-template-columns:42px minmax(0,1fr);column-gap:14px;padding:18px 18px 19px;border-radius:16px;}\n#p24-al-root .card .ico{grid-row:1/4;width:42px;height:42px;margin:0;border-radius:12px;align-self:start;}\n#p24-al-root .card .num{font-size:13.5px;margin:1px 0 3px;grid-column:2;}\n#p24-al-root .card h3{font-size:17px;margin-bottom:5px;grid-column:2;}\n#p24-al-root .card p{font-size:14.5px;line-height:1.66;grid-column:2;}\n#p24-al-root .workshop{padding:52px 0 58px;}\n#p24-al-root .workshop .sec-head{display:block;margin-bottom:20px;}\n#p24-al-root .workshop .sec-head p.note{margin-top:10px;max-width:none;}\n#p24-al-root .photos{display:flex;overflow-x:auto;gap:12px;margin:0 -20px;padding:0 20px 6px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;}\n#p24-al-root .photos::-webkit-scrollbar{display:none;}\n#p24-al-root .photos figure{flex:0 0 76%;scroll-snap-align:start;}\n#p24-al-root .photos .ph{border-radius:14px;}\n#p24-al-root .photos figcaption{font-size:14.5px;margin-top:11px;}\n#p24-al-root .cta{padding:48px 0 52px;}\n#p24-al-root .cta h2{font-size:22px;}\n#p24-al-root .cta p{font-size:14.5px;}\n#p24-al-root .btns{margin-top:22px;gap:10px;}\n#p24-al-root .btn{height:50px;padding:0 22px;font-size:15px;width:100%;max-width:330px;}\n}\n\n/* ===== v19.25 라이브 전용 보정 ===== */\n#p24-al-root{display:block;width:100%;max-width:100%;margin:0;padding:0;box-sizing:border-box;background:#fff;text-align:left;}\n#p24-al-root *,#p24-al-root *::before,#p24-al-root *::after{box-sizing:border-box;}\n#p24-al-root img{display:block;max-width:100%;height:auto;border:0;}\n#p24-al-root a{color:inherit;text-decoration:none;}\n#p24-al-root button{cursor:pointer;font-family:inherit;-webkit-appearance:none;appearance:none;}\n/* 아임웹 테마(custom.cm·site.css) 충돌 보정 — 테마 .num(핑크 배지) · .btn.btn-line(!important 초록 버튼) */\n#p24-al-root .card .num{display:block;width:auto;height:auto;background:transparent;line-height:inherit;text-align:left;padding:0;}\n#p24-al-root .btn.btn-line{background-color:#FFFFFF !important;color:#18181B !important;border-color:rgba(24,24,27,.16) !important;font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;}\n#p24-al-root .btn.btn-line:hover{background-color:#FAF9F6 !important;color:#18181B !important;border-color:#C6C1B6 !important;}\n/* 아임웹 테마 부트스트랩/clearfix 잔재 제거 — .row 좌우 -15px 마진 · .wrap/.row/.card clearfix 가상요소(그리드·플렉스에 추가 행/열 생성) · dt/dd line-height · .nw */\n#p24-al-root .row{margin-left:0 !important;margin-right:0 !important;}\n#p24-al-root .wrap::before,#p24-al-root .wrap::after,#p24-al-root .row::before,#p24-al-root .row::after,#p24-al-root .card::before,#p24-al-root .card::after{content:none !important;display:none !important;}\n#p24-al-root .hours dt,#p24-al-root .hours dd{line-height:inherit;}\n#p24-al-root .nw{white-space:nowrap;}\n/* 아임웹 모바일 헤더(고정 오버레이, --pan24-hdr-h) 아래로 첫 콘텐츠가 가리지 않게 — PC(>=992px)는 헤더가 흐름에 있어 여백 불필요 */\n@media (max-width:991px){\n  #p24-al-root .hero{padding-top:calc(var(--pan24-hdr-h, 129px) + 18px) !important;}\n}\n@media (max-width:820px){\n  #p24-al-root .hero{padding-top:calc(var(--pan24-hdr-h, 129px) + 14px) !important;}\n}\n\n/* 옛 아임웹 본문 섹션은 새 본문(#p24-al-root)이 붙는 즉시 숨김 — 첫 페인트 옛 내용 깜박임 0 */\nhtml.p24-al-59 #s201905255ce91dfce8b3b,html.p24-al-59 #s2020070800a8316916e62{display:none !important;}\n";
  var ABOUT_HTML = "<section class=\"hero\">\n    <div class=\"wrap\">\n      <p class=\"eyebrow\">About PAN24</p>\n      <h1>작은 액자 하나도,<br>20년 노하우로 직접 완성합니다.</h1>\n      <p class=\"lead\">파주 공방에서 상담부터 고해상도 출력, 프레임 재단·조립, 출고 전 검수까지 직접 챙깁니다. 고객의 신뢰에 좋은 작품으로 보답하겠습니다.</p>\n      <div class=\"hero-facts\">\n        <span class=\"fact\"><i></i>파주 공장 직영 제작</span>\n        <span class=\"fact\"><i></i>국내산 알루미늄 몰딩 · PC 보호창</span>\n        <span class=\"fact\"><i></i>평일 12:00 이전 결제 시 당일 발송</span>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"story\">\n    <div class=\"wrap story-grid\">\n      <figure class=\"story-photo\">\n        <img src=\"__P24_ASSET__maker_side_profile_bw_1228.jpg\" alt=\"판24 제작 스토리 이미지\">\n      </figure>\n      <div class=\"story-copy\">\n        <p class=\"eyebrow\">Who we are</p>\n        <h2>고객의 신뢰에,<br>좋은 작품으로 보답합니다.</h2>\n        <p>판24는 파주 공방에서 문을 연 맞춤 액자 제작 브랜드입니다. 고객이 맡겨 주신 작품 하나하나를 소중히 여기는 마음으로, 상담부터 출력·재단·조립·검수까지 모든 과정을 직접 진행합니다.</p>\n        <p>액자 테두리와 보호창 하나도 그냥 쓰지 않습니다. 국내산 알루미늄 몰딩과 충격에 강한 국내산 폴리카보네이트(PC) 보호창을 사용하고, 고해상도 피그먼트 출력에 무광 코팅을 더해 작품의 색과 질감을 맑게 담아냅니다. 작은 액자 하나도 소중히 제작한다는 마음으로 오늘도 작업대 앞에 섭니다.</p>\n        <p class=\"sign\">판24 대표 정승욱</p>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"strengths\">\n    <div class=\"wrap\">\n      <div class=\"sec-head\">\n        <p class=\"eyebrow\">Why PAN24</p>\n        <h2>직접 만들기에, 품질을 타협하지 않습니다.</h2>\n        <p>파주 공장에서 한 번에 진행하기 때문에, 작은 부분까지 눈으로 확인하고 챙길 수 있습니다.</p>\n      </div>\n      <div class=\"cards4\">\n        <article class=\"card\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20V10l6 3V10l6 3V8l6 4v8H3z\"/><path d=\"M7 20v-3h3v3\"/></svg>\n          </div>\n          <div class=\"num\">01</div>\n          <h3>파주 공장 직영</h3>\n          <p>상담 → 고해상 피그먼트 출력 → 프레임 재단·조립 → 출고 전 검수를 파주 공장에서 직접 진행합니다.</p>\n        </article>\n        <article class=\"card\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M6 14v5h12v-5\"/><path d=\"M7 10.5h4\"/></svg>\n          </div>\n          <div class=\"num\">02</div>\n          <h3>고해상도 피그먼트 출력</h3>\n          <p>대형 피그먼트 장비에서 고해상도로 출력하고 무광 코팅을 더해, 선명하게 마감합니다.</p>\n        </article>\n        <article class=\"card\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"1.5\"/><rect x=\"8.5\" y=\"8.5\" width=\"7\" height=\"7\"/></svg>\n          </div>\n          <div class=\"num\">03</div>\n          <h3>국내산 몰딩 · PC 보호창</h3>\n          <p>국내산 알루미늄 몰딩과 충격에 강한 국내산 폴리카보네이트(PC) 보호창으로 작품을 안전하게 담습니다.</p>\n        </article>\n        <article class=\"card\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 8.5 12 4l8.5 4.5v7L12 20l-8.5-4.5v-7z\"/><path d=\"M3.5 8.5 12 13l8.5-4.5\"/><path d=\"M12 13v7\"/></svg>\n          </div>\n          <div class=\"num\">04</div>\n          <h3>완전 조립 · 안전 포장</h3>\n          <p>출고 전 검수를 마친 제품은 완전 조립한 상태로 안전하게 포장해 보냅니다. 평일 12:00 이전 결제 시 당일 발송(주문량에 따라 변동).</p>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"workshop\">\n    <div class=\"wrap\">\n      <div class=\"sec-head\">\n        <div>\n          <p class=\"eyebrow\">Workshop</p>\n          <h2>파주 공방 둘러보기</h2>\n        </div>\n        <p class=\"note\">대형 출력기와 몰딩 샘플, 재단·조립 작업장이 한 공간에 있습니다. 사진은 실제 파주 공방 모습입니다.</p>\n      </div>\n      <div class=\"photos\">\n        <figure>\n          <div class=\"ph\"><img src=\"__P24_ASSET__clean_workshop_1.jpg\" alt=\"대형 출력기와 플로터가 있는 작업실\"></div>\n          <figcaption><span>01</span>대형 출력 · 플로터실</figcaption>\n        </figure>\n        <figure>\n          <div class=\"ph\"><img src=\"__P24_ASSET__clean_workshop_2.jpg\" alt=\"몰딩 샘플과 작업대, 롤 출력물\"></div>\n          <figcaption><span>02</span>몰딩 샘플 · 작업대</figcaption>\n        </figure>\n        <figure>\n          <div class=\"ph\"><img src=\"__P24_ASSET__clean_workshop_3.jpg\" alt=\"재단과 조립이 이루어지는 작업장\"></div>\n          <figcaption><span>03</span>재단 · 조립 작업장</figcaption>\n        </figure>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"cta\">\n    <div class=\"wrap\">\n      <h2>공방에서 직접 보고, 직접 받아 가세요.</h2>\n      <p>파주 공장 직영으로 제작하며, 사전 연락 후 방문·직접 수령이 가능합니다.</p>\n      <div class=\"btns\">\n        <a class=\"btn btn-primary\" href=\"https://www.pan24.com/54\">오시는 길 보기 <span class=\"arr\">→</span></a>\n        <a class=\"btn btn-line\" href=\"https://www.pan24.com/\">맞춤 액자 보러 가기 <span class=\"arr\">→</span></a>\n      </div>\n    </div>\n  </section>";
  var LOC_CSS = "#p24-al-root{--ink:#18181B;\n  --ink-soft:#1D1C19;\n  --body:#4A453D;\n  --muted:#5B564E;\n  --line:rgba(24,24,27,.10);\n  --line-strong:rgba(24,24,27,.16);\n  --ivory:#F7F6F3;\n  --stone:#F2F0EB;\n  --accent:#046C3B;\n  --white:#FFFFFF;\n  --radius:20px;\n  --maxw:1180px;}\n#p24-al-root, #p24-al-root *{box-sizing:border-box;}\n#p24-al-root{margin:0;background:var(--white);color:var(--body);\n  font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif;\n  font-size:15.5px;line-height:1.72;letter-spacing:-.01em;word-break:keep-all;\n  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;}\n#p24-al-root img{display:block;max-width:100%;}\n#p24-al-root a{color:inherit;text-decoration:none;}\n#p24-al-root .wrap{max-width:var(--maxw);margin:0 auto;padding:0 40px;}\n#p24-al-root .eyebrow{display:inline-flex;align-items:center;gap:9px;margin:0 0 18px;font-size:13px;font-weight:500;letter-spacing:.16em;color:var(--accent);text-transform:uppercase;line-height:1.3;}\n#p24-al-root .eyebrow::before{content:\"\";width:22px;height:1.5px;background:var(--accent);display:block;}\n#p24-al-root h1,#p24-al-root h2,#p24-al-root h3{margin:0;color:var(--ink);letter-spacing:-.025em;font-weight:500;}\n#p24-al-root h1{font-size:50px;line-height:1.24;}\n#p24-al-root h2{font-size:31px;line-height:1.32;letter-spacing:-.028em;}\n#p24-al-root h3{font-size:18.5px;line-height:1.42;letter-spacing:-.02em;}\n#p24-al-root .lead{margin:18px 0 0;font-size:17px;line-height:1.68;color:var(--body);font-weight:500;max-width:640px;}\n#p24-al-root .sec-head{margin-bottom:34px;}\n#p24-al-root .sec-head h2 + p{margin:12px 0 0;font-size:15.5px;line-height:1.72;color:var(--muted);max-width:600px;}\n#p24-al-root .hero{background:var(--white);padding:70px 0 42px;}\n#p24-al-root .mapsec{padding:0 0 76px;}\n#p24-al-root .mapgrid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:26px;align-items:start;}\n#p24-al-root .mapcard{position:relative;margin:0;border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);background:var(--stone);aspect-ratio:800/668;}\n#p24-al-root .mapcard img{width:100%;height:100%;object-fit:cover;object-position:center center;position:absolute;inset:0;}\n#p24-al-root .map-chip{position:absolute;left:18px;bottom:18px;display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:9px 16px 9px 12px;font-size:14px;font-weight:500;color:var(--ink);letter-spacing:-.01em;box-shadow:0 6px 16px rgba(24,24,27,.14);line-height:1.3;}\n#p24-al-root .map-chip i{width:7px;height:7px;border-radius:50%;background:var(--accent);display:block;flex:none;}\n#p24-al-root .map-credit{margin:10px 2px 0;font-size:13.5px;color:var(--muted);letter-spacing:0;}\n#p24-al-root .infocard{align-self:stretch;background:var(--white);border:1px solid var(--line);border-radius:var(--radius);padding:25px 26px 23px;display:flex;flex-direction:column;}\n#p24-al-root .infocard .top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px;}\n#p24-al-root .infocard .top h3{font-size:20px;letter-spacing:-.025em;}\n#p24-al-root .infocard .tag{display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;background:var(--ivory);border:1px solid var(--line);font-size:13.5px;font-weight:500;color:var(--accent);white-space:nowrap;line-height:1.3;}\n#p24-al-root .row{border-top:1px solid var(--line);padding:10px 0 0;margin-top:10px;}\n#p24-al-root .row:first-of-type{border-top:0;padding-top:0;margin-top:0;}\n#p24-al-root .row .lab{display:block;font-size:13.5px;font-weight:500;letter-spacing:.05em;color:var(--muted);line-height:1.4;margin-bottom:2px;}\n#p24-al-root .row .val{font-size:15px;font-weight:500;color:var(--ink);line-height:1.5;letter-spacing:-.01em;}\n#p24-al-root .rowhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:2px;}\n#p24-al-root .rowhead .lab{margin-bottom:0;}\n#p24-al-root .addr-val{display:block;font-size:16px;font-weight:500;color:var(--ink);line-height:1.5;letter-spacing:-.01em;}\n#p24-al-root .copybtn{flex:none;display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 12px;border:1px solid var(--line-strong);border-radius:999px;background:#fff;font-family:inherit;font-size:13.5px;font-weight:500;color:var(--ink);cursor:pointer;line-height:1;white-space:nowrap;}\n#p24-al-root .copybtn.copied{background:var(--ink);color:#fff;border-color:var(--ink);}\n#p24-al-root .contact-line{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;}\n#p24-al-root .contact-line .val{font-size:16px;font-weight:500;}\n#p24-al-root .contact-line .val a{white-space:nowrap;}\n#p24-al-root .contact-line .sub{font-size:13.5px;color:var(--muted);font-weight:500;}\n#p24-al-root .hours{display:grid;grid-template-columns:auto 1fr;column-gap:12px;row-gap:1px;margin:0;font-size:14px;line-height:1.55;}\n#p24-al-root .hours dt{color:var(--muted);font-weight:500;white-space:nowrap;}\n#p24-al-root .hours dd{margin:0;color:var(--ink);font-weight:500;}\n#p24-al-root .hours dd em{font-style:normal;font-weight:500;color:var(--muted);}\n#p24-al-root .row:last-of-type{margin-bottom:14px;}\n#p24-al-root .actions{display:flex;gap:10px;margin-top:auto;padding-top:14px;border-top:1px solid var(--line);}\n#p24-al-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;font-size:15px;font-weight:500;letter-spacing:-.01em;line-height:1;border:1px solid var(--ink);white-space:nowrap;}\n#p24-al-root .btn-primary{background:var(--ink);color:#fff;}\n#p24-al-root .btn-line{background:var(--white);color:var(--ink);border-color:var(--line-strong);}\n#p24-al-root .btn .arr{font-weight:500;}\n#p24-al-root .actions .btn{flex:1;}\n#p24-al-root .band-ivory{background:var(--ivory);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:74px 0 78px;}\n#p24-al-root .band-white{padding:76px 0 80px;}\n#p24-al-root .cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;}\n#p24-al-root .icard{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:26px 26px 28px;}\n#p24-al-root .icard .ico{width:42px;height:42px;border-radius:12px;background:var(--ivory);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--ink);margin-bottom:18px;}\n#p24-al-root .icard h3{margin-bottom:9px;}\n#p24-al-root .icard p{margin:0;font-size:15px;line-height:1.7;color:var(--body);}\n#p24-al-root .icard p + p{margin-top:8px;}\n#p24-al-root .icard .sub{color:var(--muted);font-size:14.5px;}\n#p24-al-root .searchpill{display:flex;align-items:center;gap:8px;margin-top:12px;height:40px;padding:0 14px;border-radius:10px;background:var(--ivory);border:1px solid var(--line);font-size:14px;font-weight:500;color:var(--ink);letter-spacing:-.01em;white-space:nowrap;overflow:hidden;}\n#p24-al-root .searchpill span{color:var(--muted);font-weight:500;}\n#p24-al-root .steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;position:relative;}\n#p24-al-root .step{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:26px 26px 28px;position:relative;}\n#p24-al-root .step .no{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--ink);color:#fff;font-size:15px;font-weight:500;letter-spacing:.02em;margin-bottom:18px;line-height:1;}\n#p24-al-root .step h3{margin-bottom:9px;}\n#p24-al-root .step p{margin:0;font-size:15px;line-height:1.7;color:var(--body);}\n#p24-al-root .step .em{display:inline-block;margin-top:12px;font-size:14px;font-weight:500;color:var(--accent);}\n#p24-al-root .info2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;}\n#p24-al-root .igroup{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:28px 28px 26px;}\n#p24-al-root .igroup h3{margin-bottom:16px;font-size:19px;}\n#p24-al-root .igroup dl{margin:0;}\n#p24-al-root .igroup .dlrow{display:grid;grid-template-columns:132px 1fr;gap:14px;border-top:1px solid var(--line);padding:11px 0;align-items:baseline;}\n#p24-al-root .igroup .dlrow:first-child{border-top:0;padding-top:4px;}\n#p24-al-root .igroup dt{font-size:14px;font-weight:500;color:var(--muted);line-height:1.6;}\n#p24-al-root .igroup dd{margin:0;font-size:15px;font-weight:500;color:var(--ink);line-height:1.6;letter-spacing:-.005em;}\n#p24-al-root .igroup dd a{white-space:nowrap;}\n#p24-al-root .band-dark{background:var(--ink);color:#D6D2CA;padding:64px 0 68px;}\n#p24-al-root .band-dark .inner{display:flex;align-items:center;justify-content:space-between;gap:44px;}\n#p24-al-root .band-dark h2{color:#fff;font-size:28px;line-height:1.36;}\n#p24-al-root .band-dark p{margin:12px 0 0;font-size:15.5px;line-height:1.72;color:#C9C5BD;max-width:640px;}\n#p24-al-root .btn-white{background:#fff;color:var(--ink);border-color:#fff;flex:none;}\n@media (max-width:991px){\n#p24-al-root .wrap{padding:0 20px;}\n#p24-al-root{font-size:15px;}\n#p24-al-root h1{font-size:31px;line-height:1.3;}\n#p24-al-root h2{font-size:24px;line-height:1.36;}\n#p24-al-root .hero{padding:42px 0 28px;}\n#p24-al-root .lead{font-size:15.5px;margin-top:14px;}\n#p24-al-root .eyebrow{margin-bottom:14px;font-size:13px;}\n#p24-al-root .mapsec{padding:0 0 50px;}\n#p24-al-root .mapgrid{grid-template-columns:1fr;gap:16px;}\n#p24-al-root .mapcard{min-height:0;aspect-ratio:800/668;border-radius:16px;}\n#p24-al-root .map-chip{left:12px;bottom:12px;font-size:13.5px;padding:7px 13px 7px 10px;}\n#p24-al-root .map-credit{font-size:13.5px;margin-top:8px;}\n#p24-al-root .infocard{padding:22px 20px 22px;border-radius:16px;align-self:auto;}\n#p24-al-root .infocard .top{margin-bottom:14px;}\n#p24-al-root .infocard .top h3{font-size:19px;}\n#p24-al-root .row{padding-top:12px;margin-top:12px;}\n#p24-al-root .row:last-of-type{margin-bottom:0;}\n#p24-al-root .row .val{font-size:15px;}\n#p24-al-root .addr-val{font-size:15.5px;}\n#p24-al-root .contact-line .val{font-size:15.5px;}\n#p24-al-root .hours{font-size:14px;line-height:1.6;}\n#p24-al-root .actions{margin-top:18px;}\n#p24-al-root .actions .btn{height:48px;padding:0 14px;font-size:14.5px;}\n#p24-al-root .band-ivory{padding:48px 0 52px;}\n#p24-al-root .band-white{padding:50px 0 54px;}\n#p24-al-root .sec-head{margin-bottom:22px;}\n#p24-al-root .sec-head h2 + p{font-size:14.5px;}\n#p24-al-root .cards3{grid-template-columns:1fr;gap:12px;}\n#p24-al-root .icard{padding:20px 18px 22px;border-radius:16px;}\n#p24-al-root .icard .ico{width:38px;height:38px;margin-bottom:13px;border-radius:11px;}\n#p24-al-root .icard h3{font-size:17px;margin-bottom:6px;}\n#p24-al-root .icard p{font-size:14.5px;line-height:1.66;}\n#p24-al-root .icard .sub{font-size:14px;}\n#p24-al-root .searchpill{font-size:13.5px;height:38px;}\n#p24-al-root .steps{grid-template-columns:1fr;gap:12px;}\n#p24-al-root .step{padding:20px 18px 22px;border-radius:16px;}\n#p24-al-root .step .no{width:38px;height:38px;font-size:14px;margin-bottom:12px;}\n#p24-al-root .step h3{font-size:17px;margin-bottom:6px;}\n#p24-al-root .step p{font-size:14.5px;line-height:1.66;}\n#p24-al-root .info2{grid-template-columns:1fr;gap:12px;}\n#p24-al-root .igroup{padding:22px 18px 20px;border-radius:16px;}\n#p24-al-root .igroup h3{font-size:18px;margin-bottom:12px;}\n#p24-al-root .igroup .dlrow{grid-template-columns:104px 1fr;gap:10px;padding:10px 0;}\n#p24-al-root .igroup dt{font-size:13.5px;}\n#p24-al-root .igroup dd{font-size:14.5px;}\n#p24-al-root .band-dark{padding:46px 0 50px;}\n#p24-al-root .band-dark .inner{flex-direction:column;align-items:flex-start;gap:22px;}\n#p24-al-root .band-dark h2{font-size:22px;}\n#p24-al-root .band-dark p{font-size:14.5px;}\n#p24-al-root .btn-white{width:100%;}\n}\n\n/* ===== v19.25 라이브 전용 보정 ===== */\n#p24-al-root{display:block;width:100%;max-width:100%;margin:0;padding:0;box-sizing:border-box;background:#fff;text-align:left;}\n#p24-al-root *,#p24-al-root *::before,#p24-al-root *::after{box-sizing:border-box;}\n#p24-al-root img{display:block;max-width:100%;height:auto;border:0;}\n#p24-al-root a{color:inherit;text-decoration:none;}\n#p24-al-root button{cursor:pointer;font-family:inherit;-webkit-appearance:none;appearance:none;}\n/* 아임웹 테마(custom.cm·site.css) 충돌 보정 — 테마 .num(핑크 배지) · .btn.btn-line(!important 초록 버튼) */\n#p24-al-root .card .num{display:block;width:auto;height:auto;background:transparent;line-height:inherit;text-align:left;padding:0;}\n#p24-al-root .btn.btn-line{background-color:#FFFFFF !important;color:#18181B !important;border-color:rgba(24,24,27,.16) !important;font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif !important;}\n#p24-al-root .btn.btn-line:hover{background-color:#FAF9F6 !important;color:#18181B !important;border-color:#C6C1B6 !important;}\n/* 아임웹 테마 부트스트랩/clearfix 잔재 제거 — .row 좌우 -15px 마진 · .wrap/.row/.card clearfix 가상요소(그리드·플렉스에 추가 행/열 생성) · dt/dd line-height · .nw */\n#p24-al-root .row{margin-left:0 !important;margin-right:0 !important;}\n#p24-al-root .wrap::before,#p24-al-root .wrap::after,#p24-al-root .row::before,#p24-al-root .row::after,#p24-al-root .card::before,#p24-al-root .card::after{content:none !important;display:none !important;}\n#p24-al-root .hours dt,#p24-al-root .hours dd{line-height:inherit;}\n#p24-al-root .nw{white-space:nowrap;}\n/* 아임웹 모바일 헤더(고정 오버레이, --pan24-hdr-h) 아래로 첫 콘텐츠가 가리지 않게 — PC(>=992px)는 헤더가 흐름에 있어 여백 불필요 */\n@media (max-width:991px){\n  #p24-al-root .hero{padding-top:calc(var(--pan24-hdr-h, 129px) + 18px) !important;}\n}\n@media (max-width:820px){\n  #p24-al-root .hero{padding-top:calc(var(--pan24-hdr-h, 129px) + 14px) !important;}\n}\n\n/* /54 지도 이미지 클릭 → 네이버 길찾기 */\n#p24-al-root .mapcard .maplink{position:absolute;inset:0;display:block;z-index:1;cursor:pointer;outline-offset:3px;}\n#p24-al-root .mapcard .maplink img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;}\n#p24-al-root .mapcard .map-chip{z-index:2;}\n#p24-al-root .copybtn{-webkit-appearance:none;appearance:none;font-family:inherit;}\n\n/* 옛 아임웹 본문 섹션은 새 본문(#p24-al-root)이 붙는 즉시 숨김 — 첫 페인트 옛 내용 깜박임 0 */\nhtml.p24-al-54 #s201905245ce7b82215fac{display:none !important;}\n";
  var LOC_HTML = "<section class=\"hero\">\n    <div class=\"wrap\">\n      <p class=\"eyebrow\">Location</p>\n      <h1>오시는 길</h1>\n      <p class=\"lead\">파주공장 직영으로 제작하며, 사전 연락 후 방문·직접 수령이 가능합니다.</p>\n    </div>\n  </section>\n\n  <section class=\"mapsec\">\n    <div class=\"wrap\">\n      <div class=\"mapgrid\">\n        <figure class=\"mapcard\">\n          <a class=\"maplink\" href=\"http://naver.me/Gx67V5rM\" target=\"_blank\" rel=\"noopener\" aria-label=\"네이버 길찾기로 열기\"><img src=\"__P24_ASSET__map_pan24_light.png\" alt=\"판24 파주공장 위치 지도 — 경기도 파주시 탄현면 장릉로 30-7\"></a>\n          <figcaption class=\"map-chip\"><i></i>PAN24 파주공장 · 장릉로 30-7</figcaption>\n        </figure>\n\n        <aside class=\"infocard\" aria-label=\"오시는 길 연락처 정보\">\n          <div class=\"top\">\n            <h3>판24 파주공장</h3>\n            <span class=\"tag\">직영 공방</span>\n          </div>\n\n          <div class=\"row\">\n            <div class=\"rowhead\">\n              <span class=\"lab\">주소</span>\n              <button class=\"copybtn\" id=\"copyAddr\" type=\"button\">주소 복사</button>\n            </div>\n            <span class=\"addr-val\" id=\"addrText\">경기도 파주시 탄현면 장릉로 30-7 (1동, 2동)</span>\n          </div>\n\n          <div class=\"row\">\n            <span class=\"lab\">전화 · 긴급전화</span>\n            <div class=\"contact-line\">\n              <span class=\"val\"><a href=\"tel:031-975-0628\">031-975-0628</a></span>\n              <span class=\"sub\">탭하면 바로 전화 연결</span>\n            </div>\n          </div>\n\n          <div class=\"row\">\n            <span class=\"lab\">팩스 · 이메일</span>\n            <div class=\"contact-line\">\n              <span class=\"val\">031-975-0629</span>\n              <span class=\"val\"><a href=\"mailto:intu669@naver.com\">intu669@naver.com</a></span>\n            </div>\n          </div>\n\n          <div class=\"row\">\n            <span class=\"lab\">상담시간</span>\n            <dl class=\"hours\">\n              <dt>평일</dt><dd>09:00 ~ 18:00</dd>\n              <dt>토요일</dt><dd>09:00 ~ 13:00 <em>(전화상담만 가능)</em></dd>\n              <dt>점심시간</dt><dd>12:00 ~ 13:00</dd>\n              <dt>일요일·공휴일</dt><dd>휴무</dd>\n            </dl>\n          </div>\n\n          <div class=\"actions\">\n            <a class=\"btn btn-primary\" href=\"http://naver.me/Gx67V5rM\" target=\"_blank\" rel=\"noopener\">네이버 길찾기 <span class=\"arr\">→</span></a>\n            <a class=\"btn btn-line\" href=\"https://map.kakao.com/?q=%EA%B2%BD%EA%B8%B0%EB%8F%84%20%ED%8C%8C%EC%A3%BC%EC%8B%9C%20%ED%83%84%ED%98%84%EB%A9%B4%20%EC%9E%A5%EB%A6%89%EB%A1%9C%2030-7\" target=\"_blank\" rel=\"noopener\">카카오맵 보기 <span class=\"arr\">→</span></a>\n          </div>\n        </aside>\n      </div>\n      <p class=\"map-credit\">지도 데이터 © OpenStreetMap contributors</p>\n    </div>\n  </section>\n\n  <section class=\"band-ivory\">\n    <div class=\"wrap\">\n      <div class=\"sec-head\">\n        <p class=\"eyebrow\">How to get here</p>\n        <h2>찾아오시는 길</h2>\n        <p>평화로(지방도 360)와 장릉로가 이어지는 곳에 파주 공장이 있습니다.</p>\n      </div>\n      <div class=\"cards3\">\n        <article class=\"icard\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z\"/></svg>\n          </div>\n          <h3>내비게이션 검색</h3>\n          <p>내비게이션에 아래 주소 또는 <b>‘판24’</b>를 검색해 주세요.</p>\n          <div class=\"searchpill\">\n            <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#18181B\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m20 20-4.6-4.6\"/></svg>\n            경기도 파주시 탄현면 장릉로 30-7\n          </div>\n          <p class=\"sub\">평화로(지방도 360) 장릉삼거리 인근에서 장릉로 방향입니다.</p>\n        </article>\n        <article class=\"icard\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s7-5.8 7-11.2A7 7 0 0 0 5 9.8C5 15.2 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.8\" r=\"2.4\"/></svg>\n          </div>\n          <h3>주변 안내</h3>\n          <p>홍삼스파 참숯가마 사우나, 갈현초등학교가 가까운 위치입니다.</p>\n          <p class=\"sub\">평화로(360번 지방도)에서 장릉로로 들어오는 길목에 있습니다.</p>\n        </article>\n        <article class=\"icard\">\n          <div class=\"ico\" aria-hidden=\"true\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 4.5h3l1.6 4-2 1.4a12.5 12.5 0 0 0 6 6l1.4-2 4 1.6v3a1.5 1.5 0 0 1-1.6 1.5C10.6 19.6 4.4 13.4 4 6.1A1.5 1.5 0 0 1 5.5 4.5z\"/></svg>\n          </div>\n          <h3>방문 전 꼭 확인</h3>\n          <p>대중교통·주차 안내는 방문 전 전화(<a href=\"tel:031-975-0628\" style=\"font-weight:500;color:#18181B;white-space:nowrap\">031-975-0628</a>)로 확인해 주세요.</p>\n          <p class=\"sub\">대형 액자 수령·차량 방문 시에는 출발 전 미리 전화 연락 부탁드립니다.</p>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"band-white\">\n    <div class=\"wrap\">\n      <div class=\"sec-head\">\n        <p class=\"eyebrow\">Visit &amp; Pick up</p>\n        <h2>방문 · 직접 수령 절차</h2>\n        <p>방문 전에 미리 연락 주시면, 준비해서 기다리고 있겠습니다.</p>\n      </div>\n      <div class=\"steps\">\n        <article class=\"step\">\n          <span class=\"no\">01</span>\n          <h3>방문 전 전화 확인</h3>\n          <p>방문하실 날짜와 시간을 <b>031-975-0628</b>로 미리 알려 주세요.</p>\n          <span class=\"em\">평일 09:00~18:00 · 토 09:00~13:00 전화상담</span>\n        </article>\n        <article class=\"step\">\n          <span class=\"no\">02</span>\n          <h3>출력 파일 사전 메일 전송</h3>\n          <p>출력할 이미지 파일은 <b>intu669@naver.com</b>으로 미리 보내 주시면 제작 준비가 빠릅니다.</p>\n          <span class=\"em\">파일 전송 · 출력 문의 메일</span>\n        </article>\n        <article class=\"step\">\n          <span class=\"no\">03</span>\n          <h3>파주 공장 1·2동 방문 · 직접 수령</h3>\n          <p>경기도 파주시 탄현면 장릉로 30-7 (1동, 2동) 파주 공장에서 제작된 액자를 직접 수령합니다.</p>\n          <span class=\"em\">대형 액자는 출발 전 전화 부탁드립니다</span>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"band-ivory\">\n    <div class=\"wrap\">\n      <div class=\"sec-head\">\n        <p class=\"eyebrow\">Company info</p>\n        <h2>회사 정보</h2>\n      </div>\n      <div class=\"info2\">\n        <article class=\"igroup\">\n          <h3>사업자 정보</h3>\n          <dl>\n            <div class=\"dlrow\"><dt>상호</dt><dd>판24 (PAN24)</dd></div>\n            <div class=\"dlrow\"><dt>대표</dt><dd>정승욱</dd></div>\n            <div class=\"dlrow\"><dt>사업자등록번호</dt><dd>512-12-21364</dd></div>\n            <div class=\"dlrow\"><dt>통신판매업신고</dt><dd>2025-경기파주-4383호</dd></div>\n            <div class=\"dlrow\"><dt>공장 주소</dt><dd>경기도 파주시 탄현면 장릉로 <span class=\"nw\">30-7</span> (1동, 2동)</dd></div>\n          </dl>\n        </article>\n        <article class=\"igroup\">\n          <h3>연락처 · 상담시간</h3>\n          <dl>\n            <div class=\"dlrow\"><dt>전화 · 긴급전화</dt><dd><a href=\"tel:031-975-0628\">031-975-0628</a></dd></div>\n            <div class=\"dlrow\"><dt>팩스</dt><dd>031-975-0629</dd></div>\n            <div class=\"dlrow\"><dt>이메일</dt><dd><a href=\"mailto:intu669@naver.com\">intu669@naver.com</a></dd></div>\n            <div class=\"dlrow\"><dt>상담시간</dt><dd>평일 09:00~18:00 · 토요일 09:00~13:00(전화상담만 가능)<br>점심 12:00~13:00 · 일요일·공휴일 휴무</dd></div>\n          </dl>\n        </article>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"band-dark\">\n    <div class=\"wrap inner\">\n      <div>\n        <h2>파주 공장 직영, 판24입니다.</h2>\n        <p>맞춤 액자와 고해상 피그먼트 출력을 파주 공장에서 직접 제작합니다. 국내산 알루미늄 몰딩과 국내산 폴리카보네이트(PC) 보호창으로 담아, 출고 전 검수를 거쳐 보냅니다.</p>\n      </div>\n      <a class=\"btn btn-white\" href=\"https://www.pan24.com/59\">회사소개 자세히 보기 <span class=\"arr\">→</span></a>\n    </div>\n  </section>";

  try {
    var host = (location.hostname || '').toLowerCase();
    if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (p !== '/59' && p !== '/54') return;
    if (document.getElementById('p24-al-root')) return;

    var isAbout = p === '/59';
    var docEl = document.documentElement;
    docEl.classList.add('p24-al-page');
    docEl.classList.add(isAbout ? 'p24-al-59' : 'p24-al-54');

    var STYLE_ID = 'pan24-aboutloc-css';
    var ROOT_ID = 'p24-al-root';
    var OLD_IDS = isAbout ? ['s201905255ce91dfce8b3b', 's2020070800a8316916e62'] : ['s201905245ce7b82215fac'];

    function ensureStyle() {
      try {
        if (document.getElementById(STYLE_ID)) return;
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = isAbout ? ABOUT_CSS : LOC_CSS;
        (document.head || docEl).appendChild(st);
      } catch (_e) {}
    }
    ensureStyle();

    function assetBase() {
      try {
        var sc = document.querySelector('script[data-pan24-base]');
        var b = sc ? (sc.getAttribute('data-pan24-base') || '') : '';
        if (b && b.slice(-1) !== '/') b += '/';
        return b;
      } catch (_e2) { return ''; }
    }

    function wireLocation(root) {
      try {
        var btn = root.querySelector('#copyAddr');
        var txt = root.querySelector('#addrText');
        if (!btn || !txt) return;
        if (btn.getAttribute('data-p24-wired') === '1') return;
        btn.setAttribute('data-p24-wired', '1');
        btn.addEventListener('click', function () {
          var value = (txt.textContent || '').replace(/^\s+|\s+$/g, '');
          var done = function () {
            btn.textContent = '복사됨';
            btn.classList.add('copied');
            setTimeout(function () { btn.textContent = '주소 복사'; btn.classList.remove('copied'); }, 1600);
          };
          var fallback = function (v) {
            try {
              var ta = document.createElement('textarea');
              ta.value = v; ta.setAttribute('readonly', '');
              ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
              document.body.appendChild(ta); ta.select();
              try { document.execCommand('copy'); } catch (_e3) {}
              document.body.removeChild(ta);
            } catch (_e4) {}
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            try { navigator.clipboard.writeText(value).then(done, function () { fallback(value); done(); }); }
            catch (_e5) { fallback(value); done(); }
          } else { fallback(value); done(); }
        });
      } catch (_e6) {}
    }

    function cleanupOld() {
      try {
        for (var i = 0; i < OLD_IDS.length; i++) {
          var old = document.getElementById(OLD_IDS[i]);
          if (old && old.parentNode) old.parentNode.removeChild(old);
        }
      } catch (_e7) {}
    }

    function build() {
      try {
        if (document.getElementById(ROOT_ID)) { cleanupOld(); return true; }
        var hdr = document.getElementById('doz_header_wrap');
        if (!hdr || !hdr.parentNode || !document.body) return false;
        var base = assetBase();
        var tpl = isAbout ? ABOUT_HTML : LOC_HTML;
        var markup = tpl.replace(/__P24_ASSET__/g, base + 'assets/');
        var root = document.createElement('div');
        root.id = ROOT_ID;
        root.innerHTML = markup;
        hdr.parentNode.insertBefore(root, hdr.nextSibling);
        cleanupOld();
        if (!isAbout) wireLocation(root);
        return true;
      } catch (_e8) { return false; }
    }

    if (build()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (build()) { clearInterval(timer); return; }
      if (tries >= 160) {
        clearInterval(timer);
        if (!document.getElementById(ROOT_ID)) {
          /* 안전망: 새 본문을 못 붙였으면 옛 본문을 그대로 되살린다 */
          try {
            docEl.classList.remove('p24-al-page'); docEl.classList.remove('p24-al-59'); docEl.classList.remove('p24-al-54');
            var st = document.getElementById(STYLE_ID);
            if (st && st.parentNode) st.parentNode.removeChild(st);
          } catch (_e9) {}
        }
      }
    }, 50);
    window.addEventListener('DOMContentLoaded', function () { build(); });
    window.addEventListener('load', function () { build(); });
  } catch (_e) {}
})();

/* ===== v19.31 (2026-12-30b) 홈 #about — 「한 점 한 점, 직접 검수해 보냅니다」 본문·사진 정리, 「판24 제작 스토리」 카드만 남김 =====
   · 홈(/, /index.html, /main)의 #p24m-root #about 에서만 적용 — .sec__rule · .split__top · .split__media 숨김(display:none)
   · #p24-about-story(initAboutMakerStory 가 삽입한 카드)는 그대로 유지 (PC 3열 대칭 / 모바일 2행 그리드)
   · #about 상하 패딩·카드 margin-top 정돈 (PC 24/24 · 모바일 12/12 · 카드 margin-top 0) → #reviews 아래 빈 공간 없이 카드만 깔끔히 */
(function initHomeAboutTrim() {
  'use strict';
  var STYLE_ID = 'pan24-v1931-home-css';
  var CSS = [
    '/* v19.31: 홈 #about — 상단 검수 본문(.split__top)·사진(.split__media)·구분선(.sec__rule) 숨김, 제작 스토리 카드(#p24-about-story)만 노출 */',
    '#p24m-root #about .sec__rule, #p24m-root #about .split__top, #p24m-root #about .split__media { display: none !important; }',
    '#p24m-root #about { padding-top: 24px !important; padding-bottom: 24px !important; }',
    '#p24m-root #about #p24-about-story { margin-top: 0 !important; }',
    '@media (max-width:768px) {',
    '  #p24m-root #about { padding-top: 12px !important; padding-bottom: 12px !important; }',
    '}'
  ].join('\n');

  function apply() {
    try {
      if (document.getElementById(STYLE_ID)) return true;
      if (!document.querySelector('#p24m-root #about')) return false;
      var st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
      return true;
    } catch (e) { return false; }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (apply()) return;
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (apply() || tries >= 40) clearInterval(timer);
      }, 250);
      window.addEventListener('load', function () { try { apply(); } catch (_e2) {} });
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();

/* ===== v19.32 (2026-12-30c) 상세 7종 공통 — ① 「한 점 한 점, 직접 검수해 보냅니다」(#p24d-craft) ② 상단 고정 꼭지 바로가기(#p24d-toc) =====
   · 7종 상세(알루미늄·우드·무테캔버스·오픈개폐형·아크릴·출력/보드/X배너/브로마이드·학회포스터) — #p24d-detail 이 있을 때만 실행.
   · ① #p24d-craft(제작·검수) 삽입 위치(v19.32 이동 — v19.31 의 '맨 아래'에서 상품 구성을 보여 주는 섹션 바로 아래로):
        1) '재질·구성' 섹션 있으면 → 그 바로 아래 (알루미늄·우드·무테캔버스·오픈개폐형)
        2) 없고 '소프트천' 섹션 있으면 → 그 바로 아래 (학회포스터)
        3) 없고 'X배너' 섹션 있으면 → 그 바로 아래 (출력/보드/X배너/브로마이드)
        4) 모두 없고 '추천 공간' 섹션 있으면 → 그 바로 위 (아크릴 — 옵션·컬러와 규격·가격을 떼지 않음)
        항상 #p24d-detail 의 최상위(직계) 섹션 형제로 삽입하고, 이동 뒤에 #p24d-toc 가 h2 를 스캔해 칩 순서가 실제 섹션 순서를 따른다.
        대표님 승인 중립 공통 문구 그대로 — 특정 상품 전용 표현(알루미늄·몰딩 등) 없음. 사진 3장 jsDelivr @f0db08e WebP(4:3, lazy).
   · ② #p24d-toc: #p24d-detail 최상단에 position:sticky 1줄 칩 바. 머리글 h2 를 순서대로 스캔해 앵커 id(p24d-sec-N)·짧은 라벨 자동 부여(제작·검수 포함).
        고정 헤더(아임웹 상단 3단 + 아임웹 상세 탭바 / 모바일 검정바+헤더+카테고리 알약바+상세 탭바) 높이를 스크롤 중 실측해 top 오프셋을 맞춘다.
        클릭 시 부드러운 스크롤(제목 h2 가 바 바로 아래에 오도록) · 현재 섹션 칩 자동 하이라이트(scroll spy) · 모바일 가로 1줄 스크롤(활성 칩을 바 안에서만 중앙으로).
        상세 끝(#p24d-detail 끝)을 지나면 sticky 컨테이너가 끝나 자연스럽게 함께 올라가 해제된다.
   · idempotent: #p24d-craft[data-p24-craft="1"] · #p24d-toc[data-p24-toc="1"] · <style id="pan24-v1931-detail-css"> */
(function initDetailCraftToc() {
  'use strict';
  var STYLE_ID = 'pan24-v1931-detail-css';
  var TOC_ID = 'p24d-toc';
  var CRAFT_ID = 'p24d-craft';
  var ASSET_BASE = 'https://cdn.jsdelivr.net/gh/seungwuk669-sys/pan24-assets-Public@f0db08e5c7ad1674815136fd52b724bc47b4ef37/assets/home-webp/';

  var CRAFT_TITLE = '한 점 한 점, 직접 검수해 보냅니다';
  var CRAFT_PARAS = [
    '판24의 맞춤 액자와 출력물은 대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 고해상도 출력하고, 무광 코팅을 더해 선명하게 마감합니다. 주문하신 규격에 맞춰 꼼꼼히 제작해 안전하게 포장해 보냅니다.',
    '전면 창이 들어가는 액자에는 깨지면 파편이 튀는 일반 저가 아크릴 대신 국내산 폴리카보네이트(PC)를 씁니다. 충격에 강해 잘 깨지지 않아 아이 있는 집·사무실·전시 공간에서도 안심하고 거실 수 있고, 평활도와 투명도가 높아 작품 색감을 맑게 지켜 줍니다.',
    '프레임 몰딩과 속판, 출력 용지까지 검증된 자재를 하나하나 확인하고, 완성된 제품도 보내기 전에 다시 살핍니다.'
  ];
  var CRAFT_ITEMS = [
    ['국내산 정품 자재', '프레임·속판·원단 등 핵심 자재를 검수해 씁니다.'],
    ['고해상도 피그먼트 출력', '대형 피그먼트 장비에서 엡손 정품 울트라크롬 잉크로 국내산 정품 인화지에 출력하고 무광 코팅을 더해 마감합니다.'],
    ['국내산 폴리카보네이트(PC)', '일반 아크릴보다 충격·파손에 강해 안전하며, 높은 투명도와 평활도로 작품 색감을 오래 지켜 줍니다.'],
    ['안전 포장 발송', '완성된 제품을 안전하게 포장해 발송합니다.']
  ];
  var CRAFT_SHIP_LABEL = '배송 안내';
  var CRAFT_SHIP = '평일 12:00 이전 결제 시 당일 발송 · 발송 후 2~3일 도착 (주문량에 따라 일정이 달라질 수 있습니다)';
  var CRAFT_PHOTOS = [
    ['23cc4338754dd.webp', '블랙무광 알루미늄 액자 모서리의 45도 연귀 마감', 864, 648],
    ['8f70cfd932192.webp', '얇고 슬림한 투명 폴리카보네이트(PC)판의 모서리와 단면', 1024, 768],
    ['fabb6abb2d7d3.webp', '디아섹 아크릴 액자 모서리와 투명 전면 마감', 1008, 756]
  ];

  /* 짧은 라벨 매핑 — 위에서부터 순서대로 키워드 매칭(앞 규칙 우선) · ≤7자 */
  var LABEL_RULES = [
    [['공간에 놓인', '공간이 새롭', '학회 발표장'], '공간 연출'],
    [['한눈에 보는 네 가지'], '품목 구성'],
    [['출력 — 엡손', '출력 - 엡손'], '출력'],
    [['보드 — 가볍게', '보드 - 가볍게'], '보드'],
    [['브로마이드 — 벽에', '브로마이드 - 벽에'], '브로마이드'],
    [['X배너'], 'X배너'],
    [['어디서나 어울리는', '나무결이 살아', '앞면이 열리는', '얇은 세 겹'], '특징'],
    [['가까이서 보', '가까이서 본'], '마감 디테일'],
    [['세 가지 두께', '세 가지 컬러', '표면 타입', '세 가지 재질'], '옵션·컬러'],
    [['소프트천'], '소프트천'],
    [['판24가 고른'], '재질·구성'],
    [['규격과 판매가', '규격은 일곱', '규격 사이즈'], '규격·가격'],
    [['어떤 공간에', '어떤 자리에'], '추천 공간'],
    [['고객들의 이야기'], '후기'],
    [['걸이와 설치'], '걸이·설치'],
    [['액자 분해·조립'], '분해·조립'],
    [['사용 전 꼭 확인'], '확인사항'],
    [['출력 파일 보내는'], '파일 방법'],
    [['학회 발표 실무'], '발표 팁'],
    [['배송 · 교환', '배송·교환'], '배송·교환'],
    [['자주 묻는 질문'], 'FAQ'],
    [['상품정보 제공공시'], '상품정보'],
    [['한 점 한 점'], '제작·검수']
  ];

  var CSS = [
    '/* v19.31: 상세 7종 공통 — 꼭지 바로가기 바(#p24d-toc) + 제작·검수 섹션(#p24d-craft) */',
    '#p24d-detail #p24d-toc{position:sticky;top:210px;z-index:95;box-sizing:border-box;margin:0;padding:8px 0;background:#FFFFFF;border-bottom:1px solid #EAE7DF;box-shadow:0 6px 12px -8px rgba(24,24,27,.20);font-family:\'Pretendard\',\'Pretendard Variable\',-apple-system,BlinkMacSystemFont,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;-webkit-font-smoothing:antialiased;}',
    '#p24d-detail #p24d-toc .p24d-toc__in{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0;margin:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none;padding:0 16px;}',
    '#p24d-detail #p24d-toc .p24d-toc__in::-webkit-scrollbar{display:none;width:0;height:0;}',
    '#p24d-detail #p24d-toc a.p24d-toc__chip{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:32px;margin:0;padding:0 12px;border:0;border-radius:999px;background:#F4F2EC;color:#3F3B35;font-family:inherit;font-size:12.5px;font-weight:500;line-height:1;letter-spacing:-.01em;text-decoration:none;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .16s ease,color .16s ease;}',
    '#p24d-detail #p24d-toc a.p24d-toc__chip:hover{background:#EAE7DF;color:#18181B;text-decoration:none;}',
    '#p24d-detail #p24d-toc a.p24d-toc__chip.is-active{background:#18181B;color:#FFFFFF;}',
    '#p24d-detail #p24d-toc a.p24d-toc__chip:focus-visible{outline:2px solid #18181B;outline-offset:2px;}',
    '#p24d-detail #p24d-toc.is-dense .p24d-toc__in{gap:5px;}',
    '#p24d-detail #p24d-toc.is-dense a.p24d-toc__chip{padding:0 9px;font-size:12.5px;min-height:32px;}',
    '@media (min-width:760px){',
    '  #p24d-detail #p24d-toc{padding:9px 0;}',
    '  #p24d-detail #p24d-toc .p24d-toc__in{gap:7px;}',
    '  #p24d-detail #p24d-toc a.p24d-toc__chip{min-height:34px;padding:0 13px;font-size:13px;}',
    '}',
    '/* 제작·검수(#p24d-craft) — 기존 상세 톤(#FCFBF8/#FFFFFF · #EAE7DF 보더 · #26231F/#4A453D 텍스트). 위·아래 섹션과 같은 리듬(.p24d-sec margin-top 48/56)만 쓰고 구분선은 넣지 않는다 */',
    '#p24d-detail .p24d-craft{margin-top:48px;margin-bottom:0;}',
    '#p24d-detail .p24d-craft__top{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;margin-top:20px;}',
    '#p24d-detail .p24d-craft__copy p{margin:0;font-size:14px;line-height:1.68;letter-spacing:-.01em;color:#3D3B36;word-break:keep-all;overflow-wrap:break-word;}',
    '#p24d-detail .p24d-craft__copy p + p{margin-top:10px;}',
    '#p24d-detail .p24d-craft__list{list-style:none;margin:0;padding:4px 18px;background:#FCFBF8;border:1px solid #EAE7DF;border-radius:16px;}',
    '#p24d-detail .p24d-craft__list li{display:block;margin:0;padding:12px 0;border-top:1px solid #EAE7DF;font-size:13px;line-height:1.58;letter-spacing:-.01em;color:#4A453D;word-break:keep-all;overflow-wrap:break-word;}',
    '#p24d-detail .p24d-craft__list li:first-child{border-top:0;}',
    '#p24d-detail .p24d-craft__list li b{display:block;margin:0 0 3px;font-size:14px;font-weight:700;line-height:1.42;letter-spacing:-.015em;color:#26231F;}',
    '#p24d-detail .p24d-craft__list li span{display:block;}',
    '#p24d-detail .p24d-craft__ship{grid-column:1 / -1;display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 10px;margin:0;padding:11px 14px;border:1px solid #EAE7DF;border-radius:12px;background:#FFFFFF;font-size:12.5px;line-height:1.55;letter-spacing:-.01em;color:#4A453D;word-break:keep-all;}',
    '#p24d-detail .p24d-craft__ship b{flex:0 0 auto;font-size:12.5px;font-weight:700;color:#26231F;}',
    '#p24d-detail .p24d-craft__media{display:flex;gap:10px;margin:18px 0 0;overflow-x:auto;-webkit-overflow-scrolling:touch;scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none;padding-bottom:2px;}',
    '#p24d-detail .p24d-craft__media::-webkit-scrollbar{display:none;width:0;height:0;}',
    '#p24d-detail .p24d-craft__fig{flex:0 0 78%;min-width:0;margin:0;scroll-snap-align:start;}',
    '#p24d-detail .p24d-craft__ph{overflow:hidden;border-radius:12px;background:#EEEAE1;aspect-ratio:4/3;}',
    '#p24d-detail .p24d-craft__ph img{display:block;width:100%;max-width:100%;height:100%;object-fit:cover;border:0;border-radius:0;margin:0;}',
    '@media (min-width:760px){',
    '  #p24d-detail .p24d-craft{margin-top:56px;}',
    '  #p24d-detail .p24d-craft__top{grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:24px 34px;margin-top:26px;align-items:start;}',
    '  #p24d-detail .p24d-craft__copy p{font-size:14.5px;line-height:1.72;}',
    '  #p24d-detail .p24d-craft__list{padding:6px 22px;}',
    '  #p24d-detail .p24d-craft__list li{padding:13px 0;}',
    '  #p24d-detail .p24d-craft__ship{padding:12px 16px;font-size:13px;}',
    '  #p24d-detail .p24d-craft__ship b{font-size:13px;}',
    '  #p24d-detail .p24d-craft__media{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:24px;overflow-x:visible;scroll-snap-type:none;padding-bottom:0;}',
    '  #p24d-detail .p24d-craft__fig{flex:none;}',
    '  #p24d-detail .p24d-craft__ph{border-radius:14px;}',
    '}'
  ].join('\n');

  var st = {
    ready: false, items: [], active: -1, detail: null, nav: null, scroller: null,
    chrome: 0, raf: 0, touched: false, trackTimer: null
  };

  function ensureStyle() {
    try {
      if (document.getElementById(STYLE_ID)) return;
      var s = document.createElement('style');
      s.id = STYLE_ID;
      s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  }

  function isShown(el) {
    try {
      if (!el) return false;
      if (el.offsetParent === null) return false;
      var cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden';
    } catch (e) { return true; }
  }

  function cleanText(t) {
    return String(t || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
  }

  function labelFor(text) {
    var t = cleanText(text);
    for (var i = 0; i < LABEL_RULES.length; i++) {
      var kws = LABEL_RULES[i][0];
      for (var k = 0; k < kws.length; k++) {
        if (t.indexOf(kws[k]) !== -1) return LABEL_RULES[i][1];
      }
    }
    var fb = t.slice(0, 7).replace(/^\s+|\s+$/g, '');
    return fb || '섹션';
  }

  function buildCraft() {
    var sec = document.createElement('section');
    sec.id = CRAFT_ID;
    sec.className = 'p24d-sec p24d-craft';
    sec.setAttribute('data-p24-craft', '1');
    sec.setAttribute('aria-labelledby', CRAFT_ID + '-title');

    var h2 = document.createElement('h2');
    h2.className = 'p24d-sec__title';
    h2.id = CRAFT_ID + '-title';
    h2.textContent = CRAFT_TITLE;
    sec.appendChild(h2);

    var top = document.createElement('div');
    top.className = 'p24d-craft__top';

    var copy = document.createElement('div');
    copy.className = 'p24d-craft__copy';
    for (var i = 0; i < CRAFT_PARAS.length; i++) {
      var p = document.createElement('p');
      p.textContent = CRAFT_PARAS[i];
      copy.appendChild(p);
    }
    top.appendChild(copy);

    var ul = document.createElement('ul');
    ul.className = 'p24d-craft__list';
    for (i = 0; i < CRAFT_ITEMS.length; i++) {
      var li = document.createElement('li');
      var b = document.createElement('b');
      b.textContent = CRAFT_ITEMS[i][0];
      var sp = document.createElement('span');
      sp.textContent = CRAFT_ITEMS[i][1];
      li.appendChild(b);
      li.appendChild(sp);
      ul.appendChild(li);
    }
    top.appendChild(ul);

    var ship = document.createElement('p');
    ship.className = 'p24d-craft__ship';
    var sb = document.createElement('b');
    sb.textContent = CRAFT_SHIP_LABEL;
    var ss = document.createElement('span');
    ss.textContent = CRAFT_SHIP;
    ship.appendChild(sb);
    ship.appendChild(ss);
    top.appendChild(ship);
    sec.appendChild(top);

    var media = document.createElement('div');
    media.className = 'p24d-craft__media';
    for (i = 0; i < CRAFT_PHOTOS.length; i++) {
      var fig = document.createElement('figure');
      fig.className = 'p24d-craft__fig';
      var ph = document.createElement('div');
      ph.className = 'p24d-craft__ph';
      var img = document.createElement('img');
      img.src = ASSET_BASE + CRAFT_PHOTOS[i][0];
      img.alt = CRAFT_PHOTOS[i][1];
      img.width = CRAFT_PHOTOS[i][2];
      img.height = CRAFT_PHOTOS[i][3];
      img.loading = 'lazy';
      img.decoding = 'async';
      ph.appendChild(img);
      fig.appendChild(ph);
      media.appendChild(fig);
    }
    sec.appendChild(media);
    return sec;
  }

  /* h2 에서 위로 올라가 #p24d-detail 의 직계 자식 섹션/블록을 찾는다 (다른 섹션 안의 grid·inner wrapper 를 쪼개지 않도록) */
  function topChildOf(detail, el) {
    try {
      var cur = el;
      while (cur && cur.parentNode && cur.parentNode !== detail) cur = cur.parentNode;
      return (cur && cur.parentNode === detail) ? cur : null;
    } catch (e) { return null; }
  }

  /* 제작·검수(#p24d-craft) 삽입 자리 결정 — 상품마다 구성 섹션 바로 아래/위.
     우선순위: ① 재질·구성 아래 ② 소프트천 아래 ③ X배너 아래 ④ 추천 공간 위. 없으면 null(맨 아래 폴백). */
  function findCraftSpot(detail) {
    try {
      var h2s = detail.querySelectorAll('h2');
      var seen = [];
      for (var i = 0; i < h2s.length; i++) {
        var h = h2s[i];
        if (h.getClientRects().length === 0) continue;   /* display:none 숨김 템플릿만 제외 — 마운트 직전 가림막(visibility:hidden) 상태에서도 위치를 잡도록 */
        var txt = cleanText(h.textContent);
        if (!txt) continue;
        var block = topChildOf(detail, h);
        if (!block || block.id === CRAFT_ID) continue;
        seen.push({ label: labelFor(txt), block: block });
      }
      var rules = [['재질·구성', 'after'], ['소프트천', 'after'], ['X배너', 'after'], ['추천 공간', 'before']];
      for (var r = 0; r < rules.length; r++) {
        for (var j = 0; j < seen.length; j++) {
          if (seen[j].label === rules[r][0]) return { block: seen[j].block, mode: rules[r][1] };
        }
      }
      return null;
    } catch (e) { return null; }
  }

  function ensureCraft(detail) {
    try {
      var cur = document.getElementById(CRAFT_ID);
      if (cur && cur.getAttribute('data-p24-craft') === '1') return cur;
      if (cur && cur.parentNode) cur.parentNode.removeChild(cur);   /* 잘못 걸린 옛 요소가 있으면 정리 */
      var sec = buildCraft();
      var spot = findCraftSpot(detail);
      if (spot && spot.block && spot.block.parentNode === detail) {
        if (spot.mode === 'before') detail.insertBefore(sec, spot.block);
        else detail.insertBefore(sec, spot.block.nextSibling);
        return sec;
      }
      var biz = detail.querySelector('.p24d-biz');
      if (biz && biz.parentNode === detail) detail.insertBefore(sec, biz);
      else detail.appendChild(sec);
      return sec;
    } catch (e) { return null; }
  }

  function scanHeadings(detail) {
    var h2s = detail.querySelectorAll('h2');
    var items = [];
    var usedIds = {};
    var usedLabels = {};
    for (var i = 0; i < h2s.length; i++) {
      var h = h2s[i];
      if (!isShown(h)) continue;
      var txt = cleanText(h.textContent);
      if (!txt) continue;
      var id = h.id;
      if (!id || usedIds[id]) {
        var n = items.length + 1;
        var cand = 'p24d-sec-' + n;
        while (document.getElementById(cand) || usedIds[cand]) { n++; cand = 'p24d-sec-' + n; }
        id = h.id || cand;               /* 기존 id 가 있어도 중복이면 새로 부여 */
        if (h.id && usedIds[h.id]) { h.removeAttribute('id'); id = cand; }
        h.id = id;
      }
      usedIds[id] = 1;
      var lab = labelFor(txt);
      if (usedLabels[lab]) {
        var base = lab, k = 2;
        while (usedLabels[base + ' ' + k]) k++;
        lab = base + ' ' + k;
      }
      usedLabels[lab] = 1;
      items.push({ h2: h, id: id, label: lab, chip: null });
    }
    return items;
  }

  function buildToc(items) {
    var nav = document.createElement('nav');
    nav.id = TOC_ID;
    nav.className = 'p24d-toc';
    nav.setAttribute('data-p24-toc', '1');
    nav.setAttribute('aria-label', '상세 섹션 바로가기');
    var inner = document.createElement('div');
    inner.className = 'p24d-toc__in';
    for (var i = 0; i < items.length; i++) {
      var a = document.createElement('a');
      a.className = 'p24d-toc__chip';
      a.setAttribute('href', '#' + items[i].id);
      a.setAttribute('data-p24-target', items[i].id);
      a.setAttribute('aria-current', 'false');
      a.textContent = items[i].label;
      (function (idx) {
        a.addEventListener('click', function (ev) { onChipClick(idx, ev); });
      })(i);
      inner.appendChild(a);
      items[i].chip = a;
    }
    nav.appendChild(inner);
    st.scroller = inner;
    return nav;
  }

  /* 아임웹은 좁은 PC 폭(예: 1024px 이하)에서 body{zoom:.85} 로 통째로 축소한다.
     sticky top 은 zoom 이 걸린 좌표계의 CSS px 이므로, 실측(viewport px)을 zoom 으로 나눠 넣는다. */
  function bodyZoom() {
    try {
      var z = parseFloat(getComputedStyle(document.body).zoom);
      return (z && z > 0) ? z : 1;
    } catch (e) { return 1; }
  }

  function defaultTop() {
    try { return window.innerWidth <= 768 ? 175 : 210; } catch (e) { return 210; }
  }

  /* 스크롤 중 화면 상단에 고정된 바(들)의 가장 아래 좌표를 실측 — 아임웹 헤더 3단 + 상세 탭바(PC) / 검정바·헤더·카테고리 알약바·상세 탭바(모바일) */
  function chromeBottom() {
    var maxB = 0;
    try {
      var vw = window.innerWidth || 0;
      var list = document.querySelectorAll('#pan24-mob-topbar, #pan24-mob-catbar, ._prod_detail_tab_fixed, .fixed_transform');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        var cs;
        try { cs = getComputedStyle(el); } catch (e1) { continue; }
        if (!cs || cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
        var r = el.getBoundingClientRect();
        if (r.height < 8 || r.width < vw * 0.5) continue;
        if (r.bottom <= 2 || r.bottom > 340) continue;
        if (r.bottom > maxB) maxB = r.bottom;
      }
    } catch (e) {}
    return Math.round(maxB);
  }

  function tocTop() {
    var c = chromeBottom();
    if (c > 0) st.chrome = c;
    var top = st.chrome > 0 ? st.chrome : defaultTop();
    return top;
  }

  function applyMetrics() {
    try {
      var cs = getComputedStyle(st.detail);
      var pt = parseFloat(cs.paddingTop) || 0;
      var pl = parseFloat(cs.paddingLeft) || 0;
      var pr = parseFloat(cs.paddingRight) || 0;
      st.nav.style.marginTop = (-pt) + 'px';
      st.nav.style.marginLeft = (-pl) + 'px';
      st.nav.style.marginRight = (-pr) + 'px';
      st.nav.style.marginBottom = (window.innerWidth >= 760 ? 30 : 22) + 'px';
      st.scroller.style.paddingLeft = pl + 'px';
      st.scroller.style.paddingRight = pr + 'px';
      fitToc();
    } catch (e) {}
  }

  /* PC(≥760px)에서 칩이 한 줄 폭을 넘으면(예: 오픈개폐형 15개·학회포스터 14개) 살짝 촘촘한 모드로 한 줄에 맞춘다.
     그래도 넘치면 가로 스크롤(숨김 스크롤바)로 그대로 탐색 가능. */
  function fitToc() {
    try {
      if (!st.nav || !st.scroller) return;
      st.nav.classList.remove('is-dense');
      if (window.innerWidth >= 760) {
        if (st.scroller.scrollWidth > st.scroller.clientWidth + 1) st.nav.classList.add('is-dense');
      }
    } catch (e) {}
  }

  function centerChip(chip, instant) {
    try {
      if (!chip || !st.scroller) return;
      var sr = st.scroller.getBoundingClientRect();
      var cr = chip.getBoundingClientRect();
      var left = st.scroller.scrollLeft + (cr.left - sr.left) - (sr.width - cr.width) / 2;
      if (left < 0) left = 0;
      var max = st.scroller.scrollWidth - st.scroller.clientWidth;
      if (left > max) left = max;
      if (Math.abs(st.scroller.scrollLeft - left) < 2) return;
      if (instant) { st.scroller.scrollLeft = left; return; }
      if (st.scroller.scrollTo) st.scroller.scrollTo({ left: left, behavior: 'smooth' });
      else st.scroller.scrollLeft = left;
    } catch (e) {}
  }

  function setActive(i) {
    if (i === st.active) return;
    if (i < 0 || i >= st.items.length) return;
    st.active = i;
    for (var k = 0; k < st.items.length; k++) {
      var chip = st.items[k].chip;
      if (!chip) continue;
      if (k === i) {
        chip.classList.add('is-active');
        chip.setAttribute('aria-current', 'true');
      } else {
        chip.classList.remove('is-active');
        chip.setAttribute('aria-current', 'false');
      }
    }
    centerChip(st.items[i].chip, false);
  }

  function spy() {
    try {
      if (!st.ready || !st.nav) return;
      var navR = st.nav.getBoundingClientRect();
      var line = navR.bottom + 24;
      var idx = 0;
      for (var i = 0; i < st.items.length; i++) {
        var r = st.items[i].h2.getBoundingClientRect();
        if (r.top <= line) idx = i;
      }
      setActive(idx);
    } catch (e) {}
  }

  function tick() {
    try {
      if (!st.ready) return;
      var top = tocTop();
      var cssTop = Math.round((top / bodyZoom()) * 100) / 100 + 'px';
      if (st.nav.style.top !== cssTop) st.nav.style.top = cssTop;
      spy();
    } catch (e) {}
  }

  function onScroll() {
    try {
      if (st.raf) return;
      var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
      st.raf = raf(function () { st.raf = 0; tick(); });
    } catch (e) { tick(); }
  }

  function targetY(it) {
    var top = tocTop();
    var navH = st.nav.getBoundingClientRect().height || 48;
    var gap = window.innerWidth >= 760 ? 14 : 12;
    var y = Math.round(it.h2.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0) - (top + navH + gap));
    var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (y > maxY) y = maxY;
    if (y < 0) y = 0;
    return y;
  }

  /* 클릭 이동 후 추적: 상세 사진(지연 로딩·치수 미지정)이 불러와지며 레이아웃이 밀리면
     스크롤이 멈춘 틈에 목표 위치를 다시 맞춘다. 사용자가 직접 스크롤(wheel·touch·key)하면 즉시 중단. */
  function startTrack(it) {
    try {
      if (st.trackTimer) { clearInterval(st.trackTimer); st.trackTimer = null; }
      st.touched = false;
      var started = Date.now();
      var lastY = Math.round(window.pageYOffset || window.scrollY || 0);
      var idle = 0;
      st.trackTimer = setInterval(function () {
        try {
          if (st.touched || !st.ready) { clearInterval(st.trackTimer); st.trackTimer = null; return; }
          if (Date.now() - started > 4500) { clearInterval(st.trackTimer); st.trackTimer = null; return; }
          var curY = Math.round(window.pageYOffset || window.scrollY || 0);
          var want = targetY(it);
          if (Math.abs(curY - want) <= 8) { idle = 0; lastY = curY; return; }
          if (curY === lastY) idle++; else idle = 0;
          lastY = curY;
          if (idle >= 2) {
            idle = 0;
            try { window.scrollTo({ top: want, behavior: 'smooth' }); }
            catch (e2) { window.scrollTo(0, want); }
          }
        } catch (e3) { clearInterval(st.trackTimer); st.trackTimer = null; }
      }, 100);
    } catch (e) {}
  }

  function jumpTo(it) {
    try {
      st.touched = false;
      var y = targetY(it);
      try { window.scrollTo({ top: y, behavior: 'smooth' }); }
      catch (e) { window.scrollTo(0, y); }
      startTrack(it);
    } catch (e) {}
  }

  function onChipClick(idx, ev) {
    try {
      if (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || (typeof ev.button === 'number' && ev.button !== 0)) return;
        ev.preventDefault();
      }
      var it = st.items[idx];
      if (!it) return;
      setActive(idx);
      centerChip(it.chip, false);
      jumpTo(it);
    } catch (e) {}
  }

  function onUserTouch() {
    st.touched = true;
    if (st.trackTimer) { clearInterval(st.trackTimer); st.trackTimer = null; }
  }

  function enhance() {
    try {
      if (st.ready) return true;
      var detail = document.getElementById('p24d-detail');
      if (!detail) return false;
      if (detail.getClientRects && detail.getClientRects().length === 0) return false;   /* 숨김 템플릿(#view-order 등)은 건드리지 않음 */
      if (!detail.querySelector('h2')) return false;   /* 상세 본문이 아직 안 붙었으면 다음 주기 */
      ensureStyle();
      ensureCraft(detail);
      if (document.getElementById(TOC_ID)) { st.ready = true; return true; }
      var items = scanHeadings(detail);
      if (!items.length) return false;
      st.detail = detail;
      st.items = items;
      var nav = buildToc(items);
      st.nav = nav;
      detail.insertBefore(nav, detail.firstChild);
      applyMetrics();
      tick();
      /* 첫 레이아웃 후 활성 칩을 바 안에서 보이게 */
      setTimeout(function () { try { tick(); centerChip(st.items[st.active >= 0 ? st.active : 0].chip, true); } catch (e) {} }, 150);
      st.ready = true;
      try {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', function () { applyMetrics(); onScroll(); });
        window.addEventListener('orientationchange', function () { setTimeout(function () { applyMetrics(); onScroll(); }, 250); });
        window.addEventListener('wheel', onUserTouch, { passive: true });
        window.addEventListener('touchstart', onUserTouch, { passive: true });
        window.addEventListener('pointerdown', onUserTouch, true);
        window.addEventListener('mousedown', onUserTouch, true);
        window.addEventListener('keydown', onUserTouch, true);
        window.addEventListener('load', function () { applyMetrics(); tick(); });
      } catch (e) {}
      return true;
    } catch (e) {
      try { if (window.console && console.warn) console.warn('[PAN24 detail craft/toc]', e); } catch (e2) {}
      return false;
    }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      if (location.pathname === '/admin' || location.pathname.indexOf('/admin/') === 0) return;
      /* 7종 상세 라우트(loader 가 idx 를 매칭한 상품)에서만 동작 — 그 외 페이지(/85 아트프린트 갤러리 등)는 폴링조차 하지 않는다 */
      if (!window.__PAN24_LOADER_DONE__) return;
      if (enhance()) return;
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (enhance() || tries >= 300) clearInterval(timer);   /* 최대 30초 */
      }, 100);
      window.addEventListener('load', function () { try { enhance(); } catch (_e) {} });
      /* 상세 DOM 이 나중에 다시 그려질 경우(옵션 변경 등) 한 번 더 */
      setTimeout(function () { try { enhance(); } catch (_e1) {} }, 2500);
      setTimeout(function () { try { enhance(); } catch (_e2) {} }, 5000);
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();

/* ===== v19.32 (2026-12-30c) 홈 #guides(액자 가이드) — 섹션 부제(.sec__lead)·카드 설명글(.guide__d) 숨김 =====
   · 홈(/, /index.html, /main)의 #p24m-root #guides 안에서만 적용 — 모달(#guideModal) 본문은 건드리지 않는다(#guides 바깥).
   · 남기는 것: 섹션 제목 '액자 가이드' · 사진 3장 · 배지 '눌러서 크기 비교' · 카드 제목(.guide__t) · 버튼(.guide__more) · 클릭 시 열리는 모달 전부.
   · 설명글이 빠진 만큼 섹션 헤드·카드 본문 여백과 제목↔버튼 간격을 자연스럽게 정돈한다. */
(function initHomeGuidesTrim() {
  'use strict';
  var STYLE_ID = 'pan24-v1932-home-css';
  var CSS = [
    '/* v19.32: 홈 #guides — 부제(.sec__lead)·카드 설명글(.guide__d) 숨김 (모달 #guideModal 은 #guides 바깥이라 영향 없음) */',
    '#p24m-root #guides .sec__lead, #p24m-root #guides .guide__d { display: none !important; }',
    '#p24m-root #guides .sec__head { margin-bottom: 10px !important; }',
    '#p24m-root #guides .guide__body { padding: 14px 15px 15px !important; }',
    '#p24m-root #guides .guide__more { margin-top: 8px !important; }',
    '#p24m-root #guides .guide__more--pill { margin-top: 10px !important; }',
    '@media (max-width: 799px) {',
    '  #p24m-root #guides .guide__body { padding: 13px 14px 14px !important; }',
    '}'
  ].join('\n');

  function apply() {
    try {
      if (document.getElementById(STYLE_ID)) return true;
      if (!document.querySelector('#p24m-root #guides')) return false;
      var st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
      return true;
    } catch (e) { return false; }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (apply()) return;
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (apply() || tries >= 40) clearInterval(timer);
      }, 250);
      window.addEventListener('load', function () { try { apply(); } catch (_e2) {} });
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();

/* ===== v19.33 (2026-12-30d) 홈 #best ↔ #artprint 위쪽 간격 축소 =====
   · 홈(/, /index.html, /main)의 #p24m-root section#best 의 padding-bottom 과 section#artprint 의 padding-top 만 조정한다.
   · PC(>=720px): best pb 34.56→18px, artprint pt 26→12px — 실측 가시 간격(마지막 안내문 끝 → 민트 배너 .ap 위) 60.6→30px (−30.6)
   · 모바일(<=719px): best pb 12→10px, artprint pt 10→6px — 실측 가시 간격 22→16px (−6)
   · 다른 섹션(#boards-top·#collections·#guides·#about 등)과 #artprint 하단 패딩(padding-bottom)은 건드리지 않는다. */
(function initHomeArtprintGap() {
  'use strict';
  var STYLE_ID = 'pan24-v1933-home-css';
  var CSS = [
    '/* v19.33: 홈 #best ↔ #artprint 위쪽 간격 축소 (#best padding-bottom · #artprint padding-top 만) */',
    '@media (min-width: 720px) {',
    '  #p24m-root section#best { padding-bottom: 18px !important; }',
    '  #p24m-root section#artprint { padding-top: 12px !important; }',
    '}',
    '@media (max-width: 719px) {',
    '  #p24m-root section#best { padding-bottom: 10px !important; }',
    '  #p24m-root section#artprint { padding-top: 6px !important; }',
    '}'
  ].join('\n');

  function apply() {
    try {
      if (document.getElementById(STYLE_ID)) return true;
      if (!document.querySelector('#p24m-root section#best') || !document.querySelector('#p24m-root section#artprint')) return false;
      var st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
      return true;
    } catch (e) { return false; }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (apply()) return;
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (apply() || tries >= 40) clearInterval(timer);
      }, 250);
      window.addEventListener('load', function () { try { apply(); } catch (_e2) {} });
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();

/* ===== v19.35 (2026-12-31b) 홈 #customer 4번째 칸 — 「1월 주요 전시 일정」 (Instagram 6컷 그리드 교체) =====
   · 홈(/, /index.html, /main)에서만 실행 · /admin 제외 · #customer .cs__col--ig 가 있을 때 1회 교체.
   · 중복 실행 방지: 교체본 .cs__col--exh 에 data-pan24-exh="1" (있으면 skip).
   · 매달 갱신: 아래 PAN24_EXHIBITIONS 값(제목 · moreUrl · items[])만 바꿔 커밋하면 된다.
   · DOM 은 createElement/textContent 만 사용(innerHTML 주입 없음) · 스타일 <style id="pan24-v1935-home-exh-css"> 1회 주입(중고딕 500).
   · 기존 Instagram 자동 연동(pan24SyncBoards)은 .cs__iggrid 가 없으면 조용히 건너뛴다 — #portfolio(/64 연동)는 그대로 동작. */
(function initCustomerExhibitions() {
  'use strict';
  var STYLE_ID = 'pan24-v1935-home-exh-css';
  var PAN24_EXHIBITIONS = {
    title: '1월 주요 전시 일정',
    moreUrl: 'https://blog.naver.com/intu669/224537961167',
    moreLabel: '더보기 →',
    coaUrl: '/coa',
    coaLabel: '전시 준비? 무료 작품 보증서 발급 →',
    igUrl: 'https://www.instagram.com/pan__24/',
    igLabel: '인스타그램 @pan__24 →',
    items: [
      { area: '서울', fee: '유료', name: '우피치 특별전 – 보티첼리', meta: '1.22~5.30 · 예술의전당 한가람미술관 · 성인 25,000원', url: 'https://www.sac.or.kr/site/main/show/show_view?SN=82980' },
      { area: '서울', fee: '유료', name: '기안84 《기원(奇願)》', meta: '1.9~3.11 · DDP 이간수문전시장 · 8,400원', url: 'https://kream.co.kr/content/20265/' },
      { area: '서울', fee: '무료', name: '유니세프 사진전: 한 사람만큼의 세계', meta: '1.22~2.13 · 동덕아트갤러리 지하 1층 · 무료', url: 'https://www.unicef.or.kr/campaign/ahn-sung-ki/a-world-that-lives-on/' },
      { area: '서울', fee: '무료', name: '송수련 《관조―추상》', meta: '12.17~3.21 · 서울시립미술관 서소문본관 · 무료', url: 'https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1607616' },
      { area: '파주', fee: '유료', name: '미메시스 《보이저》', meta: '11.4~2.14 · 미메시스 아트 뮤지엄 · 성인 11,000원', url: 'https://mimesisartmuseum.co.kr/' }
    ]
  };

  /* capture_customer.py AFTER_CSS 그대로 (중고딕 500 시안 v2 · 2026-12-31) */
  var CSS = [
    '/* 판24 1월 전시 일정 — #customer 4번째 칸 (미리보기 시안 v2 · 중고딕 500 · 2026-12-31) */',
    '#p24m-root .cs__exhhead{display:flex;align-items:center;justify-content:space-between;gap:8px;height:26px;}',
    '#p24m-root .cs__exhtitle{font-size:15px;font-weight:500;letter-spacing:-0.01em;color:var(--ink);white-space:nowrap;}',
    '#p24m-root .cs__exhmore{flex:0 0 auto;display:inline-flex;align-items:center;min-height:28px;font-size:13px;font-weight:500;color:#4A453D;white-space:nowrap;text-decoration:none;}',
    '#p24m-root .cs__exhmore:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px;}',
    '#p24m-root .cs__exhlist{margin-top:8px;display:flex;flex-direction:column;}',
    '#p24m-root .cs__exh{display:flex;flex-direction:column;justify-content:center;min-height:44px;padding:5px 0;border-bottom:1px solid #E9E5DC;text-decoration:none;color:inherit;}',
    '#p24m-root .cs__exh:first-child{padding-top:5px;}',
    '#p24m-root .cs__exh:hover .cs__exh-name{text-decoration:underline;text-underline-offset:3px;}',
    '#p24m-root .cs__exh-top{display:flex;align-items:center;flex-wrap:wrap;gap:4px 5px;}',
    '#p24m-root .cs__bd{display:inline-flex;align-items:center;justify-content:center;height:21px;padding:0 6px;border-radius:5px;border:1px solid transparent;font-size:12.5px;font-weight:500;line-height:1;letter-spacing:-0.01em;white-space:nowrap;}',
    '#p24m-root .cs__bd--area{color:#57534E;background:#FAF8F3;border-color:#DDD8CB;}',
    '#p24m-root .cs__bd--free{color:#046C3B;background:#EAF4EE;border-color:#BFDCCB;font-weight:500;}',
    '#p24m-root .cs__bd--paid{color:#4A453D;background:#F1EFE9;border-color:#DDD8CB;}',
    '#p24m-root .cs__exh-name{margin-left:3px;font-size:14.5px;font-weight:500;color:var(--ink);letter-spacing:-0.02em;line-height:1.35;}',
    '#p24m-root .cs__exh-meta{margin-top:3px;font-size:13px;font-weight:400;color:#4A453D;line-height:1.5;letter-spacing:-0.01em;}',
    '#p24m-root .cs__exhfoot{margin-top:8px;padding-top:4px;border-top:1px solid #E9E5DC;display:flex;flex-direction:column;}',
    '#p24m-root .cs__exhlink{display:inline-flex;align-items:center;min-height:28px;font-size:13px;font-weight:500;color:#4A453D;letter-spacing:-0.01em;text-decoration:none;}',
    '#p24m-root .cs__exhlink:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px;}',
    '@media (max-width: 767px){',
    '#p24m-root .cs__exhhead{height:auto;min-height:26px;}',
    '#p24m-root .cs__exhmore{min-height:44px;}',
    '#p24m-root .cs__exh{padding:10px 0;}',
    '#p24m-root .cs__exh:first-child{padding-top:8px;}',
    '#p24m-root .cs__exh-name{font-size:15px;}',
    '#p24m-root .cs__exh-meta{font-size:13.5px;}',
    '#p24m-root .cs__exhlink{min-height:44px;}',
    '}'
  ].join('\n');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function blank(n) {
    n.setAttribute('target', '_blank');
    n.setAttribute('rel', 'noopener');
    return n;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function buildData(data) {
    var col = el('div', 'cs__col cs__col--ig cs__col--exh');
    col.setAttribute('data-pan24-exh', '1');

    var head = el('div', 'cs__exhhead');
    head.appendChild(el('h3', 'cs__lab cs__exhtitle', data.title));
    var more = el('a', 'cs__exhmore', data.moreLabel);
    more.setAttribute('href', data.moreUrl);
    head.appendChild(blank(more));
    col.appendChild(head);

    var list = el('div', 'cs__exhlist');
    for (var i = 0; i < data.items.length; i++) {
      var it = data.items[i];
      var a = el('a', 'cs__exh');
      a.setAttribute('href', it.url);
      blank(a);
      var top = el('span', 'cs__exh-top');
      top.appendChild(el('span', 'cs__bd cs__bd--area', it.area));
      top.appendChild(el('span', 'cs__bd ' + (it.fee === '무료' ? 'cs__bd--free' : 'cs__bd--paid'), it.fee));
      top.appendChild(el('span', 'cs__exh-name', it.name));
      a.appendChild(top);
      a.appendChild(el('span', 'cs__exh-meta', it.meta));
      list.appendChild(a);
    }
    col.appendChild(list);

    var foot = el('div', 'cs__exhfoot');
    var coa = el('a', 'cs__exhlink', data.coaLabel);
    coa.setAttribute('href', data.coaUrl);
    foot.appendChild(coa);
    var ig = el('a', 'cs__exhlink cs__exhlink--ig', data.igLabel);
    ig.setAttribute('href', data.igUrl);
    foot.appendChild(blank(ig));
    col.appendChild(foot);

    return col;
  }

  function apply() {
    try {
      var old = document.querySelector('#customer .cs__col--ig');
      if (!old) return false;
      if (old.getAttribute('data-pan24-exh') === '1') return true;   /* 이미 교체됨 */
      if (!old.parentNode) return false;
      ensureStyle();
      old.parentNode.replaceChild(buildData(PAN24_EXHIBITIONS), old);
      return true;
    } catch (e) { return false; }
  }

  function start() {
    try {
      var host = (location.hostname || '').toLowerCase();
      if (host !== 'pan24.com' && host !== 'www.pan24.com') return;
      if (location.pathname === '/admin' || location.pathname.indexOf('/admin/') === 0) return;
      var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
      if (p !== '/' && p !== '/index.html' && p !== '/main') return;
      if (apply()) return;
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (apply() || tries >= 40) clearInterval(timer);
      }, 250);
      window.addEventListener('load', function () { try { apply(); } catch (_e2) {} });
    } catch (_e) {}
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (_e0) {}
})();
