# myfit-backend — 백엔드 명세 (Supabase)

> **화면은 이 문서의 표 · 함수 · 공개 키만 쓴다. 표 구조와 권한은 바꾸지 않는다. 비밀 키는 어디에도 넣지 않는다.**

- 작성일: 2026-12-09
- 적용 migration: `create_myfit_backend` (1회)

---

## 1. 프로젝트

| 항목 | 값 |
|---|---|
| 프로젝트 이름 | myfit-backend |
| 프로젝트 ID | `drutlqaqgykuetmrldtd` |
| 지역 | ap-northeast-2 (서울) |
| 요금제 | Free (조직: booguyjiwon-pixel's Org) |
| 프로젝트 URL | `https://drutlqaqgykuetmrldtd.supabase.co` |

### 공개 키 (브라우저에 넣어도 되는 키)

| 종류 | 값 | 비고 |
|---|---|---|
| Publishable 키 | `sb_publishable_Mfys6f7KutngsoFVTCzhBg_oLSOggm3` | **이 키를 쓴다** (권장) |
| Legacy anon 키 | `(공개 저장소에는 싣지 않음 — 작업 폴더 docs/backend.md 참고)` | 호환용 |

비밀 키(secret / service_role)는 이 문서와 코드 어디에도 넣지 않는다.

---

## 2. 표

### 2-1. `applications` — 체험단 신청

| 칸 | 형식 | 조건 |
|---|---|---|
| id | bigint | 자동 증가, 기본 키 (화면에서 보내지 않음) |
| name | text | 앞뒤 공백 뺀 길이 1~20자 |
| phone | text | `010-0000-0000` 모양만. **같은 번호는 한 번만** |
| postpartum | text | `6주 이내` / `6주~3개월` / `3~6개월` / `6~12개월` |
| product | text | `panty` / `bellyband` / `undecided` |
| agree_privacy | boolean | `true`만 저장 |
| created_at | timestamptz | 서버가 저장 시각으로 채움 (화면에서 보내지 않음) |

- **마감**: 2026-12-25 23:59:59 (한국 시간)이 지나면 데이터베이스가 저장을 거절한다.

### 2-2. `ratings` — 기대 별점

| 칸 | 형식 | 조건 |
|---|---|---|
| visitor_id | text | 8~64자 (브라우저가 만든 방문자 ID) |
| product_id | text | `panty` / `bellyband` |
| stars | smallint | 1~5 정수 |
| created_at / updated_at | timestamptz | 서버 시각 |

- `visitor_id + product_id`는 한 줄만 (기본 키).
- **화면은 이 표에 직접 접근할 수 없다.** 아래 두 함수만 쓴다.

---

## 3. 함수 (RPC)

| 함수 | 인자 | 하는 일 | 돌려주는 값 |
|---|---|---|---|
| `submit_rating` | `visitor_id` text, `product_id` text, `stars` integer | 새로 남기거나, 이미 있으면 stars를 고친다 | 저장된 stars (숫자) |
| `get_rating_summary` | `product_id` text | 상품별 집계 | `[{ average, participant_count }]` — 평균은 소수 첫째 자리, 참여자가 없으면 `null` / `0` |

---

## 4. 권한

| 대상 | 방문자 (anon) | 로그인 사용자 (authenticated) |
|---|---|---|
| applications | **넣기(INSERT)만**: name, phone, postpartum, product, agree_privacy 다섯 칸. 읽기·고치기·지우기 불가 | 접근 불가 |
| ratings | 직접 접근 불가 | 접근 불가 |
| submit_rating | 실행 가능 | 실행 불가 |
| get_rating_summary | 실행 가능 | 실행 불가 |

- 두 표 모두 RLS가 켜져 있다.
- 두 함수는 `SECURITY DEFINER`, `search_path = ''`로 만들었다.

---

## 5. 화면에서 쓰는 법 (supabase-js 예시)

```js
const supabase = createClient(
  'https://drutlqaqgykuetmrldtd.supabase.co',
  'sb_publishable_Mfys6f7KutngsoFVTCzhBg_oLSOggm3'
);

// 체험단 신청 — insert 뒤에 .select()를 붙이지 않는다 (읽기 권한 없음)
const { error } = await supabase.from('applications').insert({
  name, phone, postpartum, product, agree_privacy: true
});

// 별점 남기기 / 고치기
const { data: stars, error: e1 } = await supabase.rpc('submit_rating', {
  visitor_id, product_id: 'panty', stars: 4
});

// 별점 요약
const { data, error: e2 } = await supabase.rpc('get_rating_summary', { product_id: 'panty' });
// data[0].average, data[0].participant_count
```

### 오류 코드 (error.code)

| 코드 | 뜻 | 화면 안내 예 |
|---|---|---|
| `23505` | 같은 전화번호로 이미 신청함 | 이미 신청된 번호예요 |
| `23514` | 값이 조건에 안 맞음 (번호 모양, 글자 수, 선택지, 별점 범위 등) | 입력값을 확인해 주세요 |
| `42501` | 권한 없음 (동의 false, 허용되지 않은 칸·동작) | 개인정보 수집에 동의해 주세요 / 잠시 후 다시 시도 |
| `P0001` | 신청 마감 (2026-12-25 23:59:59 KST 이후) | 체험단 신청이 마감되었어요 |

---

## 6. 확인 기록 (2026-12-09)

방문자(anon) 권한으로 실행해 확인했다. 테스트 데이터는 모두 되돌렸고 표에는 0건이 남아 있다.

| 확인 | 결과 |
|---|---|
| 정상 신청 | 저장됨 |
| 같은 번호 재신청 / 번호 모양 틀림 / 이름 21자 / 없는 산후 시기 | 거절 (23505 / 23514) |
| 동의 false / created_at 직접 지정 | 거절 (42501) |
| 신청 읽기·고치기·지우기, ratings 직접 읽기·쓰기 | 거절 (42501) |
| submit_rating 4 → 2 | 고치기 동작 (한 줄 유지) |
| 별점 6 / 없는 상품 | 거절 (23514) |
| get_rating_summary (panty 2와 5) | 평균 3.5, 2명 |
| 로그인 사용자의 함수 실행·신청 | 거절 (42501) |
| 마감 거절 | 코드로만 확인 (현재 시각이 마감 전이라 실행 시험 불가) |

### 보안 점검 (advisors) 결과와 판단

| 경고 | 수준 | 판단 |
|---|---|---|
| `ratings`에 RLS는 켜져 있으나 정책 없음 | INFO | **의도된 설계.** 직접 접근을 막고 함수로만 쓰게 하려는 것 |
| anon이 SECURITY DEFINER 함수 2개 실행 가능 | WARN | **의도된 설계.** 방문자가 이 두 함수만 쓰도록 한 것. 함수는 입력을 표의 조건으로 검사하고 search_path를 비워 두었다 |

### 알려진 한계

- visitor_id는 브라우저가 만드는 값이라, 마음먹으면 한 사람이 여러 번 별점을 남길 수 있다 (로그인 없는 구조의 한계).
