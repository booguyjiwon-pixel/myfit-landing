# 파일 담당표 (STAGE 3)

규칙: **읽기는 자유, 쓰기는 소유자만.** 한 파일에 소유자는 한 명. 목록 밖 파일을 바꾸면 되돌린다.
입력: `docs/prd.md`(승인됨), `docs/design-spec.md`. 기본 설정: HTML+CSS+JS, 빌드 없음, 상대 경로만, 외부는 CDN `https://`만(글꼴), `<script type="module">` 금지, 테스트 Vitest.

## builder-A — 메인 섹션 (1 첫 화면, 2 제품 2종, 5 체험단 안내) + 페이지 조립

| 파일 | 비고 |
|---|---|
| `site/index.html` | 유일한 소유자. `<head>`, 섹션 1·2·5 마크업, 섹션 3·4·6·7 자리 표시(아래 '조각 합치기') |
| `site/css/main-sections.css` | 섹션 1·2·5 전용 스타일 |
| `site/js/main.js` | 카운트 3곳 화면 갱신(1초), 신청 버튼 '준비 중' 인라인 안내, 마감 시 버튼 비활성 |

**조각 합치기:** 섹션 3·4·6·7은 builder-B가 `parts/` 조각 파일로 만든다. A는 1차 작업에서 `index.html`에 아래 주석 자리를 두고, 팀장이 B 완료 후 A에게 2차로 조각을 그대로 넣게 한다.
`<!-- PART:worry -->` `<!-- PART:how -->` `<!-- PART:faq -->` `<!-- PART:footer -->` (순서: 1, 2, worry, how, 5, faq, footer)

## builder-B — 서브 섹션 (3 고민, 4 추천 방식, 6 FAQ, 7 꼬리말)

| 파일 | 비고 |
|---|---|
| `parts/worry.html` | 섹션 3 마크업 조각(`<section>…</section>` 하나). img6 크롭본 사용 |
| `parts/how.html` | 섹션 4 |
| `parts/faq.html` | 섹션 6 (아코디언) |
| `parts/footer.html` | 섹션 7 `<footer>` |
| `site/css/sub-sections.css` | 섹션 3·4·6·7 전용 스타일 |
| `site/js/faq.js` | FAQ 접기/펼치기 (`<details>`를 쓰면 생략 가능 — 그때도 파일은 만들지 않아도 됨, 보고에 적기) |

`parts/`는 `site/` 밖이다(배포 대상 아님).

## builder-C — 공통 컴포넌트·스타일·계산·테스트·이미지

| 파일 | 비고 |
|---|---|
| `site/css/base.css` | 색·글꼴·간격 토큰, 리셋, `.container` `.section`, 공통 컴포넌트(아래 클래스 계약) |
| `site/js/countdown.js` | 계산 전용(화면 코드 없음). 아래 API 계약 |
| `tests/countdown.test.js` | 테스트 4개 + 필요하면 추가(시간대 무관 확인 등) |
| `package.json`, `vitest.config.js`, `eslint.config.js`, `.htmlvalidate.json` | 테스트·린트 설정 |
| `scripts/make-images.py` | 원본 `assets/original/` → `site/images/` 웹용 사본 생성 |
| `site/images/*` | hero(img3), product-panty(img1), product-band(img4), worry-mood(img6 크롭) — webp+jpg |

## 담당 간 계약 (모두 이 이름을 그대로 쓴다)

**countdown.js API** — 브라우저: `window.MyfitCountdown`, Node: `module.exports` 같은 객체
```
DEADLINE_MS            // Date.parse('2026-12-25T23:59:00+09:00')
getCountdown(nowMs) -> {
  status: 'open' | 'today' | 'closed',
  dDay: number,        // KST 날짜 기준 남은 날수, today=0, closed=0
  label: 'D-23' | 'D-Day' | '모집 마감',
  days, hours, minutes, seconds,   // 남은 시간(closed면 모두 0)
  totalMs                          // 남은 ms, closed면 0
}
pad2(n) -> '08'
```

**HTML 연결 지점(data 속성)** — main.js가 찾는다
- 큰 카운트: `[data-countdown="large"]` 안에 `[data-unit="days|hours|minutes|seconds"]`, 라벨 `[data-dday-label]`
- 작은 카운트: `[data-countdown="small"]` (제품 카드 2개 + 체험단 안내 = 3개 이상 가능) 안에 `[data-dday-label]`, `[data-count-text]`
- 신청 버튼: `[data-apply-btn]`, 바로 아래 안내: `[data-apply-notice]`(처음엔 `hidden`)
- 화면 읽기용 남은 시간: `[data-countdown-sr]` (aria-live="polite", 1분 단위 갱신)

**공통 클래스(base.css가 정의, A·B는 쓰기만)**
`.container` `.section` `.section--surface` `.section__title` `.section__lead` `.btn` `.btn--primary` `.btn:disabled`(모집 마감 상태) `.badge-dday` `.countdown` `.countdown__box` `.countdown__num` `.countdown__unit` `.count-small` `.card` `.apply-notice` `.chip` `.visually-hidden`
- `.countdown__num.is-flip` — 숫자 바뀔 때 main.js가 붙이는 클래스(300ms, reduced-motion이면 효과 없음)

