/*
 * 3회차에 이 파일만 Supabase로 교체
 *
 * rating-store.js — 기대 별점 저장·읽기·요약 (화면·DOM 없음)
 * 브라우저: window.MyfitRatingStore / Node: module.exports (같은 객체)
 * 별점 검사·평균 계산은 rating-rules.js(window.MyfitRatingRules)를 사용한다.
 * 저장은 이 브라우저의 localStorage에만 한다. 세 함수는 예외를 던지지 않고 값으로만 알린다.
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitRatingStore = api;
  }
})(typeof window !== 'undefined' ? window : null, function (root) {
  'use strict';

  var KEY_PREFIX = 'myfit:v1:';
  var VISITOR_KEY = KEY_PREFIX + 'visitor-id';
  var RATING_KEY_PREFIX = KEY_PREFIX + 'rating:';

  function getRules() {
    if (root && root.MyfitRatingRules) {
      return root.MyfitRatingRules;
    }
    if (typeof module === 'object' && module && typeof module.require === 'function') {
      return module.require('./rating-rules.js');
    }
    return null;
  }

  function createVisitorId() {
    try {
      if (typeof crypto !== 'undefined' && crypto && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
      }
    } catch {
      /* 아래 대체 생성으로 */
    }
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
  }

  function createRatingStore(getStorage) {
    function storage() {
      try {
        var s = typeof getStorage === 'function' ? getStorage() : null;
        if (s && typeof s.getItem === 'function' && typeof s.setItem === 'function') {
          return s;
        }
      } catch {
        /* 저장소 접근 불가 */
      }
      return null;
    }

    function readRating(s, productId) {
      try {
        var raw = s.getItem(RATING_KEY_PREFIX + productId);
        if (raw === null || raw === undefined) {
          return null;
        }
        var data = JSON.parse(raw);
        var rules = getRules();
        if (data && rules.isValidRating(data.rating)) {
          return data.rating;
        }
      } catch {
        /* 깨진 값은 없는 것으로 */
      }
      return null;
    }

    function emptySummary() {
      return { average: null, participantCount: 0 };
    }

    async function saveRating(productId, rating) {
      try {
        var rules = getRules();
        if (!rules.isValidProductId(productId)) {
          return { ok: false, reason: 'invalid_product' };
        }
        if (!rules.isValidRating(rating)) {
          return { ok: false, reason: 'invalid_rating' };
        }
        var s = storage();
        if (!s) {
          return { ok: false, reason: 'unavailable' };
        }
        var visitorId = null;
        try {
          visitorId = s.getItem(VISITOR_KEY);
        } catch {
          visitorId = null;
        }
        if (!visitorId) {
          visitorId = createVisitorId();
          s.setItem(VISITOR_KEY, visitorId);
        }
        s.setItem(
          RATING_KEY_PREFIX + productId,
          JSON.stringify({ rating: rating, visitorId: visitorId, savedAt: new Date().toISOString() })
        );
        return { ok: true, rating: rating };
      } catch {
        return { ok: false, reason: 'unavailable' };
      }
    }

    async function getMyRating(productId) {
      try {
        var rules = getRules();
        if (!rules.isValidProductId(productId)) {
          return null;
        }
        var s = storage();
        return s ? readRating(s, productId) : null;
      } catch {
        return null;
      }
    }

    async function getSummary(productId) {
      try {
        var mine = await getMyRating(productId);
        if (mine === null) {
          return emptySummary();
        }
        var result = getRules().summarize([mine]);
        return { average: result.average, participantCount: result.participantCount };
      } catch {
        return emptySummary();
      }
    }

    return { saveRating: saveRating, getMyRating: getMyRating, getSummary: getSummary };
  }

  var defaults = createRatingStore(function () {
    return root ? root.localStorage : null;
  });

  return {
    saveRating: defaults.saveRating,
    getMyRating: defaults.getMyRating,
    getSummary: defaults.getSummary,
    createRatingStore: createRatingStore
  };
});
