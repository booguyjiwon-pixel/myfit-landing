# 디자인 명세 — 마이핏AI 체험단 모집 랜딩페이지

- 근거: `docs/prd.md` (승인됨, `docs/approvals.md` #1)
- 작성: 2026-12-02 (KST)
- 원칙: 문구는 PRD 그대로 쓴다. 이 문서에는 새 문구·숫자·가격·후기를 넣지 않는다. 아래 예시 문구는 모두 PRD에 있는 것이다.
- 분위기: 따뜻하고 차분하게, 둥근 모서리, 여백 넉넉하게. 로고 없음, 브랜드명은 글자로 쓴다.

---

## 0. 사이트 파일 구조 (빌드 없음, 상대 경로)

```
site/
  index.html
  css/style.css
  js/countdown.js      ← 계산 전용(화면 코드 없음). 입력: 현재 시각 → 출력: D-숫자, 남은 일·시·분·초, 상태
  js/main.js           ← 화면 갱신(카운트 3곳, 버튼, 준비 중 안내, FAQ)
  images/hero.webp, hero.jpg
  images/product-panty.webp, product-panty.jpg
  images/product-band.webp, product-band.jpg
  images/worry-mood.webp, worry-mood.jpg
tests/countdown.test.js  ← PRD 4-2의 테스트 4개 (site 밖)
```

- `index.html`을 파일로 바로 열어도 동작해야 하므로 `<script type="module">`은 쓰지 않는다(file:// 에서 막힘). 일반 `<script defer>`로 `countdown.js` → `main.js` 순서로 불러온다.
- `countdown.js`는 브라우저(전역 객체)와 Node(테스트)에서 함께 쓸 수 있게 만든다.
- 외부 요청은 글꼴 CDN 하나뿐.

---

## 1. 색상

### 1-1. 색 토큰

PRD 고정 3색과, 그 3색에서 파생한 색만 쓴다.

| 토큰 | 값 | 출처 | 쓰는 곳 |
|---|---|---|---|
| `--cream` | `#F6F0E8` | PRD 고정 | 페이지 기본 배경 |
| `--rose` | `#C8968B` | PRD 고정 | **장식 전용**: 테두리, 선, 아이콘 배경 점, 카드 왼쪽 강조선, 카운트 상자 테두리. **글자색·버튼 배경으로 쓰지 않음** |
| `--brown` | `#5A463F` | PRD 고정 | 기본 글자, 꼬리말 배경 |
| `--surface` | `#FFFCF8` | cream을 밝게 | 카드·카운트 상자·일부 섹션 배경 |
| `--rose-100` | `#F0E0DA` | rose를 cream 쪽으로 옅게 | 옅은 강조 면(준비 중 안내, 3단계 아이콘 원, 설문 문항 칩) |
| `--rose-600` | `#9A665B` | rose를 brown 쪽으로 어둡게 | 기본 버튼 배경, D-○ 배지 배경 |
| `--rose-700` | `#84564C` | rose를 더 어둡게 | 버튼 마우스 올림·누름, 강조 글자(작은 크기 포함), 포커스 테두리 |
| `--brown-muted` | `#6E5A52` | brown을 옅게 | 보조 글자(설명, 단위, "추후 안내 예정"), 비활성 버튼 글자 |
| `--line` | `#E6DCD4` | cream과 brown 사이 | 구분선, FAQ 경계, 비활성 버튼 배경 |
| `--white` | `#FFFFFF` | — | 버튼·배지 글자 |

### 1-2. 글자·배경 대비 (WCAG 2.x 계산값)

기준: 일반 글자 4.5:1 이상, 큰 글자(24px 이상 또는 18.66px 이상 굵게) 3:1 이상.

| 글자 / 배경 | 대비 | 판정 | 사용 여부 |
|---|---|---|---|
| brown `#5A463F` / cream `#F6F0E8` | 7.8:1 | AAA | 기본 본문 |
| brown / surface `#FFFCF8` | 약 8.6:1 | AAA | 카드 본문 |
| brown / rose-100 `#F0E0DA` | 6.9:1 | AA | 준비 중 안내, 칩 |
| brown-muted `#6E5A52` / cream | 5.7:1 | AA | 보조 글자 |
| brown-muted / surface | 약 6.3:1 | AA | 보조 글자 |
| white / rose-600 `#9A665B` | 4.7:1 | AA | **기본 버튼 글자, 배지 글자** |
| white / rose-700 `#84564C` | 6.2:1 | AA | 버튼 마우스 올림·누름 |
| rose-700 / cream | 5.4:1 | AA | 강조 글자 |
| rose-700 / rose-100 | 4.8:1 | AA | 칩 안 강조 글자 |
| brown-muted / line `#E6DCD4` | 4.8:1 | AA | 비활성 버튼 "모집 마감" |
| cream / brown | 7.8:1 | AAA | 꼬리말 |
| **사용 금지 조합** | | | |
| rose `#C8968B` / white | 2.6:1 | 미달 | 글자로 쓰지 않음 |
| rose / cream | 2.3:1 | 미달 | 글자로 쓰지 않음 |
| white / rose | 2.6:1 | 미달 | 버튼 배경으로 쓰지 않음 |
| brown / rose | 3.4:1 | 일반 글자 미달 | 쓰지 않음 |
| rose-600 / cream | 4.2:1 | 일반 글자 미달 | 글자로 쓰지 않음(강조 글자는 rose-700) |

- 포커스 표시: `outline: 3px solid var(--rose-700); outline-offset: 3px;` (cream 위 5.4:1, 마우스 클릭 시에는 `:focus-visible`만).

### 1-3. 섹션 배경 순서

| # | 섹션 | 배경 |
|---|---|---|
| 1 | 첫 화면 | cream |
| 2 | 체험할 제품 2종 | surface |
| 3 | 이런 고민 있으세요 | cream |
| 4 | 내 몸에 맞는 제품은 이렇게 정해요 | surface |
| 5 | 체험단 안내 | cream (안쪽에 surface 카드) |
| 6 | 자주 묻는 질문 | surface |
| 7 | 꼬리말 | brown |

---

## 2. 글꼴

- 글꼴: **Pretendard** (한 가지만 사용)
- CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`
- 대체 목록: `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif`
- 숫자(카운트다운·작은 카운트·D-○): `font-variant-numeric: tabular-nums;` (숫자가 바뀌어도 폭이 흔들리지 않게)
- 한글 줄바꿈: 전체에 `word-break: keep-all; overflow-wrap: break-word;`

### 크기 단계 (데스크톱 ≥ 960px / 모바일 390px)

| 단계 | 쓰는 곳 | 데스크톱 | 모바일 | 굵기 | 줄 간격 |
|---|---|---|---|---|---|
| display | 첫 화면 제목 "체험단 20명 모집" | 56px | 36px | 700 | 1.25 |
| h2 | 섹션 제목 | 36px | 26px | 700 | 1.35 |
| subtitle | 첫 화면 부제, 섹션 보조 문구(제목 바로 아래) | 24px | 19px | 500 | 1.5 |
| h3 | 카드 제목, 단계 제목, FAQ 질문 | 22px | 18px | 700 | 1.45 |
| body | 본문, 고민 카드 문구 | 18px | 16px | 400 | 1.7 |
| small | 보조 설명, 마감일 줄, 칩 | 15px | 14px | 500 | 1.6 |
| button | 버튼 글자 | 18px | 17px | 700 | 1 |
| count-num | 큰 카운트 숫자 | 56px | 32px | 700 | 1 |
| count-unit | 큰 카운트 단위(일·시간·분·초) | 15px | 13px | 500 | 1.2 |
| badge | D-○ 배지 | 15px | 14px | 700 | 1 |
| count-small | 작은 카운트 | 15px | 14px | 500 | 1.4 |
| footer | 꼬리말 | 14px | 14px | 400 | 1.6 |

- 모바일 본문 최소 16px. 14px보다 작은 글자는 count-unit(13px)만 허용.
- 640~959px 구간은 모바일 값과 데스크톱 값의 중간이 되도록 `clamp()`로 이어도 된다(예: display `clamp(36px, 6vw, 56px)`).

---

## 3. 간격·모서리·그림자

### 간격 단위 (4px 기준)

`--space-1` 4 / `--space-2` 8 / `--space-3` 12 / `--space-4` 16 / `--space-5` 24 / `--space-6` 32 / `--space-7` 48 / `--space-8` 64 / `--space-9` 96

| 항목 | 데스크톱 | 모바일 390 |
|---|---|---|
| 섹션 위아래 여백 | 96px / 96px | 64px / 64px |
| 섹션 제목 → 보조 문구 | 12px | 8px |
| 섹션 머리말 → 본문 | 48px | 32px |
| 좌우 바깥 여백 | 32px | 20px |
| 그리드 사이 간격 | 24px | 16px |
| 카드 안쪽 여백 | 32px | 20px |

### 최대 폭·그리드

- 콘텐츠 최대 폭 **1120px** 가운데 정렬. 글이 긴 블록(보조 문구, FAQ)은 최대 **720px**.
- 체험단 안내 카드 최대 **880px**.
- 데스크톱: 12열 그리드, 간격 24px. 모바일: 1열.

### 둥근 모서리

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--radius-sm` | 8px | 칩, 작은 카운트 묶음 |
| `--radius-md` | 12px | 카운트 상자, 준비 중 안내 |
| `--radius-lg` | 24px | 카드(제품·고민·안내), FAQ 묶음 |
| `--radius-xl` | 32px | 첫 화면 이미지, 고민 섹션 이미지 |
| `--radius-pill` | 999px | 버튼, D-○ 배지 |

### 그림자 (brown 기반, 옅게)

- `--shadow-sm`: `0 2px 8px rgba(90, 70, 63, 0.08)` — 카운트 상자, 고민 카드
- `--shadow-md`: `0 8px 24px rgba(90, 70, 63, 0.10)` — 제품 카드, 안내 카드
- `--shadow-btn`: `0 4px 12px rgba(132, 86, 76, 0.25)` — 기본 버튼

---

## 4. 레이아웃 (PRD 섹션 순서 그대로)

메뉴·헤더 막대는 두지 않는다(PRD 4-1).

### 4-1. 첫 화면 (img3)

**데스크톱 (≥ 960px)**
- 2열: 왼쪽 글 7열 / 오른쪽 이미지 5열, 세로 가운데 정렬. 위 여백 64px, 아래 96px.
- 왼쪽 위에서 아래로:
  1. 브랜드명 글자 `마이핏AI` (small, 700, rose-700) — 아래 32px
  2. 제목 **체험단 20명 모집** (display)
  3. 부제 **설문 2분, 내 몸에 맞는 세미보정 한 벌** (subtitle, 위 16px)
  4. 보조 문구 (body, brown-muted, 최대 560px, 위 16px) — PRD 5-1 '보조 문구 방향' 내용
  5. 큰 카운트다운 (위 32px): D-○ 배지 → 상자 4개
  6. 마감일 줄 `2026년 12월 25일(금) 23:59 (한국 시간)` (small, brown-muted, 위 12px)
  7. 버튼 **체험단 신청하기** (위 32px) + 바로 아래 '준비 중' 안내 자리
- 오른쪽 이미지: 비율 4:5, `object-fit: cover; object-position: 50% 55%`, 모서리 32px, 최대 높이 640px.

**모바일 (390px)**
- 1열. 위 여백 40px. 순서: 브랜드명 → 제목 → 부제 → 보조 문구 → 큰 카운트다운 → 마감일 줄 → 버튼(폭 100%) → 준비 중 안내 자리 → 이미지.
- 글·카운트·버튼이 이미지보다 먼저 나와서 첫 화면 안에 모집 사실과 버튼이 보이게 한다.
- 이미지: 폭 100%, 비율 4:3, `object-position: 50% 60%`, 모서리 24px, 위 32px.

### 4-2. 체험할 제품 2종 (img1, img4)

**데스크톱**
- 머리말 가운데 정렬: 제목(h2) "체험할 제품 2종" + 보조 문구(subtitle, brown-muted) "설문 결과에 맞는 제품을 보내 드려요".
- 카드 2개 가로 배치(각 6열), 간격 24px, 높이 같게.

**모바일**
- 머리말 왼쪽 정렬. 카드 2개 세로로 쌓기, 간격 24px.

### 4-3. 이런 고민 있으세요 (img6 크롭)

**데스크톱**
- 머리말(h2 "이런 고민 있으세요") 왼쪽 정렬.
- 아래 2열: 왼쪽 이미지 4열 / 오른쪽 고민 카드 3개 8열(세로로 쌓기, 간격 16px). 이미지는 오른쪽 카드 묶음과 위쪽 맞춤.
- 이미지: 비율 4:3, 모서리 32px. 캡션 없음.

**모바일**
- 제목 → 이미지(폭 100%, 최대 높이 240px, 비율 4:3 유지, 가운데) → 카드 3개 세로, 간격 12px.
- PRD대로 이미지는 '보조'이므로 카드보다 크게 강조하지 않는다.

### 4-4. 내 몸에 맞는 제품은 이렇게 정해요

**데스크톱**
- 머리말 가운데: 제목(h2).
- 3단계 그림을 가로 3칸(각 4열)으로, 칸 사이에 오른쪽 화살표(rose, 24px).
- 아래 보조 문구 가운데(body, brown-muted): "사진은 필요 없어요. 체험 제품도 이 방식으로 정해져요."

**모바일**
- 3단계를 세로로 쌓고, 칸 사이에 아래쪽 화살표(rose, 20px, 위아래 8px).
- 1단계의 설문 문항 칩 5개는 줄바꿈(`flex-wrap`).

### 4-5. 체험단 안내

**데스크톱**
- 머리말 가운데: 제목(h2) "체험단 안내".
- 안내 카드 1개(최대 880px, surface, 모서리 24px, 그림자 md, 안쪽 48px):
  1. 맨 위: D-○ 배지 + 작은 카운트 (한 줄)
  2. 정보 목록(2열 표 형태, 왼쪽 항목명 160px / 오른쪽 내용, 행마다 아래 구분선 `--line`):
     모집 인원 · 신청 마감 · 체험 제품 · 선정 발표일 · 발송일 · 후기 작성 조건
     - 값이 "추후 안내 예정"이면 brown-muted.
  3. 진행 순서 4단계(가로 4칸, 아래 4-6 컴포넌트 참고), 위 40px
  4. 버튼 **체험단 신청하기** 가운데, 위 40px + 준비 중 안내 자리

**모바일**
- 카드 안쪽 20px. 정보 목록은 항목명 위 / 내용 아래로 세로 쌓기(항목명 small brown-muted, 내용 body brown).
- 진행 순서 세로 4단계. 버튼 폭 100%.

### 4-6. 자주 묻는 질문

- 데스크톱·모바일 동일: 제목(h2) 가운데(모바일 왼쪽), 아래 아코디언 3개, 최대 720px 가운데.
- 문항 순서: 제왕절개 → 사이즈 → 착용 시작 시기 (PRD 순서).

### 4-7. 꼬리말

- brown 배경, cream 글자, 가운데 정렬, 위아래 40px. 내용 `마이핏AI · © 2026` 한 줄.

---

## 5. 공통 컴포넌트

### 5-1. 버튼 '체험단 신청하기'

| 상태 | 배경 | 글자 | 기타 |
|---|---|---|---|
| 기본 | rose-600 `#9A665B` | white (4.7:1) | 그림자 btn |
| 마우스 올림 | rose-700 `#84564C` | white (6.2:1) | 그림자 btn, 전환 150ms |
| 누름(`:active`) | rose-700 | white | `transform: translateY(1px)`, 그림자 없음 |
| 키보드 포커스 | 기본과 같음 | | 포커스 테두리(1-2) |
| 비활성(마감 후) | line `#E6DCD4` | brown-muted `#6E5A52` (4.8:1) | 글자 **"모집 마감"**으로 바꿈, `disabled` 속성, 그림자 없음, `cursor: not-allowed`, 마우스 올림·누름 효과 없음 |

- 크기: 높이 56px(모바일 52px), 좌우 안쪽 40px, 모서리 pill. 모바일에서는 폭 100%, 데스크톱은 내용 폭(최소 240px).
- `<button type="button">` 사용. 페이지 이동 없음.
- 두 버튼(1번·5번 섹션)은 같은 상태를 함께 바꾼다.

### 5-2. '준비 중' 안내 — **인라인 방식으로 확정** (모달 쓰지 않음)

- 이유: 포커스 가두기·닫기 버튼이 필요 없고, 390px에서 화면을 가리지 않음.
- 위치: 누른 버튼 **바로 아래**(위 12px). 누른 버튼 쪽에만 보인다.
- 문구: "신청 접수를 준비하고 있어요. 곧 열립니다." (PRD 1)
- 모양: rose-100 배경, brown 글자(6.9:1), small 크기, 안쪽 12px 16px, 모서리 12px, 왼쪽에 정보 아이콘(원 안 i, 18px, rose-700). 데스크톱에서는 버튼과 같은 정렬(1번 왼쪽 / 5번 가운데).
- 처음에는 숨김(`hidden`). 누르면 보임, 자동으로 사라지지 않음. 다시 눌러도 그대로.
- 접근성: 안내 영역에 `role="status"`(`aria-live="polite"`)를 미리 두고 내용을 넣는다.
- 나타날 때 200ms 서서히 보임(움직임 줄이기 설정이면 효과 없음).
- 마감 상태가 되면 안내를 숨긴다.

### 5-3. D-○ 배지

- 모양: rose-600 배경 + white 글자(4.7:1), badge 크기, 안쪽 6px 14px, 모서리 pill, 높이 32px.
- 상태별 글자 (PRD 4-2)

| 상태 | 1번 섹션(큰 카운트 위) | 2번 제품 카드 | 5번 안내 |
|---|---|---|---|
| 진행 중 | `D-23` | `신청 마감 D-23` | `D-23` |
| 당일 | `D-Day · 오늘 마감` | `신청 마감 D-Day · 오늘 마감` | `D-Day · 오늘 마감` |
| 마감 | `모집 마감` | `모집 마감` | `모집 마감` |

  (숫자 23은 표시 예시. 실제 값은 계산 결과.)
- 마감 상태 배지: line 배경 + brown-muted 글자(4.8:1).

### 5-4. 큰 카운트다운 (1번 섹션)

- 구조: 배지(5-3) → 아래 12px → 상자 줄.
- 상자 4개: **일 · 시간 · 분 · 초**. 각 상자 안에 숫자(count-num) 위, 단위(count-unit, brown-muted) 아래.
  - 숫자는 두 자리로 맞춤(`08`). 일은 그대로(`23`).
- 상자: surface 배경, 테두리 1px rose, 모서리 12px, 그림자 sm.
  - 데스크톱: 상자 폭 112px, 높이 120px, 간격 16px.
  - 모바일 390: 4개 한 줄, 간격 8px, 상자 폭 `(100% - 24px) / 4` (약 80px), 높이 88px.
  - 360px 미만: 2×2로 줄바꿈.
- 당일 상태: 일 상자를 숨기고 시·분·초 3개만(PRD). 
- 마감 상태: 모든 숫자 `00`에서 멈춤, 상자 테두리 line, 숫자 brown-muted.
- 숫자 넘김 효과
  - 숫자가 바뀐 상자에만 적용(초는 매초, 나머지는 바뀔 때만).
  - 새 숫자가 위에서 아래로 내려오며 나타남: `translateY(-40%) → 0`, `opacity 0 → 1`, 300ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`. 숫자 칸은 `overflow: hidden`.
  - `@media (prefers-reduced-motion: reduce)`: 효과 없이 숫자만 바뀜.
- 접근성
  - 매초 바뀌는 숫자는 화면 읽기 프로그램이 읽지 않게 `aria-hidden="true"`.
  - 대신 화면에 안 보이는 문장 하나(예: "마감까지 23일 8시간 14분 남음")를 두고 **분 단위로만** 갱신, `aria-live="off"`.
  - 상태가 '마감'으로 바뀌는 순간에만 `role="status"` 영역에 "모집 마감"을 넣어 알린다.

### 5-5. 작은 카운트 (2번 제품 카드, 5번 안내)

- 배지 오른쪽(공간 부족 시 아래 줄)에 글자로: `23일 08시간 14분 52초` (count-small, brown, tabular-nums). 당일은 `08시간 14분 52초`, 마감은 `0시간 0분 0초`에서 멈춤 — 형식은 PRD 4-2 표시 예를 따른다.
- 넘김 효과 없음. 화면 읽기 처리는 5-4와 같음(숫자 `aria-hidden`).

### 5-6. 제품 카드

- surface 배경, 모서리 24px, 그림자 md, `overflow: hidden`.
- 위에서 아래로:
  1. 배지 줄(안쪽 20px): `신청 마감 D-○` 배지 + 작은 카운트
  2. 이미지: 폭 100%, 비율 4:5, `object-fit: cover; object-position: 50% 50%`
  3. 본문(안쪽 32px / 모바일 20px): 제품명(h3) → 설명(body, brown-muted, 위 8px)
     - 카드 1: **하이웨스트 세미보정 팬티** / 데일리 착용, 약~중 압박
     - 카드 2: **산후 벨리밴드형 보정밴드** / 외출 시 집중 케어, 압박 조절 가능
- 가격·버튼 없음. 카드 자체는 눌리지 않음(마우스 올림 효과 없음).

### 5-7. 고민 카드

- surface 배경, 모서리 24px, 그림자 sm, 왼쪽 강조선 4px rose(장식).
- 안쪽 24px 28px(모바일 20px). 문구 body 크기, 굵기 500, brown.
- 문구 앞에 따옴표 모양 장식(rose, 24px, `aria-hidden`). 번호·숫자 장식은 쓰지 않음.
- 문구는 PRD 3장 3개 그대로, 순서 그대로.

### 5-8. 3단계 그림 (4번 섹션)

- 각 칸: 가운데 정렬, 배경 없음(섹션 surface 위).
  1. 아이콘 원: 지름 80px(모바일 64px), rose-100 배경, 가운데 아이콘 36px(모바일 30px), 선 아이콘 rose-700, 선 굵기 2px. → **이미지 자리**: 인라인 SVG 선 아이콘으로 구현 담당이 그린다(1단계 설문지, 2단계 줄자, 3단계 체크 표시 권장). 외부 아이콘 파일 없음.
  2. 단계 표시: `1단계` / `2단계` / `3단계` (small, 700, rose-700), 위 16px
  3. 단계 제목(h3), 위 4px: **설문 5문항** / **허리·골반 치수** / **제품·사이즈·압박 강도 추천**
  4. 1단계 아래에만 설문 문항 칩 5개(위 12px): 출산 후 경과 · 분만 유형 · 신경 쓰이는 부위 · 평소 하의 사이즈 · 선호 압박 강도
     - 칩: rose-100 배경, brown 글자, small, 안쪽 6px 12px, 모서리 8px, 간격 8px, 줄바꿈 허용.
- 칸 사이 화살표는 장식(`aria-hidden`). 목록 의미를 위해 `<ol>` 사용.

### 5-9. 진행 순서 4단계 (5번 섹션)

- 신청 → 선정 → 제품 발송 → 체험·의견 나누기
- 데스크톱: 가로 4칸, 각 칸 위에 원(지름 40px, 테두리 2px rose, 안에 순서 숫자 1~4 brown 700) + 아래 단계명(small 700). 원 사이를 2px rose 선으로 잇는다.
- 모바일: 세로 목록. 왼쪽 원(36px) + 오른쪽 단계명, 원 사이 세로 2px rose 선, 단계 간격 16px.
- `<ol>` 사용. 순서 숫자는 단계 순번이며 성과 숫자가 아님.

### 5-10. FAQ 아코디언

- 항목마다: 위 경계 1px `--line`(마지막 항목은 아래도).
- 질문 줄: `<button aria-expanded="false" aria-controls="…">` 폭 100%, 최소 높이 64px(모바일 56px), 안쪽 20px 4px, 왼쪽 `Q.` (rose-700, 700) + 질문(h3), 오른쪽 +/− 아이콘(20px, rose-700).
- 답 영역: 안쪽 0 4px 24px 28px, `A.` + 답(body, brown). "추후 안내 예정"은 brown-muted.
- 처음엔 모두 닫힘. 여러 개 동시에 열 수 있음.
- 열고 닫는 효과: 높이 전환 250ms + 아이콘 회전. 움직임 줄이기 설정이면 즉시 열고 닫음.
- 문구는 PRD 5-6 그대로, 덧붙이지 않음.

### 5-11. 꼬리말

- brown 배경, cream 글자(7.8:1), footer 크기, 가운데, 위아래 40px.
- `마이핏AI · © 2026`

### 5-12. 헤더·메뉴·폼

- 헤더 막대·메뉴: 없음(PRD 4-1). 브랜드명은 1번 섹션 맨 위 글자와 꼬리말에만 쓴다.
- 폼 요소: 이번 단계 없음(신청 저장은 다음 단계).

---

## 6. 모바일(390px) 기준

- 중단점(모바일 먼저 작성): 기본 = 모바일, `min-width: 640px` = 중간, `min-width: 960px` = 데스크톱 2열 배치. 추가로 `max-width: 359px`에서 카운트 상자 2×2.
- 390px에서 콘텐츠 폭 = 390 − 20×2 = **350px**.
- 가로 스크롤 방지 규칙
  - `img, svg, picture { max-width: 100%; height: auto; display: block; }`
  - 고정 폭(px) 요소는 350px을 넘지 않게. 카운트 상자는 % 또는 grid `repeat(4, 1fr)`로.
  - 긴 한글 문장은 `word-break: keep-all`, 긴 영문·숫자는 `overflow-wrap: break-word`.
  - 그림자·화살표 등 장식이 화면 밖으로 나가지 않게 한다. `overflow-x: hidden`으로 가리는 방식은 쓰지 않는다(원인을 고친다).
  - `<meta name="viewport" content="width=device-width, initial-scale=1">`
- 글자 크기: 2장 표의 모바일 값. 본문 최소 16px.
- 줄바꿈: 제목 "체험단 20명 모집"은 36px에서 한 줄에 들어가야 함. 부제는 두 줄까지 허용. 작은 카운트는 배지 옆에 안 들어가면 아래 줄로.
- 터치 영역 최소 **48×48px**: 버튼(52px 높이), FAQ 질문 줄(56px), 그 밖에 누르는 요소 없음.
- 확인할 화면 폭: 390px(기준), 360px, 1280px.

---

## 7. 이미지

### 7-1. 웹용 사본 만들기

- 원본 `assets/original/`은 그대로 둔다. 사본만 `site/images/`에 저장.
- 형식: **WebP 품질 80** + 대체 **JPG 품질 82(점진적)**, 메타데이터 제거. `<picture>`로 WebP 먼저, JPG 대체.
- 긴 변 1200px 이하, 확대 금지. 목표 파일 크기: 한 장 250KB 이하(WebP).
- `<img>`에 `width`·`height`를 실제 값으로 적어 레이아웃 흔들림 방지.
- 첫 화면 이미지만 `loading="eager" fetchpriority="high"`, 나머지는 `loading="lazy"`.

| 원본 | 처리 | 결과 파일 | 결과 크기 | 섹션 표시 비율 | object-fit / position |
|---|---|---|---|---|---|
| img3 (1120×1848) | 크기만 줄임 | `site/images/hero.webp`, `hero.jpg` | 727×1200 | 데스크톱 4:5 / 모바일 4:3 | cover / 50% 55% (모바일 50% 60%) |
| img1 (1164×1848) | 크기만 줄임 | `site/images/product-panty.webp`, `.jpg` | 756×1200 | 4:5 | cover / 50% 50% |
| img4 (1320×1836) | 크기만 줄임 | `site/images/product-band.webp`, `.jpg` | 863×1200 | 4:5 | cover / 50% 50% |
| img6 (726×1836) | **크롭 후** 저장(축소 없음) | `site/images/worry-mood.webp`, `.jpg` | 726×544 | 4:3 | cover / 50% 50% |
| img2, img5 | 사용 안 함 | — | — | — | — |

### 7-2. img6 크롭 영역 (원본 직접 확인)

원본을 열어 확인한 위치(원본 픽셀, 위에서부터, 높이 1836 기준):

| 부위 | 대략 세로 위치 |
|---|---|
| 입술 | y ≈ 90–120 |
| 턱 끝 | y ≈ 180 |
| 어깨선 | y ≈ 330 |
| 머그 윗면 ~ 머그 든 손 | y ≈ 370–620 |
| 가슴선(탑 가슴 부분) | y ≈ 600–700 |
| **흰 탑 아래단** | **y ≈ 810** |
| **분홍 밴드 시작(배 착용 부위)** | **y ≈ 830** (밴드는 y ≈ 830–1210) |

- **크롭: x = 0, y = 150, 폭 726, 높이 544** (비율 4:3, 아래 끝 y = 694)
  - ImageMagick 표기: `726x544+0+150`
  - 비율로: 위 8.2% ~ 아래 37.8% 구간, 좌우 전체
- 들어가는 것: 턱 아래 ~ 목·어깨, 머그를 든 두 손, 카디건, 가슴선 높이까지
- 들어가면 안 되는 것: 입술·눈(얼굴 위쪽), **흰 탑 아래단·분홍 밴드·배 전체**. 아래 끝(694)과 밴드 시작(≈830) 사이에 100px 이상 여유를 둔다.
- 저장 후 확인: 결과 이미지 아래쪽 가장자리에 분홍 밴드 색이나 둥근 배 윤곽이 전혀 보이지 않아야 한다. 보이면 아래 끝을 위로 올리고(높이 줄임) 비율은 4:3을 유지한다(예: 726×544를 그대로 두고 y를 줄이는 대신, 폭을 줄여 x 중심 맞춤).
- 대체 텍스트: `따뜻한 차를 들고 편안히 쉬는 여성`. 캡션 없음.

### 7-3. 대체 텍스트 (임신·출산 단정 금지, 효과 표현 금지)

| 파일 | alt |
|---|---|
| hero | 침구 위에 놓인 하이웨스트 세미보정 팬티 |
| product-panty | 하이웨스트 세미보정 팬티 |
| product-band | 벨크로 2단으로 여미는 벨리밴드형 보정밴드 |
| worry-mood | 따뜻한 차를 들고 편안히 쉬는 여성 |

### 7-4. 이미지 자리 (원본 없는 그림)

- 4번 섹션 3단계 아이콘: 80×80px 원(모바일 64px) 안 36px 인라인 SVG. 5-8 참고.

---

## 8. 움직임 정리

| 대상 | 효과 | 시간 | 움직임 줄이기 설정 시 |
|---|---|---|---|
| 큰 카운트 숫자 | 위에서 내려오며 나타남 | 300ms | 효과 없음 |
| 버튼 | 색 전환, 누름 1px | 150ms | 색 전환만 |
| 준비 중 안내 | 서서히 보임 | 200ms | 즉시 |
| FAQ | 높이 전환, 아이콘 회전 | 250ms | 즉시 |

- 페이지 스크롤에 따른 등장 효과는 쓰지 않는다.

---

# 디자인 명세 v2 — 내 사이즈 찾기 퀴즈

- 근거: `docs/prd.md` v2 장(승인됨, approvals #2), `docs/design-system.md`, `site/css/tokens.css`
- 작성: 2026-12-08. 위 0~8장은 바꾸지 않았다.
- 규칙: 색·글꼴·간격·모서리·그림자는 `tokens.css` 변수 이름만 쓴다. 새 값 없음. 토큰에 없는 값은 '없음 → 가장 가까운 기존 토큰'으로 적었다(마지막 '남은 문제' 참고). **정한 것**은 질문 없이 가장 안전한 쪽으로 정한 항목이다.
- 대비 계산값은 위 1-2장과 design-system 3장의 값을 그대로 썼다(같은 색 조합).

## V2-1. 파일 구조와 연결 순서

```
site/quiz.html          퀴즈 페이지 (모든 화면 마크업, 처음엔 시작 화면만 보임)
site/css/quiz.css       퀴즈 전용 (tokens.css 변수만)
site/css/quiz-entry.css 랜딩의 '내 사이즈 찾기' 버튼 2개 전용
site/js/quiz-rules.js   규칙 전용(화면 코드 없음)
site/js/quiz.js         화면 전환·입력·결과 표시
```

**quiz.html `<head>`**: 글꼴 CDN → `css/tokens.css` → `css/quiz.css` (이 둘뿐. base·main·sub CSS 연결 금지)

**quiz.html 끝**, 모두 `defer`, 경로는 모두 상대, `type="module"` 금지:
`js/countdown.js` → `js/main.js` → `js/quiz-rules.js` → `js/quiz.js`

- `quiz-rules.js`는 countdown.js와 같은 방식으로 내보낸다: 브라우저 `window.MyfitQuizRules`, Node `module.exports`에 같은 객체. DOM을 쓰지 않는다.
- `quiz.js`는 `window.MyfitQuizRules`가 없으면 시작 화면에 오류 대신 아무것도 바꾸지 않고 콘솔 경고만 남긴다.
- `main.js`는 그대로. 퀴즈 페이지에는 카운트 요소가 없어 카운트는 건너뛰고, 신청 버튼 동작·마감 후 비활성만 한다.

**index.html 변경 방법(이것만)**: `<head>`의 CSS 순서를 `글꼴 CDN → css/tokens.css → css/base.css → css/main-sections.css → css/sub-sections.css → css/quiz-entry.css`로 한다. tokens.css를 기존 CSS **앞**에 넣으면 겹치는 이름(`--space-*`, `--radius-pill`, `--focus-ring`)은 base.css 값이 이긴다(값이 같음). 그 밖에는 버튼 2개만 추가한다.

## V2-2. 화면별 레이아웃

### 공통 (390px 먼저)

- 바탕 `--color-bg-page`, 글자 `--color-text`, 글꼴 `--font-family-base`, 줄바꿈 `keep-all`.
- 좌우 여백 `--space-gutter`(20px), 가운데 최대 폭 `--size-text-max`(720px). 위 여백 `--space-4`, 아래 `--space-6`.
- 맨 위: `← 체험단 페이지` 링크(`index.html`). 글자 `--font-size-small`, `--color-brand-strong`(5.43:1), 누르는 높이 52px(아래 V2-4).
- 각 화면은 세로 flex, 높이 최소 화면 높이(`min-height: 100vh`, 지원하면 `100dvh`). **다음·결과 보기 같은 주 버튼 묶음은 맨 아래**(`margin-top: auto`, 위 `--space-6`). 고정(fixed) 하단 막대는 쓰지 않는다 — 키보드가 올라올 때 입력 칸을 가리기 때문(정한 것).
- 화면 하나만 보인다. 나머지는 `hidden`.

### 시작(소개) 화면 `data-screen="start"`

위에서 아래로: 브랜드명 `마이핏AI`(small, 700, `--color-brand-strong`) → 제목 h1 `내 사이즈 찾기`(h2 크기 `--font-size-h2`, 700) → 보조 문구(subtitle 크기, `--color-text-muted`) → 칩 줄(`--color-bg-tint` 칩 3개: 설문 5문항 · 치수 2개 · 사진 필요 없음) → 맨 아래 `시작하기` 버튼(기본 버튼, 폭 100%). 진행 표시 없음.

### 설문 한 문항 화면 `data-screen="question"` (Q1~Q5 같은 틀 재사용)

1. 진행 줄: 왼쪽 `1 / 6`(small, 700, tabular-nums), 아래 막대(V2-3).
2. 문항 제목 h1(h2 크기, 700, 위 `--space-5`).
3. 보기 목록(위 `--space-5`): 보기 버튼 세로 쌓기, 사이 `--space-3`.
4. 건너뛰기 안내 상자 자리(`hidden`, 위 `--space-4`).
5. 맨 아래 묶음: 모바일은 `다음` 버튼 폭 100%, 그 아래 `이전` 보조 버튼 폭 100%(사이 `--space-3`). 엄지가 닿는 아래쪽에 가장 중요한 `다음`이 먼저 오도록 `다음`이 위, `이전`이 아래(정한 것). Q1은 `이전` 숨김.

### 치수 입력 화면 `data-screen="measure"` (6/6)

진행 줄 → 제목 h1 → 칸 2개(허리, 골반) 세로, 사이 `--space-5`. 칸 하나: 라벨(body, 700) → 힌트 줄(small, `--color-text-muted`: `50~120cm`) → 입력 칸 + 오른쪽 단위 `cm` 글자 → 오류 안내 상자(칸 바로 아래, 위 `--space-3`, `hidden`). 맨 아래: `결과 보기` 버튼(폭 100%) 위, `이전` 아래. 오류가 있어도 두 버튼은 계속 누를 수 있다.

### 결과 화면 `data-screen="result"`

1. 제목 h1 `추천 결과`.
2. 결과 카드(V2-3): 제품 이름 → 사이즈·압박 강도 두 칸 나란히(390px에서도 2칸) → 추천 이유 한 줄.
3. 안내 문구 0~2개(안내 상자 모양, 카드 아래 `--space-4`). 없으면 영역 통째로 숨김.
4. 맨 아래 `.apply` 묶음: `체험단 신청하기`(기본 버튼) → 바로 아래 준비 중 안내 → 위 `--space-3`에 `다시 하기`(보조 버튼). 신청 버튼은 `data-apply-btn`, 안내는 같은 부모의 `data-apply-notice`(`main.js` 계약).

### 건너뛰기·범위 밖 안내 상자

기존 '준비 중' 안내 모양 그대로(design-system 2-1): 배경 `--color-bg-tint`, 글자 `--color-text`(6.9:1), `--font-size-small` 500, 안쪽 `--space-3` `--space-4`, 모서리 `--radius-box`, 왼쪽 원 안 `i`(`--color-brand-strong`, `--radius-round`). 오류용 빨간색은 만들지 않는다. 오류 입력 칸은 안내 상자와 짝으로 테두리가 굵어져 색만으로 구분하지 않는다(V2-3).

### 데스크톱 (≥ 960px)

- 같은 1열 흐름 유지(퀴즈는 한 화면 한 일). 콘텐츠 폭 `--size-text-max` 가운데, 화면 위 여백 `--space-7`.
- 제목은 `--font-size-h2` 36px. 보기 버튼은 폭 100% 유지(좁은 칸에서 읽기 쉬움).
- 주 버튼 묶음은 가로 나란히: `이전`(왼쪽, 보조) / `다음`(오른쪽, 기본), 각 최소 폭 240px. 결과 화면은 `체험단 신청하기`와 `다시 하기`를 가로로. 화면 높이를 억지로 채우지 않는다(`min-height` 해제, 위 `--space-6`).
- 결과 카드는 안쪽 `--space-6`(모바일 `--space-5`).

## V2-3. 컴포넌트

### 버튼 (`.quiz-btn`)

- 기본형 `.quiz-btn--primary`는 기존 `.btn--primary`와 같은 모양을 tokens만으로 다시 정의: 높이 최소 52px(≥640px 56px), 폭 100%(≥640px 내용 폭, 최소 240px), 좌우 안쪽 `--space-7`에 가깝게 40px 필요 → **없음 → `--space-7`(48px)**(40px 토큰 없음; 390px 폭에서 글자 잘림 없음), 모서리 `--radius-pill`, 글자 `--font-size-button` 700.
- 보조형 `.quiz-btn--secondary`: 배경 투명, 글자 `--color-brand-strong`(cream 위 5.43:1), 테두리 `--color-brand-strong`, 그림자 없음.

| 상태 | 기본형 | 보조형 |
|---|---|---|
| 기본 | 배경 `--color-brand`, 글자 `--color-text-on-brand`(4.75:1), `--shadow-button` | 위와 같음 |
| 올림 | 배경 `--color-brand-strong`(6.15:1) | 배경 `--color-bg-tint`, 글자 `--color-brand-strong`(4.8:1) |
| 눌림 | 올림과 같음 + 그림자 없음 + 아래 1px | 올림과 같음 + 아래 1px |
| 포커스 | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | 같음 |
| 비활성 | 배경 `--color-state-disabled-bg`, 글자 `--color-state-disabled-text`(4.79:1), 그림자·올림·눌림 없음, `cursor: not-allowed` | 같음 |

- 신청 버튼은 마감 후 `main.js`가 `disabled`와 글자 `모집 마감`으로 바꾼다. 위 비활성 모양이 `.quiz-btn:disabled`에 있어야 한다.

### 보기 버튼 (`.quiz-option`)

폭 100%, 높이 최소 56px, 안쪽 `--space-3` `--space-4`, 모서리 `--radius-box`, 글자 `--font-size-body` 500, 왼쪽 정렬, 테두리 2px(= 기존 아이콘 테두리 굵기). 오른쪽에 선택 표시 원(체크, 선택일 때만 보임)으로 색 외 표시를 더한다.

| 상태 | 배경 | 글자 | 테두리 | 기타 |
|---|---|---|---|---|
| 기본 | `--color-bg-surface` | `--color-text` (8.6:1) | `--color-brand-accent` | 장식 테두리(글자 아님) |
| 올림 | `--color-bg-tint` | `--color-text` (6.9:1) | `--color-brand-accent` | 마우스 있는 기기만 |
| 눌림 | `--color-bg-tint` | `--color-text` | `--color-brand-strong` | 아래 1px |
| 선택 `.is-selected` | `--color-bg-tint` | `--color-text` (6.9:1) | `--color-brand-strong` | 글자 700, 체크 표시, `aria-pressed="true"` |
| 포커스 | 현재 상태 그대로 | | | `outline: var(--focus-ring)`, 간격 `--focus-offset` |
| 비활성 | `--color-state-disabled-bg` | `--color-state-disabled-text` (4.79:1) | 없음 | 쓰는 일은 거의 없음(일관성용) |

보기 사이 간격 `--space-3`(12px). 보기가 2~3개인 문항(Q2·Q3·Q4·Q5)도 같은 세로 쌓기(정한 것).

### 진행 바 (`.quiz-progress`)

바탕 줄 `--color-line`, 채움 `--color-brand`, 높이 `--space-2`(8px), 모서리 `--radius-pill`. 채움 폭 = `calc(var(--quiz-progress) * 1%)`, JS가 `--quiz-progress`(예: 16.67 등 6단계의 몫)를 설정. 채움/바탕 대비 약 3.2:1(글자가 아니므로 3:1 이상). 같은 줄의 `1 / 6` 글자가 정보를 전달하므로 색에만 의존하지 않는다.

### 숫자 입력 칸 (`.quiz-input`)

높이 최소 56px, 폭 100%(단위 `cm`은 칸 안 오른쪽 정렬 또는 옆, 390px에서 한 줄), 안쪽 `--space-3` `--space-4`, 배경 `--color-bg-surface`, 글자 `--font-size-body` 이상(모바일 16px, 자동 확대 방지), `--color-text`, 모서리 `--radius-box`, 테두리 2px `--color-brand-strong`(cream 위 5.43:1, 칸 경계가 3:1 이상).

| 상태 | 모양 |
|---|---|
| 기본 | 위와 같음 |
| 포커스 | 테두리 그대로 + `outline: var(--focus-ring)`, 간격 `--focus-offset` |
| 오류 `.is-invalid` `aria-invalid="true"` | 테두리 두께 3px(= 포커스 굵기 값), 바로 아래 안내 상자 표시 |
| 비활성 | 쓰지 않음 |

### 결과 카드 (`.quiz-result`)

배경 `--color-bg-surface`, 모서리 `--radius-card`, 그림자 `--shadow-card`, 안쪽 `--space-5`(≥960px `--space-6`).
- 제품 이름: `--font-size-h2` 700, `--color-text`(8.6:1). 윗줄에 `제품`(small, `--color-text-muted` 6.3:1).
- 사이즈·압박 강도: 두 칸(`--space-4` 간격), 칸마다 라벨(small, muted) + 값(`--font-size-display`가 아닌 `--font-size-h2` 700, `--color-brand-strong`; surface 위 약 6.1:1). 값 칸 배경 `--color-bg-tint`, 모서리 `--radius-box`, 안쪽 `--space-4`.
- 추천 이유 한 줄: `--font-size-body`, `--color-text-muted`, 위 `--space-4`, 긴 문장은 줄바꿈 허용.
- 구분선 `--color-line` 1px(제품 / 사이즈·강도 / 이유 사이).

### 안내 상자 (`.quiz-notice`)

위 '건너뛰기·범위 밖 안내 상자'와 같음. 결과 화면의 안내 문구 항목도 같은 모양(항목마다 상자 하나, 사이 `--space-3`).

## V2-4. 한 손 조작 (390px)

- 누르는 영역: 보기·버튼·입력 칸 높이 52px 이상(버튼 52, 보기·입력 56). 위쪽 링크는 높이 52px(위아래 안쪽으로 맞춤). 44px 이상 권장을 모두 넘긴다.
- 주 버튼(`다음`·`결과 보기`·`체험단 신청하기`)은 화면 맨 아래 묶음. 모바일에서 `다음`/`결과 보기`/`체험단 신청하기`가 보조 버튼보다 위(엄지가 먼저 닿는 쪽).
- 간격: 보기 사이 `--space-3`, 버튼 사이 `--space-3`, 입력 칸 묶음 사이 `--space-5`. 가까운 두 누르는 요소 사이 최소 12px.
- 키보드: 입력 칸에 `scroll-margin-block`(`--space-8`)을 주고, 포커스가 오면 `scrollIntoView({block:'center'})`로 가운데로 올린다. 화면 아래 고정 요소 없음. `meta viewport`는 기존 것 그대로(`width=device-width, initial-scale=1`).
- 입력: `type="text" inputmode="decimal" autocomplete="off"`(소수 입력, 숫자 키패드). `type="number"`는 쓰지 않는다(스크롤·쉼표 입력 문제, 정한 것). 쉼표를 점으로 바꿔 읽는 것은 구현 담당이 정한다(규칙 파일이 아니라 `quiz.js`).
- 가로 스크롤 금지: 모든 요소 `min-width: 0`, 폭 100% 이하, 장식이 밖으로 나가지 않게. `overflow-x: hidden`으로 가리지 않는다. 글자 잘림 금지: 보기·제품 이름은 줄바꿈 허용(`keep-all`, `overflow-wrap: break-word`).

## V2-5. 접근성

- 한 화면에 문항 하나. 화면 전환마다 새 화면의 h1(`tabindex="-1"`, `data-title`)으로 `focus()` 후 스크롤은 맨 위로. h1의 포커스 표시는 `outline: none`(프로그램으로 옮긴 포커스, 눈에 띄는 표시 불필요).
- 진행 표시: 보이는 `1 / 6`은 `aria-hidden="true"`, 읽기용 `visually-hidden` 문구 `6단계 중 1단계`를 따로 둔다. 막대는 `role="progressbar"` `aria-valuemin="1"` `aria-valuemax="6"` `aria-valuenow` + `aria-valuetext="6단계 중 1단계"`, 또는 `aria-hidden`(구현 담당 선택, 둘 중 하나만 — 정한 것: 막대는 `aria-hidden`, 읽기 문구만 사용).
- 보기 묶음: `<div role="group" aria-labelledby="제목 id">`, 보기는 `<button type="button" aria-pressed>`. 한 번에 하나만 `aria-pressed="true"`.
- 오류·건너뛰기 안내: `role="status"` + `aria-live="polite"`인 영역을 **미리 DOM에 두고** 내용을 넣는다. 입력 오류는 칸의 `aria-describedby`가 안내 id를 가리키고 `aria-invalid="true"`. 첫 오류 칸으로 `focus()`.
- 키보드: 모든 누르는 요소는 Tab으로 이동, 보기 버튼은 Space·Enter. 포커스 표시는 `outline: var(--focus-ring); outline-offset: var(--focus-offset)`(`:focus-visible`만).
- 색만으로 전달하지 않음: 선택은 체크 표시와 굵은 글자, 오류는 안내 글과 굵은 테두리.

## V2-6. 움직임

- 화면 전환: 새 화면이 `opacity 0 → 1`로 나타남, 200ms, `ease-out`(기존 준비 중 안내와 같은 값). 이동·크기 효과 없음.
- 버튼·보기: 색 전환 150ms, 눌림 아래 1px(기존 버튼과 같음). 진행 바 채움 폭 전환 200ms.
- `@media (prefers-reduced-motion: reduce)`: 위 모든 전환·눌림 이동·페이드 없음(색 전환 150ms만 허용).
- 기존 카운트다운 효과(`.countdown__num.is-flip`, base.css)는 건드리지 않는다. quiz.css에 같은 이름을 쓰지 않는다.

## V2-7. 랜딩 버튼 2개 (`quiz-entry.css`)

클래스는 모두 `quiz-entry-` 접두어, 요소 선택자·`:root`·기존 클래스 이름 재정의 금지.

| 위치 | 클래스 | 모양 |
|---|---|---|
| 섹션 4, `.how__note` 바로 아래, 가운데 정렬 | `a.quiz-entry-btn.quiz-entry-btn--primary` | 링크형 버튼. 기본 버튼과 같은 색·크기(배경 `--color-brand`, 글자 `--color-text-on-brand`, 올림 `--color-brand-strong`, 알약, 높이 52px/56px, 모바일 폭 100%, ≥640px 최소 240px, `--shadow-button`). 글자 `내 사이즈 찾기`. 위 여백 `--space-5`. |
| 섹션 1, `.apply` 묶음 **밖**, 그 바로 아래 | `a.quiz-entry-btn.quiz-entry-btn--secondary` | 외곽선 보조: 배경 투명, 테두리 2px `--color-brand-strong`, 글자 `--color-brand-strong`(5.43:1), 그림자 없음. 올림 배경 `--color-bg-tint`. 위 여백 `--space-3`. 높이·폭은 위와 같음. ≥640px 왼쪽 정렬(`.apply--start`와 같게). |

- 주 버튼 `체험단 신청하기`가 더 눈에 띄도록 보조는 채움·그림자 없음.
- `a`는 `display: inline-flex`, `text-decoration: none`, 포커스 `outline: var(--focus-ring)`, 간격 `--focus-offset`. 두 링크 모두 `data-apply-btn` 없음.
- 주의점: ① `quiz-entry.css`는 맨 마지막에 연결하고 새 클래스만 정의 ② `.hero__text` 안에서 `.apply` 밖에 두어 `.apply`의 `margin-top: 32px`·가로 정렬에 영향 주지 않게 ③ 섹션 4는 `.how__note` 아래에 `div.quiz-entry`(가운데 정렬 상자) 하나로 감싸도 된다 ④ 기존 섹션 배경·글자 크기 변화 없는지 390·1280px에서 연결 전후를 비교.

## V2-8. 화면 문구 초안

보기 문구는 PRD B-1 그대로. 금지 표현(PRD G장 5번 목록)·가격·성과 숫자·후기 없음.

| 위치 | 문구 |
|---|---|
| 시작 제목 / 보조 | `내 사이즈 찾기` / `설문 5문항과 치수 2개면 돼요. 사진은 필요 없어요.` |
| 시작 버튼 | `시작하기` |
| 위쪽 링크 | `← 체험단 페이지` |
| Q1 제목 / 보기 | `출산 후 얼마나 지났나요?` / 6주 이내 · 6주~3개월 · 3~6개월 · 6~12개월 |
| Q2 제목 / 보기 | `분만 유형을 골라 주세요` / 자연분만 · 제왕절개 |
| Q3 제목 / 보기 | `가장 신경 쓰이는 부위는 어디인가요?` / 복부 · 골반 · 허리 |
| Q4 제목 / 보기 | `평소 하의 사이즈를 골라 주세요` / S · M · L |
| Q5 제목 / 보기 | `선호하는 압박 강도를 골라 주세요` / 약 · 중 · 강 |
| 문항 버튼 | `다음` / `이전` |
| 건너뛰기 안내 | `보기를 하나 골라 주세요` |
| 치수 제목 | `허리·골반 치수를 입력해 주세요` |
| 치수 라벨 / 힌트 | `허리 둘레 (cm)` · `50~120cm` / `골반 둘레 (cm)` · `70~130cm` |
| 치수 오류 (PRD E-3 그대로) | `허리 둘레는 50~120cm 사이로 다시 입력해 주세요` / `골반 둘레는 70~130cm 사이로 다시 입력해 주세요` / `숫자로 입력해 주세요` |
| 치수 버튼 | `결과 보기` / `이전` |
| 결과 제목 | `추천 결과` |
| 결과 라벨 | `제품` / `사이즈` / `압박 강도` |
| 결과 안내(PRD B장 그대로) | `치수를 다시 확인해 주세요` / `착용 시작 시기는 담당 의료진과 상의하세요` |
| 결과 버튼 | `체험단 신청하기`(안내: `신청 접수를 준비하고 있어요. 곧 열립니다.`, main.js가 넣음) / `다시 하기` |
| 읽기용 진행 | `6단계 중 N단계` |

추천 이유 한 줄은 `quiz.js`가 PRD I-3 방식으로 만든다. 템플릿(정한 것):
- 기본: `{분만 유형}·{부위} 고민·압박 '{선호 강도}' 선호에 맞췄어요` 뒤에 ` · 허리 {n}cm · 골반 {n}cm 기준`
- 강도가 줄어든 경우(`reasonInputs.capped`가 true): `{분만 유형}·{부위} 고민·압박 '{선호 강도}' 선호로 입력하셔서 압박 강도는 '약'으로 안내했어요` 뒤에 같은 치수 문구.

## V2-9. 클래스·data 속성 계약표

### 화면·공통

| 이름 | 쓰임 |
|---|---|
| `.quiz` + `[data-quiz]` | 퀴즈 전체 `<main>` |
| `.quiz-screen` + `[data-screen="start|question|measure|result"]` | 화면 영역. 보이는 것 하나만, 나머지 `hidden` |
| `.quiz-title[data-title]` `tabindex="-1"` | 화면 h1(전환 시 `focus()`) |
| `.quiz-back` | `<a href="index.html">← 체험단 페이지</a>` |
| `.quiz-progress`, `.quiz-progress__text[data-progress-text]`, `.quiz-progress__bar`, `.quiz-progress__fill`, `[data-progress-sr]` | 진행 줄, `1 / 6`, 막대, 채움(`--quiz-progress`), 읽기용 문구 |
| `.quiz-actions` | 아래 버튼 묶음 |

### 버튼

`.quiz-btn` `.quiz-btn--primary` `.quiz-btn--secondary`. data 속성: `[data-start]` 시작하기 / `[data-next]` 다음 / `[data-prev]` 이전 / `[data-submit]` 결과 보기 / `[data-restart]` 다시 하기 / `[data-apply-btn]` 체험단 신청하기(main.js 계약) + 같은 부모 안 `.quiz-notice[data-apply-notice][role="status"][hidden]`.

### 설문

`[data-options]`(보기 묶음, `role="group"`) 안에 JS가 만드는 `<button type="button" class="quiz-option" data-value="보기 문구 그대로" aria-pressed="true|false">`(선택 시 `.is-selected`). 건너뛰기 안내 `.quiz-notice[data-skip-notice][role="status"][hidden]`. 문항 번호는 `quiz.js`가 `[data-screen="question"]`의 `data-step`(1~5)에 넣는다.

### 치수

`input.quiz-input[name="waist"][data-field="waist"]`, `input.quiz-input[name="hip"][data-field="hip"]` (`inputmode="decimal"`), 오류 `.quiz-notice[data-error="waist"][id="waist-error"]`, `[data-error="hip"][id="hip-error"]`(`role="status"`, `hidden`). 오류일 때 입력에 `.is-invalid`, `aria-invalid="true"`, `aria-describedby`.

### 결과

`.quiz-result`; `[data-result="product"]` `[data-result="size"]` `[data-result="pressure"]` `[data-result="reason"]`; `[data-result-notices]`(`<ul>`, 안에 `<li class="quiz-notice">`, 없으면 `hidden`).

### quiz-rules.js 출력 → 화면

`window.MyfitQuizRules`(= Node `module.exports`)가 내보내는 것:

```
QUESTIONS: [ {key:'elapsed', title:'출산 후 얼마나 지났나요?', options:['6주 이내','6주~3개월','3~6개월','6~12개월']},
             {key:'delivery', ... ['자연분만','제왕절개']},
             {key:'area', ... ['복부','골반','허리']},
             {key:'usual', ... ['S','M','L']},
             {key:'pressure', ... ['약','중','강']} ]
RANGES: { waist:{min:50,max:120}, hip:{min:70,max:130} }
NOTICES: { recheck:'치수를 다시 확인해 주세요', medical:'착용 시작 시기는 담당 의료진과 상의하세요' }
PRODUCTS: { panty:'하이웨스트 세미보정 팬티', band:'산후 벨리밴드형 보정밴드' }
parseMeasure(text) -> { ok:true, value:72.5 } | { ok:false, reason:'not_number' }   // 빈칸·글자
recommend(answers) -> { ok:true, product, size, pressure, notices:[...], reasonInputs:{ delivery, area, preferred, waist, hip, capped } }
                   | { ok:false, reason:'out_of_range', fields:['waist'|'hip', ...] }
                   | { ok:false, reason:'not_number', fields:[...] }
```

- `answers` = `{ elapsed, delivery, area, usual, pressure, waist, hip }`. 앞 5개는 보기 문구 그대로의 문자열, `waist`·`hip`는 숫자(소수 가능).
- `product`는 `PRODUCTS`의 정식 이름 문자열, `size`는 `'S'|'M'|'L'`, `pressure`는 `'약'|'중'|'강'`, `notices`는 문구 문자열 배열(0~2개, 순서: `recheck` 먼저, `medical` 다음).
- `reasonInputs.preferred`는 Q5에서 고른 값, `capped`는 최종 강도가 선호보다 낮아졌는지 여부. 추천 이유 문장은 `quiz.js`가 만든다.
- 범위 판정은 `RANGES`(양 끝 포함). 허리·골반 둘 다 틀리면 `fields`에 둘 다. 사례 8은 `{ok:false, reason:'out_of_range', fields:['waist']}`.
- 화면의 처리: `quiz.js`는 `[data-submit]`에서 `parseMeasure`로 칸마다 읽고, 실패하면 `숫자로 입력해 주세요`를 해당 칸 오류에 넣는다. 읽기가 되면 `recommend`를 호출한다. `ok:false`이면 `fields`의 칸마다 오류 문구(`out_of_range`는 허리·골반별 문구)를 `[data-error]`에 넣고 첫 칸에 `focus()`, 화면은 치수 화면에 머문다. `ok:true`이면 `[data-result]` 칸을 채우고 결과 화면으로 전환한다. `[data-restart]`는 응답을 지우고 `data-apply-notice`를 숨기고 Q1로 간다(마감 후 신청 버튼의 `모집 마감`은 main.js가 관리하므로 건드리지 않는다).
- 응답은 변수에만 둔다. `localStorage`·쿠키·네트워크·URL 사용 금지.

## V2-10. 남은 문제 (토큰으로 표현할 수 없는 것)

| 항목 | 없음 → 가장 가까운 기존 토큰 | 이유 |
|---|---|---|
| 버튼 높이 52px(≥640px 56px) | 없음 → 직접 값 유지 | design-system 3장이 정한 최소 높이이고 높이 토큰이 없음. 필요하면 `tokens.css`에 `--size-tap-min`(52px→56px)을 디자인 담당이 먼저 추가 요청 |
| 버튼 좌우 안쪽 40px | 없음 → `--space-7`(48px) | 40px 단계 없음(design-system 4장 C) |
| 보기·입력 테두리 굵기 2px, 오류 3px | 없음 → 직접 값 2px / `--focus-ring`의 3px | 테두리 굵기 토큰 없음 |
| 전환 시간 150·200ms | 없음 → 기존 값 사용 | 시간 토큰 없음 |
| 오류 전용 색 | 없음 → `--color-bg-tint` + `i` 아이콘(`--color-brand-strong`) | PRD A13. 오류색을 만들지 않음 |
| 진행 막대 채움/바탕 대비 | 약 3.2:1 | 글자가 아닌 장식 막대라 3:1 기준 충족. `1 / 6` 글자가 정보를 전달 |
| 막대 채움 폭 | 인라인 숫자 변수 `--quiz-progress` | 토큰이 아니라 JS가 쓰는 값 하나(색·px 아님) |
| 보기·입력 `min-height: 100vh` 등 화면 높이 | 없음 | 높이 토큰 없음. 직접 `vh`는 길이 값이지만 토큰 규칙 밖이라 `quiz.css`에서 이것만 예외 |
| 큰 값(사이즈·강도 글자) | `--font-size-h2` | `--font-size-display`는 36→56px로 390px에서 두 칸 나란히 시 넘칠 수 있어 쓰지 않음 |
| 한 값이 여러 역할(`--color-brand-strong` = 선택 테두리·강조 글자·포커스) | 그대로 | 기존 토큰 정리 문제(design-system 4장 A), 이번에 합치지 않음 |

---

# 디자인 명세 v3 — 기대 별점 남기기

- 근거: `docs/prd.md` v3 장(V3-A~M, 승인 2026-12-08 15:05), `docs/design-system.md`, `site/css/tokens.css`, `site/index.html`(제품 카드 구조), `site/css/base.css`·`main-sections.css`·`quiz.css`(버튼·안내 상자·포커스 처리 참고), `site/js/main.js`(건드리면 안 되는 data 속성 확인)
- 작성: 2026-12-08. 위 0~8장과 v2 장(V2-1~V2-10)은 한 글자도 바꾸지 않았다.
- 장 번호는 **V3-D1 ~ V3-D10**(PRD의 V3-A~M과 구분하려고 D=디자인을 붙였다).
- 규칙: 색·글꼴·간격·모서리는 `tokens.css` 변수 이름만 쓴다. 새 변수를 만들지 않는다. 토큰에 없는 값은 V3-D10의 '직접 값 예외' 목록에만 둔다. 색 값(`#…`)은 CSS에 한 번도 쓰지 않는다.
- 새 문구·숫자 없음. 문구는 PRD V3-E-2 그대로다. 평균·참여 인원·미리 채운 별 개수는 어디에도 없다.
- 대비 계산값은 WCAG 2.x 상대 휘도로 이 장에서 다시 계산했다(V3-D3).

## V3-D1. 별점 영역 레이아웃 (카드 본문 안, `.product-card__desc` 바로 아래)

### 위치와 순서

`.product-card__body` 안, `.product-card__desc` 바로 뒤에 마운트 `div.rating` 하나. 카드 본문 안쪽 여백(390px 20px / ≥960px 32px)이 그대로 좌우 여백이 된다. **`.rating` 안의 모든 줄은 왼쪽 정렬**(제품명·설명과 같은 왼쪽 선).

390px 스케치(폭 비율은 대략):

```
┌ 카드 본문 (안쪽 20px) ─────────────────┐
│ 하이웨스트 세미보정 팬티   ← 기존 h3        │
│ 데일리 착용, 약~중 압박    ← 기존 설명      │
│ ─────────────────────── ← .rating 위 구분선 │
│ 이 제품, 얼마나 기대되나요?  ① 질문         │
│ ☆ ☆ ☆ ☆ ☆               ② 별 5개 한 줄    │
│ 내 별점 ★★★★☆ · 다시 …    ③ (누른 뒤만)     │
│ 모두의 별점은 곧 공개돼요   ④ 평균 자리      │
│ [i] 지금은 별점을 저장할 …  ⑤ (저장 안 될 때만)│
└───────────────────────────────────────┘
```

### 간격·정렬 표 (위에서 아래, 모두 `tokens.css` 변수)

| # | 요소 | 클래스 | 위 간격 | 정렬·모양 |
|---|---|---|---|---|
| — | 영역 전체 | `.rating` | `margin-top: var(--space-4)`(설명과 16px), `padding-top: var(--space-4)`, `border-top: 1px solid var(--color-line)` | 구분선 하나로 기존 설명과 새 기능을 나눈다. 구분선 두께 1px은 기존 선과 같은 값(V3-D10) |
| ① | 질문 | `.rating__question` | 0 | 왼쪽 정렬, 줄바꿈 허용 |
| ② | 별 5개 | `.rating__stars` | `var(--space-1)` | 가로 flex 한 줄, `flex-wrap: nowrap`, 별 사이 `gap: var(--space-1)`, 줄 전체를 왼쪽으로 `margin-inline-start: calc(var(--space-3) * -1)` 당겨 **보이는 별 모양의 왼쪽 끝이 제품명·설명 글자의 왼쪽 끝과 맞게** 한다(버튼 52px − 별 그림 32px = 20px 중 반이 10px 빈칸이고, 12px 당기면 별 그림 안쪽 여백까지 합쳐 눈으로 0~1px 차이) |
| ③ | 내 별점 줄 | `.rating__mine` | `var(--space-1)` | 왼쪽 정렬. 항상 DOM에 있고(읽기 영역) 누르기 전에는 **글자만 비어 있다**. 높이는 한 줄 분량을 미리 잡아(`min-height: calc(var(--font-size-small) * 1.6)`) 누른 순간 아래 줄이 밀려 내려오지 않게 한다 |
| ④ | 평균 자리 | `.rating__avg` | `var(--space-2)` | 왼쪽 정렬, 항상 표시 |
| ⑤ | 저장 실패 안내 | `.rating__notice` 안 `.rating__error` | `.rating__error`에 `margin-top: var(--space-3)` | 기존 안내 상자 모양(V3-D3, V3-D4). 저장이 안 될 때만 보임 |

- 별 버튼 자체에 위아래 12px 정도의 빈 터치 영역이 있어(버튼 52px, 별 그림 32px) 눈에 보이는 별과 아래 줄 사이는 `--space-1` + 10px ≈ 14px로 읽힌다. 질문 ↔ 별도 같은 느낌의 14px. 이래서 ①→②, ②→③ 간격을 `--space-1`로 작게 잡았다.
- 카드 본문 맨 아래 여백(20px / 32px)은 기존 그대로 `.product-card__body`가 갖는다. `.rating`은 아래 여백을 따로 주지 않는다.

### 폭 계산 (별 5개가 한 줄에 들어가는지)

별 버튼: `flex: 0 1 52px; min-width: 48px; height: 52px`(줄어들 때 48px까지). 간격 4px. 필요 폭 = 5×52 + 4×4 = **276px**(최소 5×48 + 16 = 256px). 별 줄이 쓸 수 있는 폭 = 카드 본문 안쪽 폭 + 12px(왼쪽으로 당긴 만큼).

| 화면 폭 | 카드 본문 안쪽 폭 | 별 줄 폭 | 결과 |
|---|---|---|---|
| 390px (1열) | 390 − 40 − 40 = 310px | 322px | 52px 별 5개(276px) 들어감, 여유 46px |
| 360px (1열) | 280px | 292px | 52px 별 5개 들어감, 여유 16px |
| 340px | 260px | 272px | 별이 약 51px로 줄어들며 한 줄 유지 |
| 320px | 240px | 252px | 간격이 `gap: 0`(아래 규칙)이면 5×48 = 240px로 한 줄. **360px 미만은 필수 확인 대상이 아님**(최소 보장 폭 360px), 깨지지 않는 수준으로만 대비 |
| 640px (2열 시작) | 카드 288 − 40 = 248px | 260px | 별이 약 48.8px로 줄어 한 줄(5×48.8 + 16 = 260). 48px 이상 유지 |
| 700px | 278px | 290px | 52px 별 5개 들어감 |
| 960px | 372px | 384px | 52px 별 5개 들어감 |
| 1280px | 약 484px | 496px | 52px 별 5개 들어감(오른쪽이 넉넉함, 왼쪽 정렬 유지) |

- `@media (max-width: 339px) { .rating__stars { gap: 0 } }` — 이 한 규칙만 폭 미디어쿼리. 그 밖에는 flex 줄어듦으로 해결해 중단점을 늘리지 않는다.
- 640~700px에서 두 카드의 별이 48~52px로 조금씩 달라 보일 수 있다. 터치 최소 48px은 항상 지킨다.
- `overflow-x: hidden`을 쓰지 않는다. 별 줄이 넘치면 `min-width: 0`이 빠졌는지, 폭 계산이 틀렸는지 원인을 고친다.

### 데스크톱 (≥ 960px)

- 같은 구성·같은 크기. 별 크기는 모바일과 같은 52px로 유지(마우스 기기여도 크기를 바꾸지 않아 두 카드·두 화면 폭에서 모양이 같게 한다).
- 카드 본문 안쪽 32px, 카드 2개 가로 배치, 두 카드 별점 영역의 위쪽 높이가 설명 줄 수에 따라 어긋날 수 있다(설명 한 줄씩이라 대개 같음). 어긋나도 `.product-card__body { flex: 1 }`이 카드 높이를 맞추므로 별점 영역은 위쪽에서 시작한다(맞추려고 별점 영역에 `margin-top: auto`를 주지 않는다).

## V3-D2. 별 버튼

### 크기와 모양

- 버튼: **높이 52px, 폭 52px(줄어들 때 최소 48px)**, `border-radius: var(--radius-pill)`, 배경 투명, 테두리 없음. PRD V3-G-1(48px 이상, 가능하면 52px)과 design-system 3장(눌리는 요소 52px 이상)을 따른다. 44px 미만 없음.
- 눈에 보이는 별 그림: **32px**(`width: var(--space-6); height: var(--space-6)`), 버튼 가운데. 눌리는 영역이 그림보다 크다.
- **별 모양은 글자(★/☆)가 아니라 인라인 SVG로 정했다.** 이유: ★/☆는 글꼴·기기마다 크기·두께가 달라 두 카드·두 기기에서 모양이 어긋나고, 일부 기기는 ★를 그림 이모지처럼 그릴 수 있다. SVG는 채운 별과 속 빈 별을 같은 윤곽으로 크기 고정해 그릴 수 있다. (③ 내 별점 줄의 ★★★★☆은 PRD가 정한 **문구**이므로 글자 그대로 둔다.)
- SVG 약속: `viewBox="0 0 24 24"`, 5각 별 하나, 둥근 모서리(`stroke-linejoin: round`), `aria-hidden="true"`, `focusable="false"`. 별 그림 구현 담당이 그린다(기존 3단계 아이콘 SVG와 같은 방식).
- 전역 `svg { height: auto }`(base.css)를 이기도록 `.rating__icon`에 `width`·`height`를 명시한다.

### 색 (모두 `tokens.css` 변수)

| 상태 | 별 안쪽(fill) | 별 윤곽(stroke) | 대비 |
|---|---|---|---|
| 빈 별 | `none`(투명) | `var(--color-brand-strong)`, 굵기 2(viewBox 단위, 기존 아이콘 선과 같은 2) | surface 위 약 6.0:1 (3:1 이상 필요) |
| 채운 별 `.is-filled` | `var(--color-brand-strong)` | 같은 색 | 약 6.0:1 |

- **`--color-brand-accent`를 별 색으로 쓰지 않는다**(surface 위 약 2.5:1로 3:1 미달, design-system 3장 하지 말 것 1번).
- 빈 별과 채운 별은 **색이 아니라 속이 비었는지 찬 것인지**로 구분한다(색만으로 전달하지 않음). 별 윤곽 굵기는 같아 별 크기가 상태에 따라 변하지 않는다.
- `.is-filled`는 **내 별점까지 모든 별**에 붙는다(4점이면 1~4번째 별). 이 클래스는 모양용이고, 읽기 프로그램용 상태는 `aria-pressed`가 맡는다.

### 상태별 모양

| 상태 | 모양 |
|---|---|
| 기본(빈 별) | 투명 배경 + 빈 별 |
| 기본(채움) | 투명 배경 + 채운 별 |
| 마우스 올림 | `@media (hover: hover)`에서만. 버튼 배경 `var(--color-bg-tint)`(별 윤곽/채움 대 tint 약 4.8:1), 전환 150ms. 별 그림은 바뀌지 않음. `cursor: pointer` |
| 누름 `:active` | 배경 `var(--color-bg-tint)` + `transform: translateY(1px)`(기존 버튼과 같음). 터치 기기에서는 이것이 누른 직후 손가락에 닿는 반응 |
| 키보드 포커스 `:focus-visible` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)`(3px 선, 간격 3px). 이웃 별 위로 겹쳐 보이도록 `position: relative; z-index: 1`. 마우스·터치로 누를 때는 보이지 않음(`:focus-visible`만) |
| 비활성 | **없음.** 저장이 안 될 때도 별은 계속 누를 수 있다(PRD E-3). `disabled`를 쓰지 않는다 |

- 포커스 선 가장자리: 첫 별 버튼의 왼쪽 끝이 카드 왼쪽 가장자리에서 8px(본문 안쪽 20px − 12px)이고 포커스 선이 6px(3px + 간격 3px) 나가므로 카드 안쪽 2px에 남는다(카드 `overflow: hidden`에 잘리지 않음). 시각 점검 항목에 넣었다.
- 터치: `touch-action: manipulation`(두 번 탭 확대 방지), `-webkit-tap-highlight-color: transparent`(기존 `.btn`과 같은 처리).

### 누른 직후의 변화 (저장 성공 시)

1. 누르는 동안: `:active` 모양(tint 배경, 1px 내려감).
2. 저장이 끝나면(보통 즉시): 누른 별까지 **즉시 채워짐**(전환 없음) + 누른 별 하나만 짧게 커졌다 돌아옴(`rating-pop`, `scale(1) → scale(1.15) → scale(1)`, 200ms, `.is-pop` 클래스를 붙였다 `animationend`에 뗌) + ③ 내 별점 줄이 200ms 서서히 나타남.
3. **새로 고침 복원 때는 2번의 효과를 쓰지 않는다**(사용자가 방금 누른 게 아니므로). 바로 채운 모양으로 그린다.
4. 저장에 실패하면 별은 채우지 않고 ⑤만 나타남(V3-D4).
5. `@media (prefers-reduced-motion: reduce)`: 커짐 효과·서서히 나타남 없음. 채움은 그대로 즉시. `:active`의 1px 이동 없음. 색 전환 150ms만 허용.

### 키보드 조작

- 별 5개는 Tab으로 차례로 이동(카드 하나에 탭 정지 5개). Enter·Space로 선택(`<button>`의 기본 동작). 방향키 이동은 만들지 않는다(PRD G-3: Tab·Enter·Space).
- 별을 누른 뒤 **초점이 그 별에 그대로 남아야** 한다: 누를 때마다 별 버튼을 다시 만들지 말고(`innerHTML`로 다시 그리면 초점이 사라짐) **기존 버튼의 `.is-filled`·`aria-pressed`만 바꾼다**. 이 약속을 구현 담당에게 전한다.

### aria 구조 (PRD V3-G-3)

- 별 5개 묶음: `<div class="rating__stars" role="group" aria-labelledby="rating-question-{제품ID}">`. 이름은 질문 문구.
- 별 버튼: `<button type="button" class="rating__star" aria-label="별 N개" aria-pressed="true|false" data-value="N">`. `aria-label`은 `별 1개`…`별 5개`. 안쪽 SVG는 `aria-hidden="true"`.
- `aria-pressed="true"`는 **내 별점과 같은 값의 버튼 하나**만. 나머지는 `false`. 눈에는 내 별점까지 모두 채워지지만 읽기 프로그램에는 "별 4개, 눌림"처럼 하나만 알린다. 저장된 별점이 없으면 5개 모두 `false`.

## V3-D3. 문구 스타일 (글꼴 크기·굵기·색, 대비)

모든 글자는 카드 배경 `--color-bg-surface` 위. 크기는 `--font-size-*`(모바일 → 데스크톱).

| 문구 | 클래스 | 크기 | 굵기 | 줄 간격 | 색 | 대비(surface 위) |
|---|---|---|---|---|---|---|
| ① 질문 `이 제품, 얼마나 기대되나요?` | `.rating__question` | `--font-size-body` (16 → 18px) | `--font-weight-medium` 500 | 1.5 | `--color-text` | **8.6:1** (AAA) |
| ③ 내 별점 줄 `내 별점 ★★★★☆ · 다시 누르면 바뀌어요` | `.rating__mine` | `--font-size-small` (14 → 15px) | `--font-weight-medium` 500 | 1.6 | 글자 `--color-text-muted`, 별 글자(`.rating__mine-stars`)만 `--color-brand-strong` | 글자 **6.3:1**, 별 **6.0:1** (모두 4.5:1 이상) |
| ④ 평균 자리 `모두의 별점은 곧 공개돼요` | `.rating__avg` | `--font-size-small` | `--font-weight-medium` 500 | 1.6 | `--color-text-muted` | **6.3:1** |
| ⑤ 저장 실패 `지금은 별점을 저장할 수 없어요` | `.rating__error` | `--font-size-small` | `--font-weight-medium` 500 | 1.5 | 글자 `--color-text`, 배경 `--color-bg-tint` | **6.9:1** |
| ⑤의 `i` 원 | `.rating__error::before` | `--font-size-small`, `--font-weight-bold` | — | — | 글자 `--color-text-on-brand`, 원 배경 `--color-brand-strong` | **6.2:1** |

계산 방법: 상대 휘도 L = 0.2126R + 0.7152G + 0.0722B(sRGB를 선형값으로 바꾼 뒤), 대비 = (밝은 L + 0.05) ÷ (어두운 L + 0.05). 값: surface L ≈ 0.977, tint ≈ 0.769, brand-strong ≈ 0.121, text-muted ≈ 0.112, text ≈ 0.069.
- text / surface = 1.027 ÷ 0.119 = 8.6
- text-muted / surface = 1.027 ÷ 0.162 = 6.3
- brand-strong / surface = 1.027 ÷ 0.171 = **6.0**(PRD는 "약 6.1"로 적었다. 같은 색을 다시 계산하니 6.0이라 6.0으로 적는다. 어느 쪽이든 4.5:1 이상)
- text / tint = 0.819 ÷ 0.119 = 6.9
- brand-strong / tint = 0.819 ÷ 0.171 = 4.8(마우스 올림 때 별 대 tint, 글자가 아니라 그림이라 3:1 이상이면 충분)

- 질문은 `p`다(제목 `h3`로 만들지 않음, PRD 가정 B17). 질문이 제품명 `h3`보다 시선을 끌지 않도록 굵기 500, 색 기본 글자.
- ③ 안의 ★☆ 글자 묶음은 줄 중간에서 끊기지 않게 `white-space: nowrap`. 그 앞뒤 문구는 줄바꿈 허용(`word-break: keep-all`은 상속). 360px에서 두 줄이 되어도 글자가 잘리지 않아야 한다.
- 크기가 `--font-size-small`(14px)인 줄이 셋이지만 모두 보조 안내 성격이고 대비가 4.5:1 이상이라 허용된다(design-spec 2장: 모바일 본문 최소 16px은 본문에 적용, 보조 글자는 14px).
- 어떤 문구에도 숫자(평균·인원)를 넣지 않는다. ④는 글자 그대로 고정 문구이며 숫자·별·아이콘·막대 없음.

## V3-D4. 상태별 모양

| 상태 | ① 질문 | ② 별 5개 | ③ 내 별점 줄 | ④ 평균 자리 | ⑤ 저장 실패 |
|---|---|---|---|---|---|
| **처음** | 보임 | 빈 별 5개, `aria-pressed` 모두 `false` | 글자 없음(자리만 한 줄 높이로 비어 있음) | 보임 | 숨김(`hidden`) |
| **저장 성공(처음 누름)** | 그대로 | 누른 별까지 채움, 누른 별 `aria-pressed="true"`, 짧은 커짐 효과 | 200ms 서서히 나타남: `내 별점 ★★★★☆ · 다시 누르면 바뀌어요`(4점 예) | 그대로 | 숨김 |
| **다른 별로 바꿈** | 그대로 | 채움 개수가 새 값으로 즉시 바뀜, `aria-pressed="true"`가 새 별로 이동, 누른 별 커짐 효과 | 별 글자만 바뀜(예: `★★☆☆☆`). 서서히 나타나는 효과 없음(이미 보이는 줄) | 그대로 | 숨김. 이전에 실패 안내가 떠 있었다면 이 순간 숨김 |
| **같은 별을 다시 누름** | 그대로 | 변화 없음(커짐 효과만) | 변화 없음 | 그대로 | 숨김 |
| **새로 고침 복원** | 그대로 | `getMyRating` 값까지 채움, `aria-pressed` 복원. **효과 없음** | 바로 보임(서서히 나타남 없음) | 그대로 | 숨김. 읽기 실패 때도 오류 문구 없이 '처음'과 같게 |
| **저장 실패** | 그대로 | 별 모양 **바뀌지 않음**(이미 저장된 값이 있으면 그 값 그대로, 없으면 빈 별). 별은 계속 누를 수 있음 | 이미 저장된 값이 있으면 그 줄 그대로, 없으면 비어 있음. 새로 누른 값을 '내 별점'으로 보여 주지 않음 | 그대로 | 보임: `지금은 별점을 저장할 수 없어요`, 기존 안내 상자 모양(아래), 200ms 서서히 나타남 |
| **JS 꺼짐 / 별점 영역 그리기 실패** | 영역이 비어 있고 **`.rating:empty { display: none }`** 으로 구분선·여백까지 모두 사라짐. 제품 카드는 별점 없는 지금 모양 그대로 | | | | |

### 저장 실패 안내 상자 `.rating__error` (PRD B15: 오류 색 없이 기존 안내 상자 모양)

기존 '준비 중' 안내·`quiz-notice`와 같은 모양을 `tokens.css` 변수로 다시 정의한다(`quiz.css`는 `index.html`에 연결되지 않으므로 재사용 불가).

- `display: flex; align-items: flex-start; gap: var(--space-3)`, 안쪽 `var(--space-3) var(--space-4)`, 배경 `var(--color-bg-tint)`, 모서리 `var(--radius-box)`, 글자 `var(--color-text)`, `--font-size-small`, 굵기 500, 줄 간격 1.5.
- 왼쪽 `::before`에 원 안 `i`: `var(--space-5)`(24px) 지름 원, 배경 `var(--color-brand-strong)`, 글자 `var(--color-text-on-brand)`, `--radius-round`. 빨간색·경고 삼각형 없음.
- 읽기용: 안내를 담는 **바깥 영역이 항상 보이는 상태로** DOM에 있어야 `role="status"`가 알려 준다. 그래서 `.rating__notice[role="status"][aria-live="polite"]`(빈 상태에서는 높이 0, 여백 없음) 안에 `.rating__error[hidden]`을 넣고, 실패하면 안쪽의 `hidden`만 푼다. `hidden`이 걸린 요소 자체가 `role="status"`이면 알림이 안 울릴 수 있다(기존 안내 상자와 다른 점, 이유는 이것).
- 마감 후나 카운트다운 상태와 무관하게 같은 모양.

### 금지 디자인 (사용 후기·점수표처럼 보이는 것)

숫자 평균을 크게 보이기, "N명 참여" 같은 인원 표기, 막대그래프, 별 옆의 숫자, 별을 미리 채운 예시값, 순위·배지·메달, 말풍선·사람 얼굴 아이콘, 인용 따옴표 장식. ④는 평범한 한 줄 글자일 뿐이며 별·숫자 아이콘을 붙이지 않는다. 이 기능은 아직 써 보지 않은 제품에 대한 **기대**를 가볍게 남기는 보조 행동이다.

## V3-D5. CSS 클래스 이름과 마운트 마크업 규약

### 마운트 지점 (`index.html`에는 이것만 추가)

PRD V3-F-2(승인본)의 이름을 그대로 쓴다. `.product-card__desc` `<p>` 바로 뒤에 한 줄씩:

```html
<div class="rating" data-rating data-product-id="panty"></div>
<div class="rating" data-rating data-product-id="bellyband"></div>
```

- 팀장이 제안한 `data-rating-product="panty"` 형태 대신 **PRD V3-F-2의 `data-rating` + `data-product-id`** 를 따른다(승인된 계약이고 구현 담당 3명이 같은 이름을 이미 읽었음). 팀장이 `data-rating-product`로 바꾸길 원하면 PRD V3-F-2와 이 장을 함께 고쳐야 한다. → 남은 문제 1.
- 마운트 `div`는 **여는 태그와 닫는 태그 사이에 공백·줄바꿈·주석을 넣지 않는다**(`.rating:empty`가 동작하려면 완전히 비어야 함).
- 마운트에 `data-countdown`, `data-status`, `data-apply-btn`, `data-apply-notice`, `data-unit`, `data-dday-label`, `data-count-text`, `data-countdown-sr`를 쓰지 않는다(`main.js`가 문서 전체에서 이 이름을 찾는다).
- 제품 ID는 `panty` / `bellyband` 두 개뿐.

### 안쪽 마크업 (`rating.js`가 만든다, 제품 ID는 `{id}`)

```html
<div class="rating" data-rating data-product-id="{id}">
  <p class="rating__question" id="rating-question-{id}">이 제품, 얼마나 기대되나요?</p>
  <div class="rating__stars" role="group" aria-labelledby="rating-question-{id}">
    <button type="button" class="rating__star" aria-label="별 1개" aria-pressed="false" data-value="1">
      <svg class="rating__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">…별 하나…</svg>
    </button>
    … (별 2~5도 같은 모양, aria-label은 별 2개~별 5개, data-value 2~5)
  </div>
  <p class="rating__mine" id="rating-status-{id}" role="status" aria-live="polite">
    <span aria-hidden="true">내 별점 <span class="rating__mine-stars">★★★★☆</span> · 다시 누르면 바뀌어요</span>
    <span class="visually-hidden">내 별점 별 4개 · 다시 누르면 바뀌어요</span>
  </p>   <!-- 처음에는 안쪽 span 두 개 없이 빈 p -->
  <p class="rating__avg">모두의 별점은 곧 공개돼요</p>
  <div class="rating__notice" role="status" aria-live="polite">
    <p class="rating__error" id="rating-error-{id}" hidden>지금은 별점을 저장할 수 없어요</p>
  </div>
</div>
```

- 화면에 보이는 ★☆ 글자는 읽기에서 빼고(`aria-hidden`), 읽기용 문구는 기존 전역 `.visually-hidden`(base.css)을 쓴다(PRD 가정 B7). 새로 정의하지 않는다.
- ③은 처음에 비어 있다가 별점이 있을 때 안쪽 span 두 개를 채운다. 비어 있을 때도 한 줄 높이는 유지(V3-D1).
- ID는 두 카드에서 겹치지 않도록 제품 ID를 붙인다.

### 클래스 목록 (BEM, 모두 `rating` 접두어)

| 클래스 | 쓰임 |
|---|---|
| `.rating` | 영역 전체(마운트 div). 구분선·위 여백. `:empty`면 `display: none` |
| `.rating__question` | ① 질문 |
| `.rating__stars` | ② 별 5개 묶음(`role="group"`) |
| `.rating__star` | 별 버튼. 상태: `.is-filled`(내 별점까지 채움), `.is-pop`(누른 직후 200ms) |
| `.rating__icon` | 별 SVG |
| `.rating__mine` | ③ 내 별점 줄(`role="status"`) |
| `.rating__mine-stars` | ③ 안의 ★☆ 글자 묶음(색 `--color-brand-strong`, `nowrap`) |
| `.rating__avg` | ④ 평균 자리 문구 |
| `.rating__notice` | ⑤를 담는 읽기 영역(`role="status"`) |
| `.rating__error` | ⑤ 저장 실패 안내 상자(`hidden`이 기본) |
| `@keyframes rating-pop`, `rating-fade` | 새 키프레임 이름도 `rating-` 접두어 |

- 요소 선택자(`p`, `button`, `svg`), `:root`, 기존 클래스 재정의, `!important` 없음.
- `[hidden]`은 base.css의 전역 규칙(`display: none !important`)이 이미 처리하므로 `rating.css`에서 다시 정의하지 않는다. 단 `.rating__error`가 `display: flex`를 쓰므로 `hidden`이 풀릴 때만 보인다(전역 `!important` 규칙이 숨김 상태에서 이긴다).
- CSS 연결 순서: `quiz-entry.css` 뒤 맨 마지막 `rating.css`(PRD V3-F-1).

## V3-D6. 기존 화면 무변경 확인 (선택자 범위)

### 규칙

1. `rating.css`의 **모든 선택자는 `.rating` 또는 `.rating__*`로 시작**한다. `.product-card`, `.product-card__*`, `.badge-dday`, `.count-small`, `.apply*`, `.btn*`, `.card`, `.quiz-*`, `.countdown*`, `.faq*`, `.how*`, `.worry*`, `.guide*`를 선택자에 쓰지 않는다(자손 선택자 `.product-card .rating`도 쓰지 않는다 — 카드 모양에 의존하지 않기).
2. `.product-card__desc`의 `margin`·글자 크기·색을 바꾸지 않는다. 설명과 별점 영역 사이 간격은 **`.rating`의 `margin-top`** 으로만 만든다.
3. `.product-card__body { padding: 20px / 32px }`는 그대로 쓴다. 별 줄의 왼쪽 당김(`margin-inline-start`)은 `.rating__stars` 안에서만.
4. 새 `@keyframes` 이름은 `rating-pop`·`rating-fade`(기존 `countdown-flip`, `apply-notice-in`, `quiz-fade`와 겹치지 않음). `.countdown__num.is-flip`을 건드리지 않는다.
5. 새 CSS 변수를 정의하지 않는다(`:root` 규칙 없음).

### 확인 방법 (검토 담당이 할 수 있는 것)

- **선택자 검사**: `site/css/rating.css`에서 쉼표·중괄호 앞의 모든 선택자가 `.rating`으로 시작하는지 훑어본다(미디어쿼리 안도 같음). 한 줄이라도 다른 이름이면 불일치.
- **스타일 비교**: `rating.css` 연결 전후에 아래 요소들의 계산된 스타일(글자 크기·색·굵기·여백·배경·테두리·그림자·너비)을 비교한다. 같아야 한다(제품 카드의 **전체 높이**는 별점 영역만큼 커지는 것이 정상이며 비교 대상이 아님).
  - 제품 카드 배지(`.badge-dday` 3곳) · 작은 카운트(`.count-small`) · 큰 카운트 상자와 숫자
  - 제품 이미지(`.product-card__img` 비율 4:5, 크기)
  - 제품명(`.product-card__title`)·설명(`.product-card__desc`)
  - '체험단 신청하기' 버튼 2개와 준비 중 안내, '내 사이즈 찾기' 버튼 2개(퀴즈 진입 `quiz-entry-btn`)
  - 퀴즈 페이지(`quiz.html`)는 `rating.css`를 연결하지 않으므로 영향 없음
- **글자 비교**: 기존 문구가 한 글자도 바뀌지 않았는지(카운트 `D-○`·`신청 마감 D-○`, 제품명, 설명 포함).
- **동작 비교**: 카운트다운 3곳이 매초 바뀌는지, 신청 버튼을 누르면 안내가 나오는지, 마감 상태(`data-status="closed"`)에서 별점 영역의 모양이 달라지지 않는지(PRD가 마감 후 동작을 따로 정하지 않았으므로 **모양 변화 없음**으로 정한다).

## V3-D7. 움직임 정리 (v3 추가분)

| 대상 | 효과 | 시간 | 움직임 줄이기 설정 시 |
|---|---|---|---|
| 별 버튼 색(마우스 올림 배경) | 배경 전환 | 150ms | 150ms 유지(색 전환만) |
| 별 버튼 누름 | 아래로 1px | 즉시 | 이동 없음 |
| 저장 성공 직후 누른 별 | 1 → 1.15 → 1배 | 200ms | 효과 없음 |
| ③ 내 별점 줄 처음 나타남 | 서서히 보임 | 200ms | 즉시 |
| ⑤ 저장 실패 안내 | 서서히 보임 | 200ms | 즉시 |
| 새로 고침 복원 | 효과 없음 | — | — |

- 스크롤에 따른 등장 효과 없음(기존 규칙 유지).

## V3-D8. 불일치 메모 (팀장에게 알림, 파일은 고치지 않음)

- `docs/design-system.md` 2-2 제품 카드는 "가격·버튼 없음 / 카드 자체는 눌리지 않는다"라고 적혀 있다. 이번 기능은 **카드 본문 안에 별 버튼 5개를 의도적으로 더한다**(카드 자체의 눌림·올림 효과는 여전히 없음). 따라서 design-system.md 2-2의 "버튼 없음"은 v3 이후 사실과 맞지 않는다. 쓰기 권한 밖이라 고치지 않았다. 문구 갱신(예: "카드 자체는 눌리지 않고, 본문의 별 버튼만 눌린다")과 새 컴포넌트 '2-6 기대 별점'을 design-system.md에 더할지는 팀장이 정해 달라.
- `docs/design-system.md` 1-1 색 표·3장 '해야 할 것 3번'의 포커스 값은 `outline-offset: 3px`이고 `tokens.css`는 `--focus-offset: 3px`로 같아 문제 없음. 별 버튼은 `--focus-offset`을 쓴다.

## V3-D9. 시각 점검 목록 (검토 담당용)

화면 폭 3개: **390px(기준) · 360px · 1280px(데스크톱)**. 추가로 640~700px(카드 2열이 시작되는 폭)을 한 번 본다.

| # | 확인할 것 | 390 | 360 | 데스크톱 | 기준 |
|---|---|---|---|---|---|
| 1 | 별 5개가 한 줄이고 줄바꿈 없음, 가로 스크롤 없음 | ☐ | ☐ | ☐ | 두 카드 모두 |
| 2 | 별 버튼 누르는 영역이 가로·세로 48px 이상(개발자 도구로 `.rating__star` 크기 측정), 390·1280에서 52px | ☐ | ☐ | ☐ | 44px 미만 금지 |
| 3 | 보이는 별 그림 크기 32px, 5개 간격이 일정, 두 카드 같은 모양 | ☐ | ☐ | ☐ | |
| 4 | 첫 별의 왼쪽 끝이 제품명·설명 글자의 왼쪽 끝과 눈으로 맞음 | ☐ | ☐ | ☐ | 어긋남 2px 이내 |
| 5 | 빈 별(속 빈 윤곽)과 채운 별이 색을 빼고 봐도(흑백) 구분됨 | ☐ | ☐ | ☐ | |
| 6 | 질문·③·④의 글자 대비 4.5:1 이상(8.6 / 6.3 / 6.3), ⑤ 6.9 | ☐ | ☐ | ☐ | V3-D3 값과 대조 |
| 7 | 키보드 Tab으로 별 5개에 차례로 초점이 가고 포커스 링(3px, 간격 3px)이 **잘리지 않고** 이웃 별과 겹쳐도 보임, 첫 별 링이 카드 왼쪽 가장자리에서 잘리지 않음 | ☐ | ☐ | ☐ | Enter·Space로 선택 |
| 8 | 별을 누른 뒤에도 포커스가 같은 별에 남음 | ☐ | ☐ | ☐ | 버튼을 다시 만들지 않음 |
| 9 | 누른 별까지 채워지고 ③이 나타남, 아래 줄(④)이 밀려 내려오지 않음 | ☐ | ☐ | ☐ | 처음 누를 때 흔들림 없음 |
| 10 | ③ 문구가 360px에서 두 줄이 돼도 글자가 잘리지 않고 ★☆가 중간에서 끊기지 않음 | — | ☐ | — | |
| 11 | 다른 별을 누르면 ③ 별 글자가 바뀌고 별 개수가 늘지 않음 | ☐ | ☐ | ☐ | |
| 12 | 새로 고침해도 내 별점이 남고 이때 커짐·서서히 나타남 효과가 없음 | ☐ | ☐ | ☐ | |
| 13 | 저장이 막힌 환경에서 ⑤가 기존 안내 상자 모양(옅은 분홍 배경, 원 안 `i`)으로 나오고 빨간색이 없음, 화면이 멈추지 않음 | ☐ | ☐ | ☐ | |
| 14 | 마우스 올림(데스크톱만): 별 뒤에 옅은 분홍 원이 생김, 터치 기기에서는 올림 효과가 남지 않음 | — | — | ☐ | |
| 15 | 화면 어디에도 평균 숫자·인원 숫자·별 옆 숫자·막대그래프가 없음 | ☐ | ☐ | ☐ | |
| 16 | 기존 요소(카운트다운 배지·작은 카운트·큰 카운트·이미지·제품명·설명·신청 버튼·내 사이즈 찾기 버튼)의 모양·글자가 이전과 같음 | ☐ | ☐ | ☐ | V3-D6 |
| 17 | JS를 끄면 별점 영역(구분선 포함)이 통째로 사라지고 카드 나머지는 이전과 같음 | ☐ | — | ☐ | |
| 18 | 두 카드의 별점 영역이 서로 독립(panty 4, bellyband 2를 눌러 새로 고침해도 각각 유지) | ☐ | — | ☐ | |
| 19 | 640~700px에서 별이 48px 이상으로 한 줄 유지 | — | — | — | 중간 폭 확인 |

## V3-D10. 남은 문제 (직접 값 예외 목록, [확인 필요])

### 직접 값 예외 (토큰으로 표현할 수 없어 `rating.css`에 숫자로 두는 것 — 이 목록 밖의 값은 쓰지 않는다)

| # | 값 | 쓰는 곳 | 가장 가까운 토큰 / 이유 |
|---|---|---|---|
| 1 | 별 버튼 높이 `52px`, 폭 `52px`, 최소 폭 `48px` | `.rating__star` | PRD V3-G-1이 터치 크기를 직접 값 예외로 허용. 높이·터치 크기 토큰 없음(V2-10 첫 줄과 같은 처리). `tokens.css`는 고치지 않음 |
| 2 | 구분선 두께 `1px` | `.rating`의 `border-top` | 기존 구분선(`--color-line` 1px)과 같은 값. 선 굵기 토큰 없음 |
| 3 | 전환·효과 시간 `150ms`, `200ms` | 올림 배경 전환, 나타남, 커짐 | 시간 토큰 없음(V2-10과 같음). 기존 값 150/200ms만 사용 |
| 4 | 커짐 배율 `scale(1.15)` | `rating-pop` | 숫자 배율, 색·길이 값 아님. 토큰 없음 |
| 5 | 폭 미디어쿼리 `max-width: 339px` | 5개 별 간격 0 | 미디어쿼리 안에는 CSS 변수를 쓸 수 없음 |
| 6 | SVG 안 좌표·선 굵기 `viewBox 24`, `stroke-width 2` | 별 SVG | SVG 내부 단위(기존 3단계 아이콘 선 굵기 2와 같음), 화면 px 아님 |
| 7 | `1.5`·`1.6` 줄 간격, `1.5` 질문 줄 간격 | 질문·보조 줄 | design-system 4장 B가 이미 '줄 간격 토큰 없음'으로 정리 필요 항목. 기존 값(1.5, 1.6)만 사용 |
| 8 | `-webkit-tap-highlight-color: transparent` | `.rating__star` | 기존 `.btn`과 같은 처리(색 값이 아닌 키워드) |

색 값(`#…`, `rgba(…)`) 직접 사용: **없음**. 그림자 사용: **없음**(별점 영역은 평평하게 두어 카드 그림자와 겹치지 않음).

### 남은 문제·확인 필요

1. **[확인 필요] 마운트 속성 이름**: 팀장 요청의 `data-rating-product`와 승인된 PRD V3-F-2의 `data-rating` + `data-product-id`가 다르다. 이 명세는 **승인된 PRD 쪽**을 따랐다. 바꾸려면 PRD 해당 장을 먼저 갱신해야 한다(PRD는 내가 고칠 수 없음).
2. **design-system.md 2-2 "버튼 없음" 문구와 불일치**(V3-D8). 갱신 여부는 팀장 결정.
3. **PRD 수치 보정(경미)**: PRD V3-G-2는 채운 별 대비를 "약 6.1:1"로 적었으나 다시 계산하니 surface 위 **6.0:1**이다(기준 통과, 결과 같음). PRD는 고치지 않았다.
4. **[확인 필요] 마감 후(2026-12-25 23:59 이후) 별점 동작**: PRD에 별점이 마감 후에도 계속 눌리는지 적혀 있지 않다. 이 명세는 **마감 후에도 모양·동작 변화 없음**으로 정했다(카운트다운 상태와 분리). 마감 후 막으려면 PRD에 먼저 적어야 한다.
5. **두 카드의 별 묶음 이름이 같다**: `role="group"`의 이름이 둘 다 "이 제품, 얼마나 기대되나요?"라 화면 읽기 사용자가 카드 밖에서 어느 제품인지 구분하기 어렵다. PRD가 `aria-labelledby` 질문 연결을 정했으므로 그대로 따랐다. 개선하려면 `index.html`의 제품명 `h3`에 id를 더해 `aria-describedby`로 연결해야 하는데, 그 변경은 PRD V3-H 1번(index.html 변경 3가지 한정)에 어긋나므로 하지 않았다. 필요하면 PRD 갱신 후 진행.
6. **카드당 탭 정지 5개**(총 10개): 키보드 사용자가 제품 카드 두 개를 지나는 데 Tab이 10번 필요하다. PRD G-3이 Tab·Enter·Space만 정했고 방향키 이동은 없으므로 그대로 둔다.
7. **별 줄 빈 높이**: ③의 한 줄 분량 자리를 미리 비워 두므로 처음 상태에서 별과 ④ 사이가 한 줄(약 22px) 더 넓어 보인다. 누른 뒤 아래 줄이 밀리지 않게 하려는 선택이다. 눈에 거슬리면 시각 점검 9번에서 알려 주면 조정(대안: 밀림을 허용하고 자리를 없앰).
8. **320px 이하**: 필수 확인 폭(360px) 밖이다. 간격 0으로 한 줄은 유지하되 확인 대상이 아니다.
9. **`i` 원 글자**: `::before`의 `i`가 화면 읽기에 읽힐 수 있다(기존 `quiz-notice`·`apply-notice`도 같은 방식). 기존과 일관성을 위해 그대로 두었다.

---
# 디자인 명세 — v4 체험단 신청 폼

- 근거: `docs/prd.md` v4 장(V4-A~M, 승인됨), `docs/design-system.md`, `site/css/tokens.css`, `site/css/base.css`(`.apply-notice`·`.btn`·전역 리셋), `site/css/main-sections.css`, `site/css/rating.css`·`site/css/quiz.css`(v2·v3 직접 값 예외 처리), `site/index.html`, `site/quiz.html`, `site/js/main.js`(건드리면 안 되는 data 속성 확인)
- 작성: 2026-12-09. 위 0~8장, v2 장(V2-1~V2-10), v3 장(V3-D1~V3-D10)은 한 글자도 바꾸지 않았다.
- 장 번호: **V4-D1 ~ V4-D10** (PRD의 V4-A~M과 구분하려고 D=디자인).
- 규칙: 색·글꼴·간격·모서리·그림자는 `tokens.css` 변수 이름만 쓴다. 새 변수를 만들지 않는다(`:root` 규칙 없음). 토큰에 없는 값은 V4-D8 '직접 값 예외' 목록에만 둔다. 색 값(`#…`, `rgb(…)`)은 `application.css`에 한 번도 쓰지 않는다.
- 문구: PRD V4-F-2 표 그대로(V4-D5). 새 문구·가격·후기·인원 숫자·날짜·효과 설명 없음.
- 대상 파일: `site/css/application.css`(새 파일), `site/js/application.js`가 만드는 마크업. `tokens.css`·기존 CSS는 고치지 않는다.

---

## V4-D1. 신청 창(`<dialog>`) 레이아웃

### 공통 구조 (위에서 아래)

```
┌ dialog.application ───────────────────────┐
│ ┌ header.application__head (위에 붙음) ──┐ │
│ │ 체험단 신청                       [×] │ │  ← 제목 h2 + 닫기 52×52
│ └──────────────────────────────────────┘ │
│ ┌ div.application__body ────────────────┐ │
│ │ [보기 1] form.application__form        │ │  ← 기본
│ │   이름(또는 닉네임) / 힌트 / 입력       │ │
│ │   휴대폰 / 힌트 / 입력                  │ │
│ │   출산 후 경과 (큰 선택 버튼 4개 세로)   │ │
│ │   관심 제품 (큰 선택 버튼 3개 세로)      │ │
│ │   [✓] 개인정보 수집·이용에 동의해요 (필수)│ │
│ │   동의 아래 한 줄(보관 기간)             │ │
│ │   칸 밖 안내 상자 (중복·실패 때만)       │ │
│ │   [       신청하기       ] 폭 100%      │ │
│ │ [보기 2] 결과 화면(완료 / 마감)          │ │  ← 둘 중 하나만 보임
│ └──────────────────────────────────────┘ │
└──────────────────────────────────────────┘
```

- 창은 페이지마다 **하나만** 만들고(처음 `open()` 때 `document.body` 맨 끝에 붙임), 다시 열 때는 재사용한다. `main`·`.apply`·`.quiz` 안에 넣지 않는다(`quiz.css`의 `.apply .quiz-notice`, `.quiz` 폭 제한 같은 기존 자손 규칙이 닿지 않게).
- 창 전체가 **하나의 세로 스크롤 상자**다(`dialog` 자체에 `overflow-y: auto`). 머리(`.application__head`)만 `position: sticky; top: 0`으로 위에 붙어 닫기 버튼이 항상 보인다. 신청하기 버튼은 **고정하지 않고 폼 맨 끝**에 둔다(아래 '스크롤 방식'에 이유).

### 390px (기본, 640px 미만): 화면 전체

| 속성 | 값 |
|---|---|
| 위치·크기 | `position: fixed; inset: 0; width: 100%; max-width: 100%; height: 100%; max-height: 100%; margin: 0` (브라우저 기본 `max-width/max-height: calc(100% - 6px - 2em)`를 덮어씀) |
| 테두리·모서리·그림자 | `border: 0`, 모서리 없음, 그림자 없음 |
| 배경·글자 | 배경 `var(--color-bg-surface)`, 글자 `var(--color-text)`, `font-family: var(--font-family-base)`, `font-size: var(--font-size-body)`, 줄 간격 1.6, `word-break: keep-all`, `overflow-wrap: break-word` |
| 안쪽 여백 | `padding: 0` (여백은 머리·본문이 각각 가짐) |
| 스크롤 | `overflow-y: auto`, `overscroll-behavior: contain`, `scroll-padding-top: var(--space-9)`(초점 이동 때 입력 칸이 붙은 머리 밑에 숨지 않게), `scroll-padding-bottom: var(--space-6)`. **`overflow-x: hidden`은 쓰지 않는다**(넘치면 원인을 고친다) |
| 머리 `.application__head` | `display: flex; align-items: center; justify-content: space-between; gap: var(--space-3)`, `padding: var(--space-2) var(--space-2) var(--space-2) var(--space-gutter)`(오른쪽은 닫기 버튼의 투명 터치 영역이 여백 역할), `background: var(--color-bg-surface)`, `border-bottom: 1px solid var(--color-line)`, `position: sticky; top: 0; z-index: 1`. 높이 약 68px(52 + 8 + 8) |
| 본문 `.application__body` | `padding: var(--space-5) var(--space-gutter)`, `padding-bottom: max(var(--space-6), env(safe-area-inset-bottom))`(홈 표시줄 위에 버튼이 놓이게). 390px 좌우 20px(16px 이상) |

### 640px 이상: 가운데 카드

| 속성 | 값 |
|---|---|
| 크기 | `width: calc(100% - var(--space-gutter) * 2)`, `max-width: var(--size-text-max)`(720px), `height: auto`, `max-height: calc(100% - var(--space-7) * 2)`(위아래 48px 이상 비움) |
| 위치 | `inset: 0; margin: auto`(가로·세로 가운데) |
| 모양 | `border-radius: var(--radius-card)`(24px), `box-shadow: var(--shadow-card)`, `overflow-y: auto`(긴 폼은 카드 안에서 스크롤) |
| 머리 | 안쪽 `var(--space-3) var(--space-3) var(--space-3) var(--space-6)` |
| 본문 | 안쪽 `var(--space-6)`(32px) 사방 |
| 신청하기 | 폭 100% 유지(PRD F-1), 높이 56px(기존 `.btn` ≥640px와 같음) |

- 960px 이상에서 따로 바뀌는 것은 없다(`--space-gutter`가 32px로 바뀌는 것은 토큰이 처리). 1280px에서도 카드 폭 720px.
- 카드 안 스크롤 막대는 브라우저 기본 모양 그대로(꾸미지 않음).

### 배경 덮개 `::backdrop`

- `.application::backdrop { background-color: var(--color-bg-inverse); opacity: 0.5; }` — 색은 토큰만, 투명도 숫자 `0.5`는 V4-D8 예외.
- 390px에서는 창이 화면을 다 덮어 덮개가 보이지 않는다. 640px 이상에서만 카드 뒤 페이지가 어둡게 비친다.
- 덮개를 눌러도 **창을 닫지 않는다**(입력 중 실수로 닫히는 것 방지). 닫는 방법은 닫기 버튼·Esc·결과 화면 [닫기](PRD F-3).
- 참고: 일부 옛 브라우저 버전은 `::backdrop`에서 `:root` 변수를 읽지 못해 덮개가 투명해진다. 이때도 카드 그림자로 창이 구분되므로 대체 색(직접 값)을 넣지 않는다.

### 뒤 페이지 스크롤 막기

- 창이 열려 있는 동안 `application.js`가 `<html>`에 `application-lock` 클래스를 붙이고, 닫을 때 뗀다. CSS: `.application-lock { overflow: hidden; }`. 기존 선택자와 겹치지 않는 새 이름이고 창이 열렸을 때만 효과가 있다.

### 스크롤 방식 — 390×700 화면에서 (대략 높이)

| 구획 | 높이(약) |
|---|---|
| 머리(붙음) | 68px |
| 본문 위 여백 | 24px |
| 이름: 라벨 27 + 힌트 22 + 간격 8 + 입력 52 | 109px |
| 칸 사이 | 24px |
| 휴대폰 | 109px |
| 칸 사이 | 24px |
| 출산 후 경과: 제목 27 + 간격 8 + 52×4 + 8×3 | 267px |
| 칸 사이 | 24px |
| 관심 제품: 제목 27 + 8 + 52×3 + 8×2 | 207px |
| 칸 사이 | 24px |
| 동의 줄 52 + 간격 8 + 동의 아래 한 줄(2줄) 45 | 105px |
| 신청하기 위 간격 + 버튼 | 24 + 52px |
| 본문 아래 여백 | 32px |
| **합계** | **약 1,090px** (안내 상자·칸 오류가 보이면 더 길어짐) |

- 700px 화면에서는 처음에 이름·휴대폰·출산 후 경과 일부까지 보이고, **약 390px를 내려야 신청하기 버튼이 나온다**. 이것을 정상으로 본다.
- **신청하기 버튼을 화면 아래에 고정하지 않는 이유**: ① 키패드가 뜨면 고정 버튼이 키패드 위로 올라와 입력 칸·선택 버튼을 가린다(390×700에서 키패드 약 300px + 고정 버튼 약 84px이면 보이는 높이가 약 250px로 줄어듦). ② PRD F-1 순서상 안내 상자(중복·실패)가 버튼 **바로 위**에 있어야 한다.
- 머리만 붙여 둔다(약 68px). 키패드가 떠 있을 때 남는 높이는 약 330px(700 − 키패드 약 300 − 머리 68)이고, 라벨 + 입력 칸(52px)이 그 안에 들어간다. 초점 이동 때 칸이 머리 밑에 숨지 않도록 창에 `scroll-padding-top: var(--space-9)`(96px), 입력 칸에 `scroll-margin-block: var(--space-6)`을 둔다.
- 칸 오류로 첫 번째 틀린 칸에 초점을 옮길 때 `application.js`는 `el.focus()`만 부르고(브라우저가 스크롤) 직접 `scrollTo` 계산을 하지 않는다. 라디오 묶음이 틀렸으면 그 묶음의 첫 라디오에 초점을 준다.

---

## V4-D2. 칸별 모양

공통: 칸 하나 = `div.application__field`(텍스트 입력), `fieldset.application__group`(라디오 묶음 2개), `div.application__group`(동의 — legend가 필요 없어 fieldset을 쓰지 않음, V4-D7). 칸 사이 `margin-top: var(--space-5)`(첫 칸 0). 라벨·제목 → 입력/보기 사이 `var(--space-2)`.

### 1) 라벨·제목·힌트

| 요소 | 클래스 | 크기 | 굵기 | 줄 간격 | 색 |
|---|---|---|---|---|---|
| 칸 이름(label, legend) | `.application__label` | `--font-size-body`(16→18px) | `--font-weight-bold` | 1.5 | `--color-text` |
| 힌트 `20자 이내`, `010-0000-0000` | `.application__hint` | `--font-size-small`(14→15px) | `--font-weight-medium` | 1.6 | `--color-text-muted` |

- 칸 이름은 `display: block; margin: 0`. 힌트는 `margin: 0`.
- 힌트는 **placeholder가 아니라** 라벨 아래 보이는 글자(`p`)다(입력하면 사라지는 placeholder는 쓰지 않는다. 기존 퀴즈 `quiz-hint`와 같은 방식). 입력의 `aria-describedby`로 연결.
- fieldset·legend 기본 모양을 없앤다: `.application__group { margin: 0; padding: 0; border: 0; min-width: 0; }` (div에도 같이 적용돼도 문제없음), legend에는 `.application__label`과 함께 `padding: 0`.

### 2) 텍스트 입력 (이름 · 휴대폰) `.application__input`

| 상태 | 모양 |
|---|---|
| 기본 | `display: block; width: 100%; min-height: 52px; margin-top: var(--space-2)`, 안쪽 `var(--space-3) var(--space-4)`, 배경 `var(--color-bg-surface)`, 테두리 `2px solid var(--color-brand-strong)`(surface 위 6.0:1, 칸 경계 3:1 이상), 모서리 `var(--radius-box)`, 글자 `--font-size-body`(**16px 이상 → iOS 자동 확대 없음**), `font-family: inherit`, 글자색 `--color-text`, `scroll-margin-block: var(--space-6)` |
| 초점 `:focus-visible` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)`. 입력 칸은 터치로 눌러도 `:focus-visible`이 켜지므로 링이 보인다(정상) |
| 오류 `[aria-invalid="true"]` | 테두리 굵기 `3px`(색은 그대로 brand-strong) + 칸 바로 아래 오류 안내 상자(아래 5번). **색을 바꾸지 않는다** — 굵어진 테두리 + `i` 아이콘 + 문장으로 구분 |
| 비활성 | 없음(보내는 중에도 입력 칸은 막지 않음. 두 번 보내기는 신청하기 버튼 비활성으로 막음) |

- 이름: `type="text" autocomplete="name"`. `maxlength`는 **쓰지 않는다**(21자 이상일 때 "이름을 입력해 주세요"가 나와야 하고, `maxlength`는 코드 포인트가 아닌 UTF-16 단위로 세어 규칙과 어긋남).
- 휴대폰: `type="tel" inputmode="numeric" autocomplete="tel-national"`. 입력 중 자동으로 하이픈을 넣지 않는다(정규화는 규칙 파일이 저장 직전에 함).
- 오른쪽 단위 글자·지우기 버튼 없음.

### 3) 큰 라디오 선택 버튼 (출산 후 경과 4개 · 관심 제품 3개) `.application__choice`

구조: `<label class="application__choice">` 안에 `<input type="radio" class="application__choice-input">` + `<span class="application__choice-box">`. 진짜 라디오는 눈에서 감추되(투명, 1px) **초점·키보드·화면 읽기는 그대로** 받는다. 눈에 보이는 상자는 `span`이 그린다.

- 묶음 `.application__choices`: `display: flex; flex-direction: column; gap: var(--space-2); margin-top: var(--space-2)`. 데스크톱도 세로 한 줄(PRD F-1 "세로로 쌓은").
- `.application__choice`: `position: relative; display: block`.
- `.application__choice-input`: `position: absolute; top: 0; left: 0; width: 1px; height: 1px; margin: 0; opacity: 0;` (`display: none`·`visibility: hidden` 금지 — 키보드로 못 감)
- `.application__choice-box`: `display: flex; align-items: center; gap: var(--space-3); min-height: 52px; padding: var(--space-3) var(--space-4); background: var(--color-bg-surface); border: 2px solid var(--color-brand-accent); border-radius: var(--radius-box); color: var(--color-text); font-size: var(--font-size-body); font-weight: var(--font-weight-medium); line-height: 1.4; cursor: pointer; transition: background-color 150ms, border-color 150ms; -webkit-tap-highlight-color: transparent;`
- 상자 왼쪽 표시 원 `.application__choice-box::before`: `content: ""`, 지름 `var(--space-5)`(24px), `flex: none`, `display: inline-flex; align-items: center; justify-content: center`, `border: 2px solid var(--color-brand-strong)`, `border-radius: var(--radius-round)`, 배경 `var(--color-bg-surface)`.

| 상태 | 선택자 | 상자 | 표시 원 | 글자 |
|---|---|---|---|---|
| 미선택 | 기본 | 배경 surface, 테두리 2px `--color-brand-accent`(장식선, 퀴즈 보기와 같음) | **속 빈 원**(테두리 brand-strong, surface 위 6.0:1) | medium |
| 선택 | `.application__choice-input:checked + .application__choice-box` | 배경 `--color-bg-tint`, 테두리 2px `--color-brand-strong` | **채운 원 + ✓**: 배경 `--color-brand-strong`, `content: "✓"`, 글자 `--color-text-on-brand`, `--font-size-small`, `--font-weight-bold` | `--font-weight-bold` |
| 마우스 올림 | `@media (hover: hover)` 안에서 `.application__choice:hover .application__choice-box` | 배경 `--color-bg-tint` | 그대로 | 그대로 |
| 누름 | `.application__choice:active .application__choice-box` | 배경 tint, 테두리 brand-strong, `transform: translateY(1px)` | 그대로 | 그대로 |
| 키보드 포커스 | `.application__choice-input:focus-visible + .application__choice-box` | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` | 그대로 | 그대로 |
| 오류(묶음) | `.application__group.is-invalid .application__choice-box` | 테두리 굵기 `3px`(색 그대로) | 그대로 | 그대로 + 묶음 아래 오류 안내 상자 |

