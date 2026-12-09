# 자동 게이트 기록

검사 스크립트(링크·파일): 팀장 작업 공간 `gate/gate_check.py` — index.html의 href·src·srcset 상대 경로 존재, `#앵커`↔`id`, 절대 경로·`file://`·`http://` 금지, 외부는 `https://` CDN만, CSS `url()`, 금지 표현('체형 교정'·'의료 효과'·'치료'·'교정'), 가격 표기, 합치지 않은 PART 주석, "추후 안내 예정" 4곳, 웹용 이미지 8개.

## 1회차 — 2026-12-02 15:37 KST

| 검사 | 명령 | 결과 | 내용 |
|---|---|---|---|
| 테스트 | `npx vitest run` | 통과 | 1 파일, 11/11 (필수 4개 포함) |
| 린트 JS | `npx eslint site/js` | 통과 | 오류 0 |
| 린트 HTML | `npx html-validate site/index.html` | **실패** | 145:36 `aria-label-misuse` — 섹션 4 설문 문항 `<ul class="how__chips" aria-label>` |
| 링크 | `python3 -I gate_check.py` | 통과 | 외부는 Pretendard jsDelivr `https://` 1건 |
| 파일 | 〃 | 통과 | 절대 경로 없음, 금지 표현·가격 없음, "추후 안내 예정" 4곳, '후기' 1건은 "후기 작성 조건" 항목(정상), 섹션 순서 hero → products → worry → how → guide → faq → footer |
| 빌드·타입 | — | 해당 없음 | 빌드 도구·타입 검사 미사용 |

조치: 실패 줄은 `site/index.html`(builder-A 소유)이며, 원본 조각 `parts/how.html`(builder-B 소유)에서 온 것. B는 조각을, A는 index.html의 같은 줄을 고친다(파일이 달라 충돌 없음).

### 1회차 이후 조치
- 1차 수정(`role="list"` 추가) → `no-redundant-role` 규칙에 걸림. 팀장 지시 오류.
- 2차 수정: `<ul class="how__chips">`에서 `role`·`aria-label` 모두 삭제(바로 위 "설문 5문항" 제목으로 뜻이 통함). builder-B `parts/how.html`, builder-A `site/index.html` 145행. 두 파일의 섹션 4 내용 일치 확인.

## 2회차 — 2026-12-02 15:45 KST

| 검사 | 명령 | 결과 | 내용 |
|---|---|---|---|
| 테스트 | `npx vitest run` | 통과 | 11/11 |
| 린트 JS | `npx eslint site/js` | 통과 | 오류 0 |
| 린트 HTML | `npx html-validate site/index.html` | 통과 | 오류 0 |
| 링크 | `python3 -I gate_check.py` | 통과 | |
| 파일 | 〃 | 통과 | |
| 빌드·타입 | — | 해당 없음 | |

**게이트 통과 → STAGE 4 로컬 미리보기로 진행.**

