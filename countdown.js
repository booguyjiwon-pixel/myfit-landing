/*
 * countdown.js — 체험단 마감 카운트다운 계산 전용 (화면 코드 없음)
 * 브라우저: window.MyfitCountdown / Node: module.exports
 * 날짜·마감 판단은 한국 시간(KST, UTC+9) 기준. 방문자 기기 시간대와 무관.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitCountdown = api;
  }
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var KST_OFFSET_MS = 9 * 60 * 60 * 1000;
  var DAY_MS = 24 * 60 * 60 * 1000;
  var DEADLINE_MS = Date.parse('2026-12-25T23:59:00+09:00');

  // KST 날짜를 '1970-01-01부터 지난 날수'로 (시간대와 무관한 정수 계산)
  function kstDayNumber(ms) {
    return Math.floor((ms + KST_OFFSET_MS) / DAY_MS);
  }

  var DEADLINE_KST_DAY = kstDayNumber(DEADLINE_MS);

  function pad2(n) {
    var v = Math.max(0, Math.floor(Number(n) || 0));
    return v < 10 ? '0' + v : String(v);
  }

  function getCountdown(nowMs) {
    var now = Number(nowMs);
    if (!isFinite(now)) {
      now = Date.now();
    }

    if (now >= DEADLINE_MS) {
      return {
        status: 'closed',
        dDay: 0,
        label: '모집 마감',
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalMs: 0
      };
    }

    var totalMs = DEADLINE_MS - now;
    var totalSec = Math.floor(totalMs / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var minutes = Math.floor((totalSec % 3600) / 60);
    var seconds = totalSec % 60;

    var dDay = DEADLINE_KST_DAY - kstDayNumber(now);
    var isToday = dDay <= 0;

    return {
      status: isToday ? 'today' : 'open',
      dDay: isToday ? 0 : dDay,
      label: isToday ? 'D-Day' : 'D-' + dDay,
      days: days,
      hours: hours,
      minutes: minutes,
      seconds: seconds,
      totalMs: totalMs
    };
  }

  return {
    DEADLINE_MS: DEADLINE_MS,
    getCountdown: getCountdown,
    pad2: pad2
  };
});