- 선택/미선택은 **표시 원의 모양(빈 원 ↔ 채운 원 + ✓)과 글자 굵기**로 구분한다. 배경색 변화는 덧붙는 단서일 뿐이다(흑백으로 봐도 구분됨).
- 상자 테두리 `--color-brand-accent`는 surface 위 약 2.5:1이라 3:1에 못 미친다. 그래서 **누를 수 있다는 경계 표시는 표시 원(6.0:1)이 맡는다**(V4-D10 불일치 메모 4).
- 라디오 이름: `name="postpartum"`(값 `6주 이내` / `6주~3개월` / `3~6개월` / `6~12개월` — PRD V4-C 표기 그대로), `name="product"`(값 `panty` / `bellyband` / `undecided`, 보이는 글자는 `하이웨스트 세미보정 팬티` / `산후 벨리밴드형 보정밴드` / `아직 모르겠어요`).
- 키보드: 라디오 기본 동작(Tab으로 묶음에 들어가고, 방향키로 선택 이동). 따로 만들지 않는다.
- 미리 선택: 랜딩에서 열면 `undecided`, 퀴즈 결과에서 열면 추천 제품에 `checked`(PRD E-5). 출산 후 경과는 미리 고르지 않는다(가정 C1).

### 4) 동의 체크 줄 `.application__agree` (label 전체 누르기)