**스크립트 순서(index.html 끝):** `js/countdown.js` → `js/main.js` → `js/faq.js`(있으면), 모두 `defer`.
**CSS 순서:** 글꼴 CDN → `css/base.css` → `css/main-sections.css` → `css/sub-sections.css`

## 팀장 결정 (디자인 담당 남은 문제)

1. 첫 화면 보조 문구: **"출산 후 달라진 몸에, 사진 없이 설문 5문항과 치수 2개로 압박 강도와 핏을 추천해 드려요. 정식 판매 전 파일럿 제품을 먼저 써 보세요."**
2. 브랜드명 글자 `마이핏AI` 첫 화면 상단 표시, 대체 텍스트(명세 7-3), 화면 읽기용 남은 시간 문장 — 채택.
3. img6 크롭: 명세 7-2 영역 `726x544+0+150`으로 자른 뒤 builder-C가 결과를 직접 열어 본다. 분홍 밴드나 배가 조금이라도 보이면 아래 끝을 올린다(예: y=150~650). 4:3이 아니어도 되고 화면에서는 4:3 틀에 `object-fit: cover`.
4. 지어낸 숫자·가격·후기 없음. [확인 필요] 항목은 화면에 "추후 안내 예정".

---

# 파일 담당표 v2 (STAGE 3 — 내 사이즈 찾기 퀴즈, 2026-12-08)

