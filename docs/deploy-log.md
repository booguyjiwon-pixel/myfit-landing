# 배포 기록

## STAGE 4 로컬 미리보기 (모드 ①) — 2026-12-02 15:48 KST
- site/ 폴더: 작업 공간 `/home/claude/work/site` → 사용자 폴더 `AI_1202/site/` (14개 파일, 약 906KB)
- site.zip: `AI_1202/site.zip` (약 876KB, 풀면 site/ 하나)
- 미리보기 주소(작업 공간 안, 검토용): http://127.0.0.1:4173/ — `/`, css, js, 이미지 200 확인
- 인터넷 배포: 하지 않음
- 참고: 인터넷이 없으면 Pretendard 글꼴 대신 기본 글꼴로 보임

## Production
- (승인 게이트 ② 대기 — 검토 2회차 통과)

---

# v2 — 내 사이즈 찾기 퀴즈

## STAGE 4 로컬 미리보기 (모드 ⓪) — 2026-12-08 12:00 KST
- 이번에는 GitHub·Vercel 연결이 확인되지 않아(아래 '배포 전 확인 필요') **GitHub 올리기 + Preview(모드 ①)는 하지 않고**, 사용자 지시에 따라 로컬 미리보기까지만 진행했다.
- site/ 폴더: 작업 공간 `/home/claude/AI_1208/site` (새 파일: quiz.html, css/quiz.css, css/quiz-entry.css, js/quiz.js, js/quiz-rules.js / 바뀐 파일: index.html)
- site.zip: `/home/claude/AI_1208/site.zip` (909,928바이트, 풀면 site/ 하나, 24개 파일)
- 미리보기 주소(작업 공간 안, 검토용): http://127.0.0.1:4173/ , http://127.0.0.1:4173/quiz.html — 200 확인
- `file://` 직접 열기 확인(서버 없음): 랜딩 → '내 사이즈 찾기' 2곳 → quiz.html → Q1~Q5 → 치수 → 결과 → 랜딩으로 돌아오기 모두 동작, 페이지 오류 0 (콘솔 오류 7건은 오프라인 환경의 Pretendard CDN 요청 실패뿐)
- 인터넷 배포: 하지 않음
- 크롬으로 이어서 처리한 기록: 없음

## 배포 전 확인 필요 (이 단계에서 확인 못 함)
- GitHub 저장소: 사용자 계정 `khj873-hub`에 `myfit-landing`이 있고 접근 가능(이전 작업에서 첫 업로드 커밋 `fbeec32` 완료). 계정 이름은 Vercel 프로젝트 연결 정보로 확인하라고 했으나 **Vercel에 `myfit-landing` 프로젝트가 없어서** 그 경로로는 확인하지 못했다.
- Vercel 프로젝트: 팀 `khj873-1573's projects`의 프로젝트 목록에 `myfit-landing`이 없다. 이전에 프로젝트 만들기를 시도했을 때 "myfit-landing이 이미 있다"는 오류가 났다(목록·조회로는 안 보임). 이름 충돌 원인은 미확인. 배포 단계에서 사용자에게 알리고 결정을 받는다.

## Production
- (승인 게이트 ② 대기 — 검토 후 기록)

## v2 GitHub 반영 및 Vercel 연결 시도 (2026-12-08)
- GitHub 커밋: https://github.com/khj873-hub/myfit-landing/commit/cbd1f33784ab6c6625f4e3e645ca65d53cd3adfc (preview·main 동일 커밋, 강제 푸시 없음)
- Vercel 프로젝트: 없음 (팀 khj873-1573's projects에서 myfit 검색 0건) → Preview URL·Production URL 없음
- Claude in Chrome으로 vercel.com/new Import 화면까지 진행. Project Name이 `myfit-landing`이 아닌 `myfit-landing-sksq`로 자동 제안됨. 이유 불명. Deploy는 누르지 않고 멈춤.
- 사용자 결정 대기: 이름을 `myfit-landing-sksq`로 받아들일지 / 다른 이름 / Vercel 대시보드에서 기존 `myfit-landing` 확인
- Production 배포 승인(#3)은 받았으나 배포 자체는 미완료 → 최종 완료 체크리스트 미충족(Production URL 없음)

## Vercel 재연결 및 Production 배포 완료 (2026-12-08)
- 원인: 프로젝트 myfit-landing의 Git 연결이 "Project Link not found"(옛 저장소 연결 끊김). Reconnect 무효 → Disconnect 후 khj873-hub/myfit-landing 재연결 (Claude in Chrome로 처리).
- Root Directory `site` 유지 확인. 재연결 후 main에 docs 전용 커밋 e6c2e3f 푸시(site/는 cbd1f33과 동일) → Production 배포 Ready.
- Production URL: https://myfit-landing-jade.vercel.app/ , 퀴즈: https://myfit-landing-jade.vercel.app/quiz.html (열림 확인)

## v3 기대 별점 남기기 — 모드 ① GitHub preview + Vercel Preview (2026-12-08)
- GitHub 커밋: https://github.com/khj873-hub/myfit-landing/commit/057b66898aecd42448b7218d628528a0608e48d6 (`STAGE 4: 기대 별점 남기기 추가`)
- preview = 057b668 (main e6c2e3f 위 fast-forward), main = e6c2e3f 그대로(미반영). 강제 푸시 없음.
- Preview URL: https://myfit-landing-iculgzl2h-khj873-1573s-projects.vercel.app/ (Ready, Environment Preview, 브랜치 preview)
- 처리: GitHub 푸시는 클론에서 git push, Vercel 배포 상태·Preview 동작 확인은 Claude in Chrome (Vercel API 연결로는 myfit-landing 프로젝트가 조회되지 않음).
- Preview 동작 확인(Chrome): 별 5개·문구 표시, panty 4점 → "내 별점 ★★★★☆ · 다시 누르면 바뀌어요", 새로 고침 후 유지, 2점으로 변경, /quiz.html 정상, 카운트다운 동작. Preview 주소의 브라우저 저장에 panty 2점이 남아 있음(지우기 기능 없음).

## v3 기대 별점 남기기 — 모드 ② main 반영 · Production (2026-12-08)
- 승인: docs/approvals.md 5번 (2026-12-08 15:22 KST, "Production 배포 승인")
- main = preview = 057b66898aecd42448b7218d628528a0608e48d6 (e6c2e3f → 057b668 fast-forward, 새 커밋 없음, 강제 푸시 없음). 커밋: https://github.com/khj873-hub/myfit-landing/commit/057b66898aecd42448b7218d628528a0608e48d6
- Production URL: https://myfit-landing-jade.vercel.app/ — 배포 Ready (호스트 myfit-landing-risldr337-khj873-1573s-projects.vercel.app). dpl_ ID는 확인 못 함(Vercel API 연결 403/404).
- 처리: GitHub 푸시는 git push, Vercel 상태·Production 동작 확인은 Claude in Chrome.
- Production 확인: 별 5개·문구, panty 4점 → 새로 고침 유지 → 2점 변경, /quiz.html 정상, 카운트다운 동작, rating 파일 4개와 quiz.html 모두 200. 사용자 크롬의 이 주소 브라우저 저장에 panty 2점이 남아 있음.
- 참고(결함 아님): 640px 부근 '내 별점' 줄 줄바꿈(review-report 라운드 3 참고 1), 읽기만 막히는 저장소의 새로 고침 시 값 소실(참고 2).