구조: `<label class="application__agree">` 안에 `<input type="checkbox" class="application__agree-input">` + `<span class="application__agree-text">개인정보 수집·이용에 동의해요 (필수)</span>`.

- `.application__agree`: `display: flex; align-items: center; gap: var(--space-3); min-height: 52px; padding: var(--space-3) var(--space-4); background: var(--color-bg-surface); border: 2px solid var(--color-brand-accent); border-radius: var(--radius-box); cursor: pointer; transition: background-color 150ms, border-color 150ms; -webkit-tap-highlight-color: transparent;` — **줄 전체(글자 포함)가 눌리는 영역**.
- 체크박스는 브라우저 기본 모양을 쓰되 크기·색만 맞춘다: `width: var(--space-5); height: var(--space-5); margin: 0; flex: none; accent-color: var(--color-brand-strong);`. 눈에서 감추지 않는다(체크 표시가 상태를 모양으로 보여 줌).
- 글자: `--font-size-body`, `--font-weight-medium`, 줄 간격 1.4, `--color-text`.

| 상태 | 모양 |
|---|---|
| 해제 | 빈 체크박스 |
| 체크 | 체크박스에 ✓(브라우저 기본, accent-color brand-strong) + 줄 배경 `--color-bg-tint`, 테두리 2px `--color-brand-strong`. 부모 label은 `:checked`로 고를 수 없으므로 **`application.js`가 체크 상태에 맞춰 label에 `.is-checked`를 붙였다 뗀다** |
| 마우스 올림 | `@media (hover: hover)`에서 배경 tint |
| 키보드 포커스 | `.application__agree-input:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` (체크박스 자체에 링) |
| 오류 | label에 `.is-invalid` → 테두리 `3px` + 줄 바로 아래 오류 안내 상자 |