## STAGE 5 검토 1회차 — 검토 전 해시 (2026-12-02 15:38 KST)
```
e8062495a9c4e89a1d6d3679cdbd749ed42c80cb8e4a77b6cb8888d3d6d5e867  site/css/base.css
8982d06dcf49393af2801581c224c7865ef572c37f0aab6edbf4d8d86962e76b  site/css/main-sections.css
9cac9654f6da683a1dd737c4a9cadb2c26ae8fd35320ca53f766c9f9b5b37829  site/css/sub-sections.css
5c579c5cff3a3474a1529e1f60e9f7bb6e287e901887212b57172457cda075c8  site/images/hero.jpg
7c9435be937844da5e422aed1ba02f092c6c587d99798d1de48db887b3b3014c  site/images/hero.webp
0ec57475bb1c762abc7251919703130c52dee01952fc7ee056cdd2949ca192e7  site/images/product-band.jpg
87ff26471ef683ead805587234eb271b6b7034e57682d6d21d5cad8a28e05846  site/images/product-band.webp
ceb21339825b4ff2742039cc3ae01c9cfa6b4be8bb5046adec0868fbe2e65e99  site/images/product-panty.jpg
0695a3d86da8e9a6d7a3420595cbc75bd9fd04025918d1e93fbdbdf4db160c09  site/images/product-panty.webp
c239fbac337a0ce2c028eecc0432f4a18b27497be1a23b8a120d8f088203cca4  site/images/worry-mood.jpg
d8dc6b2390d1b8b911d76e3c1965700d9693ff2848367e7c6497d6f8e44308fd  site/images/worry-mood.webp
062ddf1155214044a0fa9ef82e0fc1d59e07d4049d648b5513e6a823bab9036e  site/index.html
192815b18bb27c4d5b845308814d452a81bdc7b23cc5f5e89be52ff2a650cf67  site/js/countdown.js
0d5146047b184f52b49f89ab57b3291c0ad19dea18f512f419c768a70176655b  site/js/main.js
```

### 검토 1회차 후 해시 비교 (15:42 KST): 같음 (14개 파일) → 검토 유효

## 3회차 (검토 1회차 보완 후) — 2026-12-02 15:42 KST
변경: builder-A `site/css/main-sections.css` — 640px 이상 `.products__head .section__lead` 가운데 정렬 1규칙 추가

| 검사 | 명령 | 결과 |
|---|---|---|
| 테스트 | `npx vitest run` |       Tests  11 passed (11) |
| 린트 JS | `npx eslint site/js` | 통과 |
| 린트 HTML | `npx html-validate site/index.html` | 통과 |
| 링크·파일 | `gate_check.py` | RESULT PASS |

## STAGE 5 검토 2회차 — 검토 전 해시 (2026-12-02 15:42 KST)
```
e8062495a9c4e89a1d6d3679cdbd749ed42c80cb8e4a77b6cb8888d3d6d5e867  site/css/base.css
6188d56a60c87196998b436d6723c53f3fff910a1327dbdaa4edeee55328e4a7  site/css/main-sections.css
9cac9654f6da683a1dd737c4a9cadb2c26ae8fd35320ca53f766c9f9b5b37829  site/css/sub-sections.css
5c579c5cff3a3474a1529e1f60e9f7bb6e287e901887212b57172457cda075c8  site/images/hero.jpg
7c9435be937844da5e422aed1ba02f092c6c587d99798d1de48db887b3b3014c  site/images/hero.webp
0ec57475bb1c762abc7251919703130c52dee01952fc7ee056cdd2949ca192e7  site/images/product-band.jpg
87ff26471ef683ead805587234eb271b6b7034e57682d6d21d5cad8a28e05846  site/images/product-band.webp
ceb21339825b4ff2742039cc3ae01c9cfa6b4be8bb5046adec0868fbe2e65e99  site/images/product-panty.jpg
0695a3d86da8e9a6d7a3420595cbc75bd9fd04025918d1e93fbdbdf4db160c09  site/images/product-panty.webp
c239fbac337a0ce2c028eecc0432f4a18b27497be1a23b8a120d8f088203cca4  site/images/worry-mood.jpg
d8dc6b2390d1b8b911d76e3c1965700d9693ff2848367e7c6497d6f8e44308fd  site/images/worry-mood.webp
062ddf1155214044a0fa9ef82e0fc1d59e07d4049d648b5513e6a823bab9036e  site/index.html
192815b18bb27c4d5b845308814d452a81bdc7b23cc5f5e89be52ff2a650cf67  site/js/countdown.js
0d5146047b184f52b49f89ab57b3291c0ad19dea18f512f419c768a70176655b  site/js/main.js
```

### 검토 2회차 후 해시 비교 (15:43 KST): 같음 (14개 파일) → 검토 유효

---

