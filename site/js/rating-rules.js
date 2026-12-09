/*
 * rating-rules.js — 기대 별점 규칙 전용 (화면·저장 코드 없음, DOM 없음)
 * 브라우저: window.MyfitRatingRules / Node: module.exports (같은 객체)
 * 규칙은 PRD V3-B 원문 그대로.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitRatingRules = api;
  }
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var PRODUCTS = {
    panty: '하이웨스트 세미보정 팬티',
    bellyband: '산후 벨리밴드형 보정밴드'
  };
  var MIN_RATING = 1;
  var MAX_RATING = 5;
  var EMPTY_TEXT = '아직 별점이 없어요';

  // number 타입의 정수 1~5만 통과 (문자열 "4", NaN, null 등은 거절)
  function isValidRating(value) {
    return (
      typeof value === 'number' &&
      isFinite(value) &&
      Math.floor(value) === value &&
      value >= MIN_RATING &&
      value <= MAX_RATING
    );
  }

  function isValidProductId(id) {
    return typeof id === 'string' && Object.prototype.hasOwnProperty.call(PRODUCTS, id);
  }

  // 유효하지 않은 값은 세지 않는다. 평균은 정수 연산으로 소수 첫째 자리 반올림.
  function summarize(ratings) {
    var sum = 0;
    var count = 0;
    if (Array.isArray(ratings)) {
      for (var i = 0; i < ratings.length; i += 1) {
        if (isValidRating(ratings[i])) {
          sum += ratings[i];
          count += 1;
        }
      }
    }
    if (count === 0) {
      return { average: null, participantCount: 0 };
    }
    return { average: Math.round((sum * 10) / count) / 10, participantCount: count };
  }

  // 3 -> "3.0", 4.333 -> "4.3", null -> null
  function formatAverage(average) {
    if (typeof average !== 'number' || !isFinite(average)) {
      return null;
    }
    return (Math.round(average * 10) / 10).toFixed(1);
  }

  return {
    PRODUCTS: PRODUCTS,
    MIN_RATING: MIN_RATING,
    MAX_RATING: MAX_RATING,
    EMPTY_TEXT: EMPTY_TEXT,
    isValidRating: isValidRating,
    isValidProductId: isValidProductId,
    summarize: summarize,
    formatAverage: formatAverage
  };
});