- **순서**: 동의 줄 → 오류 상자(오류 때만) → 동의 아래 한 줄. 오류가 없으면 동의 아래 한 줄이 줄 바로 아래에 온다(PRD V4-B "동의 칸 아래 한 줄"), 오류가 있으면 오류가 줄 바로 아래(PRD F-3 "틀린 칸마다 바로 아래").
- **동의 아래 한 줄** `.application__privacy`: `margin: var(--space-2) 0 0`, `--font-size-small`, `--font-weight-medium`, 줄 간격 1.6, `--color-text-muted`(surface 위 6.3:1). 체크박스 `aria-describedby`에 연결.

### 5) 칸 아래 오류 안내 `.application__error`

- **기존 '준비 중' 안내 상자 모양**(`--color-bg-tint` 배경, `--radius-box` 모서리, 작은 글씨)을 토큰으로 다시 정의한다. `.apply-notice`를 재사용하지 않는 이유는 V4-D10 불일치 메모 2.
- `display: flex; align-items: flex-start; gap: var(--space-3); margin: var(--space-2) 0 0; padding: var(--space-3) var(--space-4); border-radius: var(--radius-box); background: var(--color-bg-tint); color: var(--color-text); font-size: var(--font-size-small); font-weight: var(--font-weight-medium); line-height: 1.5; animation: application-fade 200ms;`
- 왼쪽 `::before` 원 안 `i`: `content: "i"`, 지름 `var(--space-5)`, `flex: none`, `display: inline-flex; align-items: center; justify-content: center`, 배경 `var(--color-brand-strong)`, 글자 `var(--color-text-on-brand)`, `--font-size-small`, `--font-weight-bold`, `border-radius: var(--radius-round)`. (v2 `quiz-notice`·v3 `rating__error`와 같은 아이콘)
- **빨간색·경고 삼각형·새 오류색 없음.** 오류는 ① 굵어진 테두리 ② `i` 아이콘 상자 ③ 문장 ④ `aria-invalid`로 알린다.
- 평소 `hidden`. 칸을 고치면(입력·선택·체크가 바뀌는 순간) 그 칸의 안내만 `hidden` + 글자 비우기 + `aria-invalid` 제거 + `.is-invalid` 제거.
- 대비: text / tint 6.9:1, `i` 글자 / brand-strong 6.2:1.