# v2 — 내 사이즈 찾기 퀴즈 (STAGE 3 구현 뒤 자동 게이트)

검사 스크립트: 팀장 작업 공간 `gate/gate_check.py`(링크·파일·금지 표현·저장 코드·직접 값·해시), `gate/indep_check.js`(규칙을 따로 구현해 `quiz-rules.js`와 비교). 기준: PRD v2 장 J.
구현 시작 전 해시 기록(담당 외 파일): countdown.js, main.js, tokens.css, base.css, main-sections.css, sub-sections.css, index.html (sha256).

## 1회차 — 2026-12-08 11:58 KST 이전

| 검사 | 명령 | 결과 | 내용 |
|---|---|---|---|
| 테스트 | `npx vitest run` | 통과 | 전체 24/24, **원문 사례 8/8** |
| 린트 JS | `npx eslint site/js` | 통과 | 오류 0 |
| 린트 HTML | `npx html-validate site/index.html site/quiz.html` | **실패** | `quiz.html` 39:8 `empty-heading` — 설문 화면 `<h1 data-title>`가 JS가 채우기 전에 비어 있음 |
| 링크 | gate_check.py | 통과 | 상대 경로·앵커 모두 존재, 외부는 Pretendard jsDelivr `https://` 1건 |
| 파일 | 〃 | 통과 | 절대 경로·`type="module"` 없음, countdown.js·main.js·tokens.css·base.css·main-sections.css·sub-sections.css 해시 동일, index.html은 `<link>` 2줄 + 버튼 2개 추가뿐(diff 6줄 추가) |
| 금지 표현 | 〃 | 통과(아래 참고) | 새 파일 5개와 화면 텍스트에서 0건. `의료진`은 허용 |
| 저장·전송 | 〃 | 통과 | localStorage·sessionStorage·쿠키·fetch·XHR·sendBeacon·주소 변경·`<form>` 없음. `console.warn` 1건(규칙 객체 없을 때 경고, 응답 미포함) |
| 직접 값 | 〃 | 통과 | quiz.css·quiz-entry.css에 색 값(#·rgb) 0건. px 직접 값은 V2-10 예외 목록의 것뿐(1·2·3px 테두리, 52·56px 높이, 240px 폭, 미디어쿼리 640·960px) |
| 규칙 독립 검증 | indep_check.js | 통과 | 별도 구현과 26,136개 조합 중 불일치 0, 원문 사례 8/8 |
| 빌드·타입 | — | 해당 없음 | 빌드 도구·타입 검사 미사용 |
| 카운트다운 테스트 | — | 대상 아님 | 이전 테스트 4개가 이 폴더에 없음(PRD A17). countdown.js·main.js 해시 동일로 대신 확인 |

조치: 실패 줄은 `site/quiz.html`(builder-B 소유). B에게만 되돌림 — 설문 화면 h1 안에 Q1 제목 문구를 처음부터 넣음(`.htmlvalidate.json`은 건드리지 않음, 규칙을 끄지 않음).

## 2회차 — 2026-12-08 11:58 KST

| 검사 | 결과 | 내용 |
|---|---|---|
| 테스트 | 통과 | 전체 24/24, **원문 사례 8/8** (기대 결과 수정 없음) |
| 린트 JS | 통과 | 오류 0 |
| 린트 HTML | 통과 | 오류 0 (index.html, quiz.html) |
| 링크·파일·금지 표현·저장 코드·직접 값 | 통과 | 위와 같음, 실패 0 |
| 담당 외 파일 해시 | 통과 | 위 6개 파일 모두 동일 |
| 규칙 독립 검증 | 통과 | 불일치 0, 원문 사례 8/8 |

### 참고·예외 (사용자 확인 필요)
- PRD J-2는 '`site/` 전체에서 금지 표현 0건'(목록에 "효과" 포함)인데, **기존 파일의 코드 주석 5곳**에 "효과"가 있다: base.css 236·354행, main-sections.css 11행, main.js 76·78행. 모두 마우스 올림·숫자 넘김 애니메이션 설명이고 화면에 보이지 않으며 의료 뜻이 아니다. `main.js`는 '변경 없음' 기준이라 고치지 않았다. 이번에는 **화면에 보이는 글과 새로 만든 파일 전체**를 0건으로 확인하고, 이 5곳은 예외로 기록한다.
- 자동 검사로 못 하는 것(검토 단계에서 확인): 데스크톱(≥960px)·`prefers-reduced-motion`, 390px 모든 화면 단계의 가로 스크롤, 검토할 것 3개(사례 3개 직접 입력, 의료 효과 암시 표현, 건너뛰기·범위 밖 치수 안내).

## 검토 전후 코드 불변 확인 (v2, 1회차 검토) — 2026-12-08 12:06 KST
- 검토 직전(게이트 2회차 직후)과 검토 직후의 `site/` js·css·html 12개 파일 sha256 비교 → **동일**. reviewer는 코드를 고치지 않았다.

## 3회차 (검토 보완 1건 반영 후) — 2026-12-08 12:07 KST
- 보완: `site/css/quiz.css` `.quiz-back:focus-visible` 추가(builder-B만). 검토 직후 대비 해시가 바뀐 파일은 `site/css/quiz.css` 하나뿐.

| 검사 | 결과 | 내용 |
|---|---|---|
| 테스트 | 통과 | 전체 24/24, **원문 사례 8/8** |
| 린트 JS | 통과 | 오류 0 |
| 린트 HTML | 통과 | 오류 0 |
| 링크·파일·금지 표현·저장 코드·직접 값 | 통과 | 실패 0, px 직접 값 종류 변화 없음, 색 직접 값 0 |
| 담당 외 파일 해시 | 통과 | countdown.js·main.js·tokens.css·base.css·main-sections.css·sub-sections.css 동일 |
| 규칙 독립 검증 | 통과 | 불일치 0, 원문 사례 8/8 |

## 검토 전후 코드 불변 확인 (v2, 2회차 재검토) — 2026-12-08 12:08 KST
- 재검토 직전·직후 `site/` js·css·html 12개 파일 sha256 비교 → **동일**.

---

# v3 기대 별점 남기기 — 자동 게이트 (2026-12-08)

| 검사 | 결과 | 내용 |
|---|---|---|
| 테스트 (Vitest) | 통과 | 3개 파일 48개 통과. 사례 7/7 (rating-rules 5 + rating-store 2), 보조 17, 기존 quiz-rules 24 |
| 린트 JS (ESLint) | 통과 | error 0, warning 0 |
| 린트 HTML (html-validate) | 통과 | index.html·quiz.html 지적 0건 |
| 링크 검사 | 통과 | index.html의 상대 경로 파일 모두 존재, 절대 경로 0, script 순서 countdown → main → rating-rules → rating-store → rating |
| 파일 검사 | 통과 | index.html 변경은 마운트 2·css 1줄·script 3줄뿐. 기존 css 6개·js 4개·quiz.html은 저장소 main과 바이트 동일. 담당 외 파일 변경 없음 |
| 금지 표현 | 통과 | 새 파일·index.html에서 '만족도·후기 평점·평점·리뷰·체형 교정·의료 효과·치료·perfectai' 0건 |
| 저장·전송 코드 | 통과 | 새 파일에 fetch·XMLHttpRequest·cookie·sessionStorage·import/export·module 0건. quiz.html에 별점 연결 없음 |
| 토큰 | 통과 | rating.css에 hex·rgb 색·!important 0건 |
| 3회차 주석 | 통과 | rating-store.js 맨 위 "3회차에 이 파일만 Supabase로 교체" 1건 |
| builder 자체 점검 | 참고 | builder-B 헤드리스 Chromium: 390·360px 가로 스크롤 없음, 별 누르기·새로 고침 복원·저장소 차단 시 안내 표시 확인. 못 한 것: 640~1280px, 포커스 링 잘림, JS 꺼짐, 흑백 구분 → 검토 단계에서 확인 |

검토 직전 코드 해시(sha256 앞 12자):
db686c507836  site/index.html
ce617d351b1b  site/css/rating.css
ab4f72d1952d  site/js/rating-rules.js
3e9add3739af  site/js/rating-store.js
6d6b0b7bc96b  site/js/rating.js

검토 전후 코드 불변 확인 (v3, 2026-12-08): 검토 직전·직후 sha256(앞 12자) 5개 파일 모두 동일 — index.html db686c507836, rating.css ce617d351b1b, rating-rules.js ab4f72d1952d, rating-store.js 3e9add3739af, rating.js 6d6b0b7bc96b. site/ 전체는 preview 커밋 057b668의 site/와 바이트 동일.

---

# v4 체험단 신청 폼 — 자동 게이트 (2026-12-09 11:01 KST)

실행 환경: 작업 공간 사본(/home/claude/work/myfit). Vitest는 네트워크 차단으로 설치할 수 없어, Vitest 형식 테스트 파일을 **Vitest 호환 실행기(node:test + 최소 expect/vi shim, 저장소에 올리지 않음)**로 실행했다(PRD v4 '대신한 것').

| 검사 | 결과 | 내용 |
|---|---|---|
| 테스트 (Vitest 형식, 호환 실행기) | 통과 | 4개 파일 **76/76** 통과, 실패 0. **신청 사례 8/8** (tests/application-rules.test.js: 사례 1~8 + 보조 20). 기존 quiz-rules 24·rating 24 계속 통과 |
| 린트 JS (ESLint 10, 전역 설치본) | 통과 | site/js 전체 error 0 |
| 린트 HTML (html-validate) | **확인 못 함** | 이 환경에 html-validate가 없고 설치 불가(네트워크 차단). 검토 단계에서 브라우저 콘솔·마크업 확인으로 보완 |
| 링크 검사 | 통과 | index.html·quiz.html의 상대 경로 파일 모두 존재, 절대 경로 0, 내부 앵커 누락 0. 외부 https는 Pretendard CSS와 supabase-js 2.104.1 UMD 두 개 |
| 파일 검사 | 통과 | 바뀐 기존 파일은 index.html(+6: CSS 1·스크립트 5), quiz.html(+6, 신청 버튼에 data-apply-source="quiz" 1줄 변경), main.js(+5, 클릭 처리)뿐. 무변경 대상 27개(countdown·quiz·rating JS, 기존 CSS 7, 이미지 8, 기존 테스트 3, 설정 파일) sha256 동일. 새 파일 6개는 file-ownership v4 담당과 일치 |
| 키 검사 | 통과 | site/·tests/에서 service_role·sb_secret_·JWT(eyJ…) 0건. 프로젝트 주소·sb_publishable_가 나오는 파일은 site/js/supabase-config.js 하나 |
| 저장 파일 검사 | 통과 | application*.js·supabase-config.js에 .select( · rpc( · update( · delete( · upsert( 0건, localStorage·sessionStorage·cookie·console. 0건 |
| 퀴즈 전송 없음(v2) | 통과 | quiz.js·quiz-rules.js에 fetch·XMLHttpRequest·supabase 0건 |
| 토큰 | 통과 | application.css에 색 직접 값·!important 0건 |
| 금지 표현 | 통과 | 새 파일에 치료·의료·효과·교정·회복·통증·완화·만족도·후기·평점·리뷰 0건 |
| 기대 결과 무변경 | 통과 | 사례 1~8의 기대 값이 PRD V4-D-2 표와 일치(팀장 대조) |
| builder 자체 점검 | 참고 | builder-B Playwright(file://): 360·390px 가로 스크롤 없음, 최소 터치 52px, 1280px 카드 720px, 빈 제출 시 4칸 동시 안내·첫 칸 초점, 보내는 중 비활성, CDN 차단 시 실패 안내+입력 유지, 가짜 저장 '중복'·'완료'·'마감' 화면, 23:59 경과 시 마감 화면 전환, 닫기·Esc 초점 복귀. 실제 Supabase 저장은 네트워크 차단으로 미확인 → Preview 검토에서 확인 |

메모: builder-B가 640px 이상 카드 높이를 명세의 `height: auto` 대신 `height: fit-content`(브라우저 dialog 기본 키워드)로 구현 — auto는 fixed·inset:0에서 카드가 최대 높이로 늘어나 빈 공간이 생김. 숫자 직접 값 추가 없음. 검토에서 확인.

검토 직전 코드 해시(sha256 앞 12자):
4c34e9a6fed3  site/index.html
cc5fc9aae12c  site/quiz.html
0ae869987f87  site/js/main.js
8eff77bd0310  site/js/application-rules.js
2d456aabd8e1  site/js/application-store.js
634721d042f4  site/js/application.js
91d6e948e2f7  site/js/supabase-config.js
a4399ca49b42  site/css/application.css

## v4 검토 전후 코드 불변 확인 (2026-12-09 11:09 KST)
- 검토 직전 site/ 코드 21개 파일 sha256 → 검토 직후 `sha256sum -c` 전부 일치. reviewer는 코드를 바꾸지 않음.

---

# v5 기대 별점 Supabase 저장 — 자동 게이트 (2026-12-09 11:39 KST)

실행 환경: 작업 공간 사본. 테스트는 v4와 같은 Vitest 호환 실행기(node:test + shim).

| 검사 | 결과 | 내용 |
|---|---|---|
| 테스트 | 통과 | 전체 **87/87** (v5 전 76). **별점 규칙 5/5**(사례 1~5, 파일 무변경), **별점 저장 3/3**(사례 6~8, 가짜 Supabase). 퀴즈·신청 사례 계속 통과 |
| 린트 JS (ESLint 10) | 통과 | site/js 전체 error 0 |
| 린트 HTML | 해당 없음 | HTML 변경 없음 |
| 파일 검사 | 통과 | 바뀐 코드 파일은 rating-store.js·rating.js·tests/rating-store.test.js 3개뿐(file-ownership v5와 일치). 나머지 site/·tests/ 30개 sha256 동일 |
| rating.js 변경 범위 | 통과 | +23/−2줄: 고정 문구 상수 삭제, 평균 칸 빈 채로 생성, summaryText·loadSummary 추가, 호출 2곳(첫 그림·저장 성공) |
| 키 검사 | 통과 | site/·tests/에 JWT·sb_secret_·service_role 0건 |
| 저장 파일 검사 | 통과 | rating-store.js·rating.js에 from( · .select( · insert( · update( · delete( · upsert( · console. · document.cookie 0건. rpc는 `c.rpc(name, args)` 한 곳, 이름은 상수 submit_rating·get_rating_summary 두 개뿐 |
| 금지 표현 | 통과 | 화면 문구 0건(rating.js 177행 주석의 '효과'는 v3부터 있던 애니메이션 주석, 화면에 안 보임) |
| 기대 결과 무변경 | 통과 | 사례 6~8 제목·검사가 PRD V5-D와 일치(팀장 대조), 대체 표대로만 정리 |

builder 메모(PRD 밖 해석, 검토에서 확인): participant_count가 숫자 문자열이면 정수로 받음 / 서버 저장 성공 후 브라우저 기록만 실패하면 ok:true / 15초 초과 경로는 자동 테스트 없음(코드 검토만).

검토 직전 코드 해시(sha256 앞 12자):
08712b411919  site/js/rating-store.js
46c5c18f76a1  site/js/rating.js
c81000ab89ae  tests/rating-store.test.js
