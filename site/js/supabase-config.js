/*
 * supabase-config.js — Supabase 연결 설정 (공개 값만)
 * 이 파일에는 브라우저에 넣어도 되는 공개 값 두 개(프로젝트 URL, Publishable 키)만 둔다.
 * 비밀 키(서버 전용 키)와 Legacy anon 키(JWT)는 이 파일과 site/ 어디에도 넣지 않는다.
 * 브라우저: window.MyfitSupabaseConfig / Node: module.exports (같은 객체)
 */
(function (root) {
  'use strict';
  var config = {
    url: 'https://drutlqaqgykuetmrldtd.supabase.co',
    publishableKey: 'sb_publishable_Mfys6f7KutngsoFVTCzhBg_oLSOggm3'
  };
  if (typeof module === 'object' && module && module.exports) {
    module.exports = config;
  }
  if (root) {
    root.MyfitSupabaseConfig = config;
  }
})(typeof window !== 'undefined' ? window : null);