### 6) 칸 밖 안내 상자 (중복 · 실패) `.application__notice`

- 위치: 동의 아래 한 줄 다음, 신청하기 버튼 바로 위. 모양은 5번 `.application__error`와 **완전히 같다**(같은 규칙을 두 선택자에 함께 씀). 여백만 다름: 바깥 `.application__status`가 `margin-top: var(--space-5)`, 안내 상자 `margin: 0`, 신청하기 버튼 `margin-top: var(--space-3)`(안내가 없어도 같은 간격 → 버튼 위 총 36px. 안내가 없을 때 `.application__status` 높이 0).
- 읽기 영역: 바깥 `div.application__status[role="status"][aria-live="polite"]`는 **늘 DOM에 있고 숨기지 않는다**(빈 상태 높이 0). 안쪽 `p.application__notice`의 `hidden`과 글자만 바꾼다(V3-D4와 같은 이유: `hidden` 요소 자체가 `role="status"`이면 알림이 안 울릴 수 있음).
- 나타날 때 200ms 서서히(`application-fade`). 움직임 줄이기 설정이면 즉시.
- 신청하기를 다시 누르면 안내를 숨기고 보내기 시작. 결과가 같으면 다시 나타남(읽기 프로그램에 다시 알리려고 글자를 비웠다가 채운다).