규칙: **읽기는 자유, 쓰기는 소유자만.** 입력: `docs/prd.md`(v2 장 승인됨, approvals #2), `docs/design-spec.md`(V2-1~V2-10), `docs/design-system.md`, `site/css/tokens.css`.
**규칙 파일과 그 테스트는 builder-C 한 명만 쓴다**(요청 원문). 계약: `docs/design-spec.md` V2-9(클래스·data 속성, `quiz-rules.js` 출력 형태).

## builder-A — 랜딩 연결

| 파일 | 비고 |
|---|---|
| `site/index.html` | 유일한 소유자. **이것만 바꾼다**: ① `<head>` CSS 순서 변경(tokens.css 추가·quiz-entry.css 추가, V2-1), ② '내 사이즈 찾기' 링크 버튼 2개 추가(PRD I-2, V2-7). 다른 문구·구성·속성은 한 글자도 바꾸지 않는다 |
| `site/css/quiz-entry.css` | 새 파일. 랜딩 버튼 2개 전용. tokens.css 변수만 사용 |

## builder-B — 퀴즈 화면

| 파일 | 비고 |
|---|---|
| `site/quiz.html` | 새 파일. 모든 화면 마크업(시작·문항·치수·결과), V2-9 계약 이름 그대로 |
| `site/css/quiz.css` | 새 파일. tokens.css 변수만(V2-10 예외 값 제외) |
| `site/js/quiz.js` | 새 파일. 화면 전환·입력·결과 표시·추천 이유 한 줄. 규칙은 `window.MyfitQuizRules`만 호출(규칙 복제 금지). 저장·전송 금지 |

## builder-C — 규칙·테스트·설정 (규칙 파일과 테스트의 유일한 소유자)

| 파일 | 비고 |
|---|---|
| `site/js/quiz-rules.js` | 새 파일. 화면 코드 없음. 브라우저 `window.MyfitQuizRules` + Node `module.exports` 같은 객체. PRD B장 규칙 그대로, V2-9 출력 형태 그대로 |
| `tests/quiz-rules.test.js` | 새 파일. 사례 1~8을 각각 하나의 테스트로(제목 "사례 N: …"), PRD C장 기대 결과 그대로. 보조 테스트는 제목을 "보조: …"로 분리(A16) |
| `package.json`, `vitest.config.js`, `eslint.config.js`, `.htmlvalidate.json` | 작업 폴더 루트에 새로 만든다(이전 것이 폴더에 없음). `node_modules`는 루트에 둔다(site/ 밖) |

## 건드리지 않는 파일 (읽기만)
`site/js/countdown.js`, `site/js/main.js`, `site/css/tokens.css`, `site/css/base.css`, `site/css/main-sections.css`, `site/css/sub-sections.css`, `site/images/*`, `docs/*`.
팀장이 게이트 시작 전 해시를 기록하고, 끝난 뒤 비교한다.

---

# v3 — 기대 별점 남기기 파일 담당표 (STAGE 3, 2026-12-08)

규칙: 읽기는 자유, 쓰기는 소유자만. 한 파일에 소유자는 한 명. 입력: `docs/prd.md` v3 장(승인됨), `docs/design-spec.md` v3 장(V3-D1~D10), `docs/design-system.md`.

| 담당 | 파일 | 비고 |
|---|---|---|
| builder-C (규칙·테스트, 유일) | `site/js/rating-rules.js` | 새 파일. 화면·저장 모름. `window.MyfitRatingRules` = `module.exports` 같은 객체 |
| builder-C | `tests/rating-rules.test.js`, `tests/rating-store.test.js` | 새 파일. 사례 1~7 = `사례 N: …` 7개, 보조는 `보조: …`. 기대 결과 수정 금지 |
| builder-C | `eslint.config.js` | 새 파일이 쓰는 전역(`localStorage`, `crypto` 등)을 허용해야 할 때만, 기존 규칙·내용은 그대로 두고 추가만 |
| builder-A (저장·페이지 조립) | `site/js/rating-store.js` | 새 파일. 맨 위 주석 "3회차에 이 파일만 Supabase로 교체" |
| builder-A | `site/index.html` | 유일한 소유자. 마운트 div 2개, `rating.css` 링크 1줄, 스크립트 3줄만 |
| builder-B (화면) | `site/js/rating.js`, `site/css/rating.css` | 새 파일. 저장 호출은 세 함수만, 색·간격은 tokens.css 변수만 |

읽기 전용(수정 금지): `site/js/countdown.js`, `main.js`, `quiz.js`, `quiz-rules.js`, `site/css/tokens.css`, `base.css`, `main-sections.css`, `sub-sections.css`, `quiz.css`, `quiz-entry.css`, `site/quiz.html`, `docs/` 전체(기록은 팀장), `package.json`, `vitest.config.js`, `.htmlvalidate.json`.

## 팀장이 정한 것 (사용자에게 묻지 않고 결정, 2026-12-08)
1. 마운트 속성: 승인된 PRD V3-F-2를 따른다 — `<div class="rating" data-rating data-product-id="panty|bellyband"></div>`, 여는 태그와 닫는 태그 사이 공백 없음(`.rating:empty` 용). 요청서의 `data-rating-product` 표기는 쓰지 않는다.
2. 마감(12/25) 이후에도 별점 모양·동작은 바뀌지 않는다(디자인 V3-D10-2 그대로).
3. 별 버튼은 누를 때 다시 만들지 않고 `.is-filled`·`aria-pressed`만 바꾼다(포커스 유지).
4. 두 카드의 별 묶음 이름이 같은 점, Tab 5번, 방향키 미지원은 이번 회차에서 그대로 둔다(`index.html`·PRD 범위 밖).
5. `design-system.md` 2-2 "제품 카드: 버튼 없음" 불일치는 파일을 고치지 않고 기록만 남긴다(디자인 V3-D8).

---

# v4 체험단 신청 폼 — 구현 담당별 파일 (2026-12-09, PRD V4-I 확정)

읽기는 자유, 쓰기는 소유자만. 아래 목록 밖의 파일은 아무도 쓰지 않는다(V4-H 1번).

| 담당 | 쓰는 파일 | 범위 |
|---|---|---|
| builder-A (규칙·테스트, **유일**) | `site/js/application-rules.js`(새), `tests/application-rules.test.js`(새), `eslint.config.js`(전역 **추가만**, 필요할 때만) | V4-C·V4-D·V4-E-2. 사례 1~8 + 보조. 가짜 저장 담당은 테스트 안에 |
| builder-B (화면·연결) | `site/js/application.js`(새), `site/css/application.css`(새), `site/index.html`, `site/quiz.html`, `site/js/main.js` | V4-E-1 연결 순서, V4-E-5, V4-F. HTML은 CSS 1줄 + 스크립트 5줄(+quiz.html `data-apply-source="quiz"` 1개). main.js는 클릭 처리 몇 줄만 |
| builder-C (저장·설정) | `site/js/application-store.js`(새), `site/js/supabase-config.js`(새) | V4-E-3·V4-E-4. CDN 주소(고정 버전)를 팀장에게 보고 → 팀장이 builder-B에 전달 |

- 바꾸지 않는 파일(해시 확인 대상): `site/js/countdown.js`, `quiz.js`, `quiz-rules.js`, `rating-rules.js`, `rating-store.js`, `rating.js`, `site/css/*.css`(기존 7개), `site/images/*`, `tests/quiz-rules.test.js`, `tests/rating-*.test.js`, `package.json`, `vitest.config.js`, `.htmlvalidate.json`
- 테스트 실행: 팀장이 Vitest 호환 실행기(node:test 기반)로 게이트에서 실행한다.

---

# v5 — 기대 별점 Supabase 저장 파일 담당표 (STAGE 3, 2026-12-09)

읽기는 자유, 쓰기는 소유자만. 아래 3개 외 site/·tests/ 파일은 모두 변경 금지(sha256 확인).

| 담당 | 파일 | 메모 |
|---|---|---|
| builder-A (저장·테스트, 유일) | `site/js/rating-store.js` | PRD V5-E. 공개 함수 3개 이름·반환 모양 유지, `createRatingStore(getStorage, getClient)` |
| builder-A | `tests/rating-store.test.js` | PRD V5-D. 사례 6~8 원문 제목, 대체 표대로 보조 정리. 기대 결과 수정 금지 |
| builder-B (화면) | `site/js/rating.js` | PRD V5-F. 평균 자리 관련 줄만. 구조·클래스·다른 문구 그대로 |

STAGE 2 디자인: 새 화면 요소·스타일 없음(기존 `.rating__avg` 그대로 사용) → design-spec 변경 없음.
