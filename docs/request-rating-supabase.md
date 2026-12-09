(사용자 요청 원문 — 2026-12-09, v5 별점 Supabase 저장)

제품 별점을 Supabase에 저장하도록 바꿔줘.

[바꿀 것]
- site/js/rating-store.js 파일만 고친다. 화면 파일과 rating-rules.js는 그대로 둔다.
- saveRating / getMyRating / getSummary 함수 이름과 돌려주는 모양은 바꾸지 않는다.
- saveRating: Supabase 함수 submit_rating(visitor_id, product_id, stars)을 부르고,
  내 별점은 지금처럼 브라우저에도 기억한다.
- getMyRating: 지금처럼 브라우저에서 읽는다.
- getSummary: Supabase 함수 get_rating_summary(product_id)로 평균 · 참여 인원을 가져온다.
- 평균 자리의 "모두의 별점은 곧 공개돼요"를 실제 평균 · 인원으로 바꾼다.
  표시 예: ★ 4.3 · 12명이 기대해요 / 참여 0명이면 "아직 별점이 없어요"
  (이 문구 변경은 화면 파일에서 필요한 최소한만 허용)
- 별점을 남기면 평균을 다시 불러와 바로 바뀜다.
- 저장이 안 되면 화면이 멈추지 않고 "지금은 별점을 저장할 수 없어요" 상태를 돌려준다.

[구현 방식 — PRD에 그대로 넣기]
- docs/backend.md를 먼저 읽고, 거기 적힌 함수 두 개 · 주소 · 공개 키만 쓴다.
  주소 · 키는 #3에서 만든 site/js/supabase-config.js를 그대로 쓴다.
- ratings 표를 직접 읽거나 쓰지 않는다. 비밀 키는 어떤 파일에도 넣지 않는다.
- 2회차 별점 테스트 1~5(규칙)는 그대로 통과해야 한다.
- 저장 담당 테스트는 Supabase를 가짜로 바꿔 아래 3개를 추가한다.
  6) saveRating(panty, 4) 후 saveRating(panty, 2) → submit_rating이 두 번 불리고 내 별점은 2
  7) Supabase가 실패 응답 → 오류 없이 "저장할 수 없어요" 상태
  8) get_rating_summary가 평균 4.3 · 12명 응답 → getSummary가 { 평균 4.3, 참여인원 12 }
- 테스트를 통과시키려고 기대 결과를 고치지 않는다. 통과 개수를 gate-log에 남긴다.
- 표 구조 · 권한 · 함수는 바꾸지 않는다. 필요해 보이면 바꾸지 말고 나에게 알려줘.

[검토할 것 — PRD에 넣어 검토 담당이 보게]
- 바뀐 파일이 rating-store.js(와 평균 문구에 필요한 최소한)뿐인지
- Preview에서 별점을 남기면 평균 · 인원이 바뀌는지, 다시 누르면 인원이 늘지 않는지
- 화면에 보이는 숫자가 실제 값만인지 (지어낸 평균 · 인원 없음)
- 파일 · GitHub 커밋에 비밀 키가 없는지

[진행 방식]
- 내가 멈춰서 결정하는 곳은 'PRD 승인'과 'Production 배포 승인' 두 곳뿐이다. 그 밖에는 묻지 말고 진행해.
- 필요한 파일이 없으면 있는 파일로 대신하고, 무엇을 대신했는지 PRD에 한 줄로 적어줘.
- 배포는 preview 브랜치 → Preview → 검토 → 내 승인 뒤 main.

[막혔을 때]
- GitHub · Vercel · Supabase 연결이 권한 오류로 막히면 반복하지 말고, Claude in Chrome으로 웹 화면에서 이어서 처리해줘.
- 로그인은 나에게 맡기고, 커밋 · 배포 버튼은 누르기 전에 내 확인을 받아.
- 삭제 · 공개 전환 · 결제는 하지 마. 크롬으로도 안 되면 멈추고 내가 할 클릭 순서를 알려줘.