### 7) 신청하기 버튼 `.application__submit`

| 상태 | 모양 |
|---|---|
| 기본 | `display: flex; align-items: center; justify-content: center; width: 100%; min-height: 52px; margin: var(--space-3) 0 0; padding: var(--space-2) var(--space-5); border: 0; border-radius: var(--radius-pill); background: var(--color-brand); color: var(--color-text-on-brand); box-shadow: var(--shadow-button); font-family: inherit; font-size: var(--font-size-button); font-weight: var(--font-weight-bold); line-height: 1.3; text-align: center; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; transition: background-color 150ms, box-shadow 150ms;` (흰 글자 / brand 4.75:1) |
| 마우스 올림 | `@media (hover: hover)`에서 배경 `--color-brand-strong`(6.2:1) |
| 누름 | 배경 brand-strong, `box-shadow: none`, `transform: translateY(1px)` |
| 키보드 포커스 | `outline: var(--focus-ring); outline-offset: var(--focus-offset)` |
| 보내는 중(비활성) `:disabled` (올림·누름 포함) | `disabled` + 글자 **"신청하는 중이에요"**, 배경 `--color-state-disabled-bg`, 글자 `--color-state-disabled-text`(4.79:1), 그림자 없음, 이동 없음, `cursor: not-allowed` |
| ≥640px | `min-height: 56px`(기존 `.btn`과 같음) |

- 글자가 "신청하기" ↔ "신청하는 중이에요"로 바뀌어도 폭 100%라 버튼이 흔들리지 않는다.
- 결과가 중복·실패로 오면 `disabled`를 풀고 글자를 "신청하기"로 되돌린 뒤 **이 버튼에 초점을 둔다**(보내는 중 `disabled`로 초점이 빠졌을 수 있음).
- 기존 `.btn`·`.btn--primary`·`.quiz-btn`은 붙이지 않는다(`quiz.html`에는 base.css가 없고, `.btn:disabled` 규칙과 섞이지 않게).

### 8) 닫기 버튼 `.application__close` (머리 오른쪽)

- `flex: none; width: 52px; height: 52px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: var(--radius-pill); background: transparent; color: var(--color-text); cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; transition: background-color 150ms;`
- 안에 X 모양 SVG `.application__close-icon`: `display: block; width: var(--space-5); height: var(--space-5); fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round;`(전역 `svg { height: auto }`를 이기도록 폭·높이 명시). `viewBox="0 0 24 24"`, `aria-hidden="true" focusable="false"`. 버튼 이름은 `aria-label="닫기"`.
- 마우스 올림(`hover: hover`)·누름: 배경 `--color-bg-tint`. 포커스: `--focus-ring` + `--focus-offset`.
- X 선 / surface 8.6:1.

### 9) 완료 화면 · 마감 화면 `.application__result`

폼 보기를 `hidden`으로 숨기고 같은 자리(본문)에 결과 보기를 보인다. 머리(제목 "체험단 신청" + 닫기)는 그대로.

| 요소 | 클래스 | 모양 |
|---|---|---|
| 결과 묶음 | `.application__result` | `display: flex; flex-direction: column; align-items: stretch; text-align: center; padding-block: var(--space-6)` |
| 큰 문장 "신청이 완료됐어요" / "모집이 마감됐어요" | `.application__result-title` | `--font-size-h3`(18→22px), `--font-weight-bold`, 줄 간격 1.45, `--color-text`, `margin: 0`. `tabindex="-1"`(초점 받기용, `:focus { outline: none }`) |
| 보조 줄 "선정 발표일: 추후 안내 예정" (완료만) | `.application__result-sub` | `margin: var(--space-2) 0 0`, `--font-size-body`, `--font-weight-regular`, 줄 간격 1.6, `--color-text-muted`. 마감 화면에서는 `hidden` |
| [닫기] 버튼 | `.application__submit.application__result-close` | 7번 신청하기와 같은 모양(폭 100%), 글자 "닫기". `.application__result-close { margin-top: var(--space-6); }` |

- 아이콘·그림·축하 효과·색 배지 없음(새 문구·꾸밈 금지). 완료와 마감은 **글자로만** 구분.
- 완료 화면에서 [닫기]를 누르면 창이 닫히고 폼 값은 이미 지워져 있다(PRD F-3). 다시 열면 폼 보기로 시작(마감이면 마감 화면).
- 마감 화면은 ① 열 때 이미 마감 ② 열린 채로 마감 시각이 지남(1초마다 확인) ③ 저장 담당이 '마감' 응답 — 세 경우 모두 같은 모양.

---

## V4-D3. 열고 닫을 때 · 상태별 화면

| 상태 | 폼 보기 | 결과 보기 | 초점 |
|---|---|---|---|
| 열기(진행 중) | 보임. 칸 오류·안내 모두 숨김. 제품 미리 선택 | 숨김 | 제목 `h2`(`tabindex="-1"`). 첫 칸에 바로 두지 않는 이유: 390px에서 열자마자 키패드가 떠 화면 절반을 가리기 때문 |
| 열기(이미 마감) | 숨김 | 마감 화면 | 결과 큰 문장 |
| 칸 오류 | 그대로. 틀린 칸마다 오류 상자 + 굵은 테두리 | 숨김 | 첫 번째 틀린 칸(라디오 묶음이면 첫 라디오) |
| 칸 고침 | 그 칸 오류만 사라짐 | — | 그대로 |
| 보내는 중 | 신청하기 비활성 + "신청하는 중이에요". 칸은 그대로 입력 가능 | 숨김 | 그대로 |
| 완료 | 숨김(값은 지움) | 완료 화면 | 결과 큰 문장 |
| 중복 / 실패 | 그대로(입력 유지), 안내 상자에 문구 | 숨김 | 신청하기 버튼 |
| 저장 담당 '마감' / 열린 채 마감 | 숨김 | 마감 화면 | 결과 큰 문장 |
| 닫기(닫기 버튼·Esc·결과의 [닫기]) | — | — | 창을 연 '체험단 신청하기' 버튼으로 돌려줌. `application-lock` 제거 |

- 열고 닫을 때 움직임 효과는 없다(즉시). 오류·안내 상자만 200ms 서서히.
- 중복·실패로 폼이 그대로일 때 오류가 아닌 칸은 표시를 바꾸지 않는다.
- 완료 전에 창을 닫았다 다시 열면: PRD에 적혀 있지 않아 **입력값 유지**로 정했다(실패 때 입력 유지와 같은 방향). 칸 오류·안내 상자는 다시 열 때 숨긴다(V4-D10 남은 문제 4).

---

## V4-D4. 글자 스타일 · 대비 (`--color-bg-surface` 위, 상자 안은 tint 위)

| 문구 | 클래스 | 크기 | 굵기 | 색 | 대비 |
|---|---|---|---|---|---|
| 제목 "체험단 신청" | `.application__title` | `--font-size-h3`(18→22px), 줄 간격 1.45, `margin: 0` | bold | `--color-text` | 8.6:1 |
| 칸 이름 | `.application__label` | `--font-size-body`(16→18px) | bold | `--color-text` | 8.6:1 |
| 힌트 | `.application__hint` | `--font-size-small`(14→15px) | medium | `--color-text-muted` | 6.3:1 |
| 입력 글자 | `.application__input` | `--font-size-body` | regular | `--color-text` | 8.6:1 |
| 선택 버튼 글자(미선택) | `.application__choice-box` | `--font-size-body` | medium | `--color-text` | 8.6:1 |
| 선택 버튼 글자(선택) | 〃 | 〃 | bold | `--color-text` / tint | 6.9:1 |
| 동의 글자 | `.application__agree-text` | `--font-size-body` | medium | `--color-text` | 8.6:1 (체크 시 tint 위 6.9:1) |
| 동의 아래 한 줄 | `.application__privacy` | `--font-size-small` | medium | `--color-text-muted` | 6.3:1 |
| 오류·안내 상자 | `.application__error`, `.application__notice` | `--font-size-small` | medium | `--color-text` / tint | 6.9:1 |
| 신청하기·결과 닫기 | `.application__submit` | `--font-size-button`(17→18px) | bold | on-brand / brand | 4.75:1 (올림 6.2:1, 비활성 4.79:1) |
| 결과 큰 문장 | `.application__result-title` | `--font-size-h3` | bold | `--color-text` | 8.6:1 |
| 결과 보조 줄 | `.application__result-sub` | `--font-size-body` | regular | `--color-text-muted` | 6.3:1 |

- **입력·누르는 요소 안 글자는 모두 16px 이상**(`--font-size-body` 최소 16px, 버튼 17px). 14px(`--font-size-small`)는 힌트·동의 아래 한 줄·안내 상자처럼 보조 글자에만 쓴다(v3와 같은 기준).
- 대비 계산은 V3-D3과 같다(surface L≈0.977, tint≈0.769, brand-strong≈0.121, text-muted≈0.112, text≈0.069; 흰색 / brand·brand-strong·disabled는 design-system 3장 값). 경계선: 입력 테두리·표시 원·포커스 링 brand-strong / surface 6.0:1(3:1 이상).
- `--color-brand-accent`는 글자에 쓰지 않는다(선택 상자·동의 줄 테두리 장식에만).

---

## V4-D5. 문구 (PRD V4-F-2 그대로 — 바꾸지 않음)

| 위치 | 화면에 넣는 글자 (글자 그대로) | 출처 |
|---|---|---|
| 동의 아래 한 줄 | `체험단 선정 연락을 위해 이름 · 휴대폰 번호를 받습니다. 보관 기간: 추후 안내 예정` | F-2 |
| 이름 오류 | `이름을 입력해 주세요` | F-2 |
| 휴대폰 오류 | `휴대폰 번호를 확인해 주세요` | F-2 |
| 동의 오류 | `개인정보 수집에 동의해 주세요` | F-2 |
| 경과 오류 | `출산 후 경과를 골라 주세요` | F-2 |
| 제품 오류 | `관심 제품을 다시 골라 주세요` | F-2 |
| 중복 (안내 상자) | `이미 신청하셨어요. 선정 결과를 기다려 주세요` | F-2 |
| 저장 실패 (안내 상자) | `잠시 후 다시 시도해 주세요` | F-2 |
| 보내는 중 (버튼) | `신청하는 중이에요` | F-2 |
| 완료 화면 | `신청이 완료됐어요` / `선정 발표일: 추후 안내 예정` / 버튼 `닫기` | F-2 |
| 마감 화면 | `모집이 마감됐어요` / 버튼 `닫기` | F-2 |
| 동의 체크 글자 | `개인정보 수집·이용에 동의해요 (필수)` | F-2 |

F-2 표 밖이지만 PRD 다른 곳에 정해진 글자(새로 만든 것 아님):

| 위치 | 글자 | 출처 |
|---|---|---|
| 창 제목 | `체험단 신청` | F-1("제안") |
| 신청 버튼 | `신청하기` | F-1 |
| 닫기 버튼 이름(aria-label) | `닫기` | F-1·F-2 |
| 칸 이름 | `이름(또는 닉네임)` / `휴대폰` / `출산 후 경과` / `관심 제품` | V4-B |
| 힌트 | `20자 이내` / `010-0000-0000` | F-1, C2 |
| 경과 보기 | `6주 이내` / `6주~3개월` / `3~6개월` / `6~12개월` | V4-C |
| 제품 보기 | `하이웨스트 세미보정 팬티` / `산후 벨리밴드형 보정밴드` / `아직 모르겠어요` | V4-C 해석 4, C6 |

- 문구 원본은 규칙 파일의 `MESSAGES`·`POSTPARTUM_OPTIONS`·`PRODUCT_OPTIONS`(PRD E-2)다. `application.js`는 가능한 한 거기서 글자를 가져온다(같은 글자를 두 곳에 적지 않기). 위 표는 검토용 대조표다.
- 이 표 밖의 글자(격려·감사·효과 설명·가격·인원 숫자·날짜·필수 별표, 동의 묶음 제목 등)는 넣지 않는다. 필수 표시는 동의 글자의 `(필수)`와 입력 요소의 `required` 속성(읽기 프로그램용)뿐이다.

---

## V4-D6. 접근성

| 항목 | 정한 것 |
|---|---|
| 창 이름 | `<dialog aria-labelledby="application-title">`, 제목 `h2#application-title`. `showModal()`로 열어 뒤 페이지는 자동으로 막힘 |
| 초점 | 열 때 제목, 결과 화면이 되면 결과 큰 문장, 칸 오류 때 첫 틀린 칸, 중복·실패 때 신청하기 버튼, 닫을 때 연 버튼(V4-D3) |
| 포커스 링 | 누르는 요소·입력 모두 `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }`. 숨긴 라디오는 바로 뒤 `.application__choice-box`에 링. 제목·결과 문장(`tabindex="-1"`)은 `:focus { outline: none }`(프로그램이 옮긴 초점, 기존 `quiz-title`과 같음). base.css의 전역 `:focus` 규칙에 기대지 않고 우리 선택자에 직접 적는다(퀴즈 페이지엔 base.css가 없음) |
| 포커스 링 잘림 | 링이 6px(3+3) 밖으로 나간다. 본문 좌우 여백 20px 이상, 선택 상자 사이 8px라 잘리지 않는다. 스크롤 맨 위 칸의 링이 붙은 머리에 가리지 않는지 시각 점검 7번 |
| 라벨 | 입력은 `<label for>`, 라디오·체크는 `<label>`이 감쌈, 라디오 묶음 2개는 `<fieldset>` + `<legend>` |
| 오류 연결 | 틀린 칸: 입력 / 묶음 안 모든 라디오 / 체크박스에 `aria-invalid="true"`. 오류 문단 id를 `aria-describedby`에 **오류가 있을 때만 덧붙이고** 고치면 뺀다(숨긴 문단을 연결해 두면 옛 글자가 읽힐 수 있음). 라디오 묶음은 `fieldset`에도 같은 id를 `aria-describedby`로 덧붙인다 |
| 살아 있는 영역 | `div.application__status[role=status][aria-live=polite]`(안내 상자), `div.application__result-live[role=status][aria-live=polite]`(결과 문장). **둘 다 처음부터 DOM에 있고 숨기지 않는다.** 결과 화면은 안쪽 보기의 `hidden`을 푼 **다음** 글자를 넣는다 |
| 누르는 크기 | 선택 상자·동의 줄·입력·닫기·신청하기·결과 [닫기] 모두 높이 52px 이상(신청하기·결과 닫기 ≥640px 56px). 모두 세로 쌓기라 360px에서도 줄지 않는다. 48px 미만 없음 |
| 글자 크기 | 입력·보기·버튼 글자 16px 이상 |
| 색만으로 구분 금지 | 선택: 표시 원 빈/채움+✓, 굵기. 오류: 테두리 굵기 + `i` 상자 + 문장. 체크: 체크 표시. 비활성: 글자 바뀜("신청하는 중이에요") |
| 키보드 | Tab 순서 = 화면 순서(닫기 → 이름 → 휴대폰 → 경과 묶음 → 제품 묶음 → 동의 → 신청하기). Esc = 닫기(`cancel` 이벤트를 받아 닫기 처리와 같게, 초점 되돌림) |
| 움직임 줄이기 | `@media (prefers-reduced-motion: reduce)`: 오류·안내 상자 나타남 효과 없음, 누름 1px 이동 없음, 색 전환 150ms만 |

---

## V4-D7. CSS 클래스 규약 · `application.js`가 만드는 마크업

### 클래스 목록 (BEM, 모두 `application` 접두어)

| 클래스 | 쓰임 |
|---|---|
| `.application` | `<dialog>` 자체(블록). 크기·스크롤·배경 |
| `.application__head` | 머리(붙음) |
| `.application__title` | 제목 h2 |
| `.application__close`, `.application__close-icon` | 닫기 버튼, X SVG |
| `.application__body` | 본문(여백) |
| `.application__form` | `<form novalidate>` 폼 보기 |
| `.application__field` | 텍스트 칸 하나(라벨+힌트+입력+오류) |
| `.application__group` | 라디오 묶음 `<fieldset>` 2개 + 동의 `<div>`. 수정자 `.is-invalid` |
| `.application__label` | label·legend 글자 |
| `.application__hint` | 힌트 |
| `.application__input` | 텍스트 입력 |
| `.application__choices` | 선택 상자 묶음 |
| `.application__choice`, `__choice-input`, `__choice-box` | 큰 라디오 한 개(label / 숨긴 라디오 / 보이는 상자) |
| `.application__agree`, `__agree-input`, `__agree-text` | 동의 줄. 수정자 `.is-checked`, `.is-invalid` |
| `.application__privacy` | 동의 아래 한 줄 |
| `.application__error` | 칸 아래 오류 상자 |
| `.application__status` | 안내 상자를 담는 읽기 영역 |
| `.application__notice` | 칸 밖 안내 상자(중복·실패) |
| `.application__submit` | 신청하기(결과의 [닫기]도 같은 모양) |
| `.application__result-live` | 결과를 담는 읽기 영역 |
| `.application__result`, `__result-title`, `__result-sub`, `__result-close` | 결과 보기 |
| `.application-lock` | `<html>`에 붙여 뒤 페이지 스크롤 막기(창이 열린 동안만) |
| `@keyframes application-fade` | 오류·안내 상자 나타남 200ms (`opacity 0 → 1`) |

- 상태 수정자는 `.is-invalid`, `.is-checked` 둘만. 그 밖의 상태는 `:checked`, `:disabled`, `[aria-invalid="true"]`, `[hidden]`으로 표현한다(`[aria-invalid="true"]`는 `.application__input[aria-invalid="true"]`처럼 우리 클래스와 붙여서만).
- 동작용 연결은 클래스가 아니라 `data-application-*` 속성으로 한다(아래 마크업). CSS는 `data-` 속성을 선택자로 쓰지 않는다.

### 마크업 (이대로 만든다)

```html
<dialog class="application" id="application-dialog" aria-labelledby="application-title" data-application>
  <header class="application__head">
    <h2 class="application__title" id="application-title" tabindex="-1">체험단 신청</h2>
    <button type="button" class="application__close" aria-label="닫기" data-application-close>
      <svg class="application__close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 6l12 12M18 6L6 18"/>
      </svg>
    </button>
  </header>

  <div class="application__body">
    <!-- 보기 1: 폼 -->
    <form class="application__form" novalidate data-application-form>
      <div class="application__field">
        <label class="application__label" for="application-name">이름(또는 닉네임)</label>
        <p class="application__hint" id="application-name-hint">20자 이내</p>
        <input class="application__input" id="application-name" name="name" type="text"
               autocomplete="name" required aria-describedby="application-name-hint">
        <p class="application__error" id="application-name-error" hidden></p>
      </div>

      <div class="application__field">
        <label class="application__label" for="application-phone">휴대폰</label>
        <p class="application__hint" id="application-phone-hint">010-0000-0000</p>
        <input class="application__input" id="application-phone" name="phone" type="tel"
               inputmode="numeric" autocomplete="tel-national" required
               aria-describedby="application-phone-hint">
        <p class="application__error" id="application-phone-error" hidden></p>
      </div>

      <fieldset class="application__group" id="application-postpartum">
        <legend class="application__label">출산 후 경과</legend>
        <div class="application__choices">
          <label class="application__choice">
            <input class="application__choice-input" type="radio" name="postpartum" value="6주 이내" required>
            <span class="application__choice-box">6주 이내</span>
          </label>
          <!-- 같은 모양으로 3개 더: 6주~3개월 / 3~6개월 / 6~12개월 (value = 보이는 글자) -->
        </div>
        <p class="application__error" id="application-postpartum-error" hidden></p>
      </fieldset>

      <fieldset class="application__group" id="application-product">
        <legend class="application__label">관심 제품</legend>
        <div class="application__choices">
          <label class="application__choice">
            <input class="application__choice-input" type="radio" name="product" value="panty">
            <span class="application__choice-box">하이웨스트 세미보정 팬티</span>
          </label>
          <!-- 같은 모양으로 2개 더: bellyband = 산후 벨리밴드형 보정밴드 / undecided = 아직 모르겠어요 -->
        </div>
        <p class="application__error" id="application-product-error" hidden></p>
      </fieldset>

      <div class="application__group">
        <label class="application__agree">
          <input class="application__agree-input" id="application-agree" name="agree" type="checkbox"
                 required aria-describedby="application-privacy">
          <span class="application__agree-text">개인정보 수집·이용에 동의해요 (필수)</span>
        </label>
        <p class="application__error" id="application-agree-error" hidden></p>
        <p class="application__privacy" id="application-privacy">체험단 선정 연락을 위해 이름 · 휴대폰 번호를 받습니다. 보관 기간: 추후 안내 예정</p>
      </div>

      <div class="application__status" role="status" aria-live="polite">
        <p class="application__notice" hidden data-application-notice-box></p>
      </div>

      <button type="submit" class="application__submit" data-application-submit>신청하기</button>
    </form>

    <!-- 보기 2: 결과 (완료 / 마감). 바깥 읽기 영역은 숨기지 않는다 -->
    <div class="application__result-live" role="status" aria-live="polite">
      <div class="application__result" hidden data-application-result>
        <p class="application__result-title" tabindex="-1" data-application-result-title></p>
        <p class="application__result-sub" hidden data-application-result-sub></p>
        <button type="button" class="application__submit application__result-close" data-application-close>닫기</button>
      </div>
    </div>
  </div>
</dialog>
```

`application.js` 담당(builder-B)에게:
1. 동의 묶음은 `<fieldset>`이 아니라 `<div class="application__group">`이고 legend가 없다(F-2에 없는 묶음 제목을 만들지 않으려고. 체크박스 하나라 자기 label로 이름이 충분함).
2. 결과 큰 문장·보조 줄은 **처음엔 비어 있다**. 결과가 정해지면 ① 폼 `hidden` ② `.application__result`의 `hidden` 해제 ③ 큰 문장 글자 넣기(완료면 보조 줄 `hidden` 해제 + 글자) ④ 큰 문장에 초점. 폼으로 돌아갈 때 결과 글자를 비우고 다시 `hidden`.
3. 안내 상자로 다시 알릴 때: `textContent = ''` → `hidden = false` → 다음 틱에 글자 넣기.
4. 오류 표시: 입력은 `aria-invalid="true"` + describedby에 `-error` id 덧붙이기. 라디오 묶음은 `fieldset.is-invalid` + 묶음 안 모든 라디오에 `aria-invalid` + fieldset describedby. 동의는 `label.application__agree.is-invalid` + 체크박스 `aria-invalid` + describedby에 `application-agree-error` 덧붙이기(`application-privacy`는 늘 유지).
5. 동의 체크가 바뀔 때마다 `label.application__agree`의 `.is-checked`를 맞춘다(폼을 비울 때도).
6. `form`의 `submit` 이벤트에서 `preventDefault()`. `method="dialog"`는 쓰지 않는다(누르면 창이 닫힘). 브라우저 기본 검사 말풍선은 `novalidate`로 끈다.
7. **쓰면 안 되는 속성**(`main.js`가 문서 전체에서 찾음): `data-apply-btn`, `data-apply-notice`, `data-countdown`, `data-countdown-sr`, `data-status`, `data-unit`, `data-dday-label`, `data-count-text`, `data-dday-prefix`. 퀴즈 쪽 `data-result`, `data-screen`, `data-title`, `data-field`, `data-error`, `data-options`, `data-start`, `data-next`, `data-prev`, `data-submit`, `data-restart`도 쓰지 않는다. 그래서 동작 속성은 모두 `data-application-*`.
8. id는 모두 `application-` 접두어. 창은 페이지당 하나라 겹치지 않는다.

---

## V4-D8. 기존 화면 무변경 · 직접 값 예외

### 범위 규칙 (`site/css/application.css`)

1. **모든 선택자는 `.application`으로 시작한다**(`.application`, `.application__*`, `.application-lock`, `.application::backdrop`). 요소 선택자 단독(`p`, `button`, `input`, `dialog`), `:root`, `*`, `html`, `body`, 기존 클래스(`.btn*`, `.apply*`, `.quiz-*`, `.rating*`, `.card`, `.visually-hidden` 등) 재정의 없음. `!important` 없음.
2. 새 CSS 변수 정의 없음. `@keyframes` 이름은 `application-fade` 하나(기존 `countdown-flip`, `apply-notice-in`, `quiz-fade`, `rating-pop`, `rating-fade`와 겹치지 않음).
3. 두 페이지의 리셋이 다르다: `index.html` = base.css(`h1~h6, p` 여백 0, `button { font: inherit }`, 전역 `:focus { outline: none }`, `svg { height: auto }`) / `quiz.html` = quiz.css(`h1, p, ul` 여백 0, `* { min-width: 0 }`, `h2`·`button` 리셋 없음). 그래서 우리 클래스 안에서 직접 덮는다: 제목·문단·legend에 `margin`·`padding` 명시, 버튼·입력에 `font-family: inherit`, SVG에 폭·높이 명시. 두 페이지에서 창 모양이 같아야 한다(시각 점검 14번).
4. `[hidden]`은 두 페이지 모두 전역 `display: none !important`가 있어 다시 정의하지 않는다. `.application__error`·`.application__notice`가 `display: flex`여도 `hidden`이면 숨는다.
5. 연결 순서: 두 페이지 모두 CSS 마지막 줄에 `application.css`(PRD E-1). 기존 규칙과 겹치는 선택자가 없으므로 기존 화면은 그대로여야 한다.

### 직접 값 예외 (토큰으로 표현할 수 없어 숫자로 두는 것 — 이 목록 밖의 값은 쓰지 않는다)

| # | 값 | 쓰는 곳 | 가장 가까운 토큰 / 이유 |
|---|---|---|---|
| 1 | `52px` | 입력·선택 상자·동의 줄 높이, 닫기 52×52, 신청하기·결과 닫기 높이 | PRD F-1·F-5가 터치 크기를 직접 값 예외로 허용(v2·v3와 같음). 높이 토큰 없음 |
| 2 | `56px` | 신청하기·결과 닫기 ≥640px | 기존 `.btn`·`.quiz-btn` ≥640px와 같은 값 |
| 3 | `48px` | **CSS에 쓰지 않음.** 검토 기준(최소 터치 크기)으로만 | 모든 요소가 52px이고 줄어들지 않음 |
| 4 | 테두리 `2px`, 오류 `3px`, 머리 아래 선 `1px` | 입력·선택 상자·동의 줄·표시 원 / 오류 상태 / `.application__head` | V2-10과 같음(테두리 굵기 토큰 없음). 1px은 기존 구분선과 같은 값 |
| 5 | `150ms`, `200ms` | 색 전환 / 오류·안내 나타남 | 시간 토큰 없음(V2-10, V3-D10과 같음) |
| 6 | `translateY(1px)` | 누름 | 기존 버튼과 같음 |
| 7 | 줄 간격 `1.3`·`1.4`·`1.45`·`1.5`·`1.6` | 버튼 / 선택·동의 / 제목·결과 문장 / 라벨·오류 / 본문·힌트·보조 줄 | 줄 간격 토큰 없음(design-system 4장 B). 기존 값만 |
| 8 | `opacity: 0.5` | `::backdrop` | 반투명 색 토큰 없음. 색은 `--color-bg-inverse` 토큰, 숫자만 예외 |
| 9 | `100%`, `0`, `auto` | 390px 전체 화면 크기·`inset`·`margin`, 카드 `height` | 길이 토큰이 아닌 배치 값 |
| 10 | `@media (min-width: 640px)` | 카드 전환 | 미디어쿼리 안에는 변수를 쓸 수 없음. 기존 중간 폭 640px과 같은 값 |
| 11 | `z-index: 1` | 붙은 머리 | 기존 `rating__star:focus-visible`과 같은 값 |
| 12 | 숨긴 라디오 `1px` 크기, `opacity: 0` | `.application__choice-input` | 화면 읽기·키보드용 숨김(기존 `.visually-hidden`과 같은 1px) |
| 13 | SVG `viewBox 24`, `stroke-width: 2` | 닫기 X | SVG 내부 단위. 기존 아이콘 선 굵기 2와 같음 |
| 14 | `env(safe-area-inset-bottom)` | 본문 아래 여백 | 기기 값, 토큰과 `max()`로 함께 씀 |
| 15 | `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation` | 버튼·선택 상자·동의 줄 | 기존 `.btn`·`.rating__star`와 같은 처리(키워드) |

색 값(`#…`, `rgb(…)`, `rgba(…)`) 직접 사용: **0건**. 그림자는 `--shadow-button`(신청하기·결과 닫기), `--shadow-card`(≥640px 카드)만.

### 기존 화면 무변경 확인 방법

- `application.css`의 선택자가 모두 `.application`으로 시작하는지 훑어보기(미디어쿼리 안 포함).
- `application.css` 연결 전후로 두 페이지의 기존 요소(카운트다운 3곳, 신청 버튼 2개와 준비 중 안내, 제품 카드·별점, 퀴즈 화면 4개, 퀴즈 결과 신청 버튼) 계산된 스타일이 같은지.
- 창을 연 적 없는 상태에서 페이지 모양이 이전과 같은지(창은 처음 `open()` 때 만들어짐).

---

## V4-D9. 시각 점검 목록 (검토 담당용)

화면 폭: **390px(기준) · 360px · 1280px**, 추가로 640~700px(카드 전환 폭) 한 번. 키패드 항목은 실제 기기 권장(iOS Safari 1대, Android Chrome 1대).

| # | 확인할 것 | 390 | 360 | 1280 | 기준 |
|---|---|---|---|---|---|
| 1 | 랜딩 두 버튼·퀴즈 결과 버튼에서 창이 열림. 390·360은 화면 전체, 1280은 가운데 카드(폭 720px, 모서리 24px, 그림자, 뒤 페이지가 어둡게) | ☐ | ☐ | ☐ | |
| 2 | 가로 스크롤 없음(창 안·뒤 페이지 모두). 긴 제품 이름·동의 아래 한 줄이 잘리지 않고 줄바꿈 | ☐ | ☐ | ☐ | |
| 3 | 누르는 요소 높이: 입력·선택 상자·동의 줄·닫기·신청하기 52px 이상(1280에서 신청하기 56px). 개발자 도구로 측정 | ☐ | ☐ | ☐ | 48px 미만 금지 |
| 4 | 좌우 여백 390에서 20px(16px 이상), 1280 카드 안 32px | ☐ | ☐ | ☐ | |
| 5 | 아래로 스크롤해도 머리(제목·닫기)가 위에 붙어 있고, 신청하기가 폼 맨 끝에 있음(390×700 기준 약 390px 내려야 보임) | ☐ | ☐ | ☐ | |
| 6 | **키패드가 떠 있을 때** 이름·휴대폰 칸을 누르면 칸과 라벨이 키패드·머리에 가리지 않음. 휴대폰 칸에서 숫자 키패드가 뜸. 입력해도 화면이 확대되지 않음(16px 이상) | ☐ | ☐ | — | iOS·Android 각 1 |
| 7 | Tab으로 모든 요소에 초점이 가고 링(3px, 간격 3px)이 잘리지 않음(맨 위 이름 칸, 선택 상자 사이, 신청하기). 숨긴 라디오의 링이 상자에 보임 | ☐ | ☐ | ☐ | |
| 8 | 선택/미선택이 흑백으로 봐도 구분됨(빈 원 ↔ 채운 원 + ✓, 굵기). 체크박스 체크가 보이고 줄 전체(글자 포함)를 눌러도 체크됨 | ☐ | ☐ | ☐ | |
| 9 | 아무것도 안 넣고 신청하기 → 이름·휴대폰·경과·동의 아래에 오류 상자 4개가 동시에, 첫 칸(이름)에 초점, 굵은 테두리. **빨간색 없음**. 화면이 멈추지 않음 | ☐ | ☐ | ☐ | 제품은 미리 선택돼 있어 오류 없음 |
| 10 | 오류 난 칸 하나를 고치면 그 칸 안내만 사라짐 | ☐ | ☐ | ☐ | |
| 11 | 보내는 중: 신청하기가 회색(비활성) + "신청하는 중이에요", 두 번 눌러도 한 번만 보내짐 | ☐ | ☐ | ☐ | 느린 네트워크 설정으로 |
| 12 | 중복·실패(인터넷 끄기) 때 입력값이 남고 신청하기 바로 위에 안내 상자(옅은 분홍, 원 안 `i`), 초점은 신청하기 | ☐ | ☐ | ☐ | |
| 13 | 완료 화면: "신청이 완료됐어요" + "선정 발표일: 추후 안내 예정" + [닫기], 가운데 정렬. 마감 화면: "모집이 마감됐어요" + [닫기]. 다른 글자·그림 없음 | ☐ | ☐ | ☐ | 마감은 기기 시각 변경으로 |
| 14 | `index.html`과 `quiz.html`에서 창 모양(여백·글꼴·버튼·제목 여백·닫기 아이콘 크기)이 같음 | ☐ | ☐ | ☐ | 두 페이지 리셋 차이 |
| 15 | 닫기 버튼·Esc로 닫으면 연 버튼에 초점이 돌아오고 뒤 페이지 스크롤이 다시 됨. 열린 동안 뒤 페이지가 스크롤되지 않음 | ☐ | ☐ | ☐ | |
| 16 | 1280에서 덮개(어두운 뒤)를 눌러도 창이 닫히지 않음 | — | — | ☐ | |
| 17 | 랜딩에서 열면 "아직 모르겠어요", 퀴즈 결과에서 열면 추천 제품이 선택돼 있음. 경과는 비어 있음 | ☐ | ☐ | ☐ | |
| 18 | 글자 대비가 V4-D4 값 이상(특히 힌트·동의 아래 한 줄 6.3:1, 신청하기 4.75:1) | ☐ | ☐ | ☐ | |
| 19 | 기존 화면(카운트다운 3곳, 준비 중 안내 모양, 별점, 퀴즈 화면)이 이전과 같음. 마감 후 신청 버튼은 "모집 마감" 비활성이라 창이 열리지 않음 | ☐ | ☐ | ☐ | V4-D8 |
| 20 | 움직임 줄이기 설정에서 오류·안내 상자 서서히 나타남·누름 이동이 없음 | ☐ | — | ☐ | |
| 21 | 640~700px에서 카드가 양옆에 여백을 두고 가운데, 카드가 화면보다 길면 카드 안에서 스크롤 | — | — | — | 중간 폭 |

---

## V4-D10. 불일치 메모 · 남은 문제

### 불일치 메모 (팀장에게 알림, 파일은 고치지 않음)

1. **'준비 중' 상자 모양 재사용의 범위**: PRD F-1은 안내 상자를 "기존 '준비 중' 상자 모양(`--color-bg-tint`·`--radius-box`)"으로 정했다. 상자(배경·모서리·안쪽 여백·작은 글씨)는 같게 했지만, 왼쪽 `i` 아이콘은 랜딩 `.apply-notice`의 18px **테두리 원**(11px 글자 등 토큰 밖 직접 값 4개)이 아니라 v2 `quiz-notice`·v3 `rating__error`의 **채운 원 24px**(토큰만)을 따랐다. 이유: ① 직접 값을 늘리지 않음 ② 퀴즈 결과 화면의 기존 준비 중 안내가 이미 채운 원 모양. 랜딩의 준비 중 안내와 아이콘 모양이 조금 다르다. 맞추길 원하면 직접 값 예외 4개를 더해야 한다.
2. `.apply-notice` 클래스를 **그대로 쓰지 않은** 이유: `quiz.html`에는 `base.css`가 없어 모양이 안 나오고, 이름이 비슷한 `[data-apply-notice]`를 `main.js`가 찾으므로 섞이면 위험하다. 같은 모양을 `.application__notice`·`.application__error`로 다시 정의했다(v3 `rating__error`와 같은 처리).
3. `design-system.md` 2-1은 "버튼 종류는 이것 하나뿐"이라 적혀 있다. 이번에 신청하기(같은 모양, 폭 100%), 닫기 아이콘 버튼, 큰 선택 상자(v2 퀴즈 보기와 비슷), 입력 칸이 더해진다. design-system.md에 '신청 창' 컴포넌트를 더할지는 팀장이 정해 달라(내 쓰기 범위 밖).
4. 선택 상자·동의 줄 테두리로 `--color-brand-accent`를 쓰는 것은 v2 `quiz-option`과 같지만 surface 위 약 2.5:1이다. 이 명세는 표시 원(brand-strong, 6.0:1)과 체크박스로 경계·상태를 보이게 해서 보완했다.

### 남은 문제 · [확인 필요]

1. **[확인 필요] 보관 기간·선정 발표일**: 화면에는 PRD대로 "추후 안내 예정"을 넣는다. 값이 정해지면 규칙 파일 문구만 바뀌고 디자인은 그대로다(줄이 길어지면 줄바꿈 허용).
2. **창 제목 "체험단 신청"**은 PRD F-1에 '(제안)'으로만 적혀 있다. 승인된 PRD의 제안 그대로 썼다.
3. **동의 묶음 제목 없음**: F-2에 없는 글자를 만들지 않으려고 동의는 fieldset·legend 없이 div로 묶었다(V4-D7). 체크박스는 자기 label("개인정보 수집·이용에 동의해요 (필수)")로 설명된다.
4. **[확인 필요] 완료 전에 창을 닫았다 다시 열 때 입력값 유지**: PRD F-3은 완료 때만 "폼 값은 지운다"고 적었다. 완료 전 닫기는 **유지**로 정했다(V4-D3). 지우길 원하면 PRD에 먼저 적어야 한다. 참고: 같은 기기를 여러 사람이 쓰면 이름·번호가 창 안에 남아 보일 수 있다(새로 고침하면 사라짐, 브라우저 저장소에는 남기지 않음 — PRD E-3).
5. **옛 브라우저의 `::backdrop` 변수**: 일부 옛 버전은 덮개 색이 투명하게 나온다(카드 그림자로 구분됨). 대체 색 직접 값은 넣지 않았다.
6. **`<dialog>` 미지원·스크립트 실패**: PRD E-5 대체 동작('준비 중' 안내)이 나온다. 별도 디자인 없음.
7. **iOS 키패드**: 전체 화면 창은 높이 100%(레이아웃 뷰포트)라 iOS에서는 키패드가 창 아래를 덮는다. 초점 칸은 브라우저가 스크롤해 보여 주고, 고정 버튼이 없어 키패드 위로 뜨는 요소가 없다. 실제 기기 확인 필요(시각 점검 6번). 문제가 있으면 `visualViewport`로 높이를 맞추는 처리를 추가로 검토한다.
8. **320px 이하**: 필수 확인 폭(360px) 밖. 모든 요소가 세로 쌓기라 깨지지 않는 수준으로만 대비.
9. **`i` 원 글자**: `::before`의 `i`가 화면 읽기에 읽힐 수 있다(기존 `quiz-notice`·`rating__error`와 같은 방식, 일관성 유지).
