/*
 * quiz-rules.js — 내 사이즈 찾기 추천 규칙 전용 (화면 코드·DOM 없음)
 * 브라우저: window.MyfitQuizRules / Node: module.exports (같은 객체)
 * 규칙은 docs/request-quiz.md 원문(PRD B장) 그대로.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitQuizRules = api;
  }
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  var QUESTIONS = [
    { key: 'elapsed', title: '출산 후 얼마나 지났나요?', options: ['6주 이내', '6주~3개월', '3~6개월', '6~12개월'] },
    { key: 'delivery', title: '분만 유형은 무엇인가요?', options: ['자연분만', '제왕절개'] },
    { key: 'area', title: '가장 신경 쓰이는 부위는 어디인가요?', options: ['복부', '골반', '허리'] },
    { key: 'usual', title: '평소 하의 사이즈는 무엇인가요?', options: ['S', 'M', 'L'] },
    { key: 'pressure', title: '선호하는 압박 강도는 무엇인가요?', options: ['약', '중', '강'] }
  ];

  var RANGES = {
    waist: { min: 50, max: 120 },
    hip: { min: 70, max: 130 }
  };

  var NOTICES = {
    recheck: '치수를 다시 확인해 주세요',
    medical: '착용 시작 시기는 담당 의료진과 상의하세요'
  };

  var PRODUCTS = {
    panty: '하이웨스트 세미보정 팬티',
    band: '산후 벨리밴드형 보정밴드'
  };

  var SIZE_ORDER = ['S', 'M', 'L'];

  // 빈칸·글자는 not_number. 숫자(소수 가능)만 통과.
  function parseMeasure(text) {
    if (typeof text === 'number') {
      return isFinite(text) ? { ok: true, value: text } : { ok: false, reason: 'not_number' };
    }
    if (typeof text !== 'string') {
      return { ok: false, reason: 'not_number' };
    }
    var t = text.trim();
    if (!/^\d+(\.\d+)?$/.test(t)) {
      return { ok: false, reason: 'not_number' };
    }
    return { ok: true, value: parseFloat(t) };
  }

  function sizeByWaist(w) {
    if (w <= 70) { return 'S'; }
    if (w <= 78) { return 'M'; }
    return 'L';
  }

  function sizeByHip(h) {
    if (h <= 94) { return 'S'; }
    if (h <= 100) { return 'M'; }
    return 'L';
  }

  function inRange(value, range) {
    return value >= range.min && value <= range.max;
  }

  function recommend(answers) {
    var a = answers || {};
    var fields = [];
    var waistRead = parseMeasure(a.waist);
    var hipRead = parseMeasure(a.hip);

    if (!waistRead.ok) { fields.push('waist'); }
    if (!hipRead.ok) { fields.push('hip'); }
    if (fields.length) {
      return { ok: false, reason: 'not_number', fields: fields };
    }

    var waist = waistRead.value;
    var hip = hipRead.value;
    if (!inRange(waist, RANGES.waist)) { fields.push('waist'); }
    if (!inRange(hip, RANGES.hip)) { fields.push('hip'); }
    if (fields.length) {
      return { ok: false, reason: 'out_of_range', fields: fields };
    }

    var missing = [];
    QUESTIONS.forEach(function (q) {
      if (q.options.indexOf(a[q.key]) === -1) { missing.push(q.key); }
    });
    if (missing.length) {
      return { ok: false, reason: 'missing_answer', fields: missing };
    }

    var early = a.elapsed === '6주 이내';
    var cesarean = a.delivery === '제왕절개';
    var preferred = a.pressure;

    // 제품 (압박 '중·강'은 Q5에서 고른 선호 강도, 가정 A1)
    var product = PRODUCTS.panty;
    if (!cesarean && a.area === '복부' && (preferred === '중' || preferred === '강')) {
      product = PRODUCTS.band;
    }

    // 압박 강도: 선호 그대로, 6주 이내 또는 제왕절개면 최대 '약'
    var limited = early || cesarean;
    var pressure = limited ? '약' : preferred;

    // 사이즈: 허리·골반 각각 구해 큰 쪽
    var bySize = SIZE_ORDER.indexOf(sizeByWaist(waist));
    var byHip = SIZE_ORDER.indexOf(sizeByHip(hip));
    var size = SIZE_ORDER[Math.max(bySize, byHip)];

    var notices = [];
    if (Math.abs(SIZE_ORDER.indexOf(size) - SIZE_ORDER.indexOf(a.usual)) === 2) {
      notices.push(NOTICES.recheck);
    }
    if (limited) {
      notices.push(NOTICES.medical);
    }

    return {
      ok: true,
      product: product,
      size: size,
      pressure: pressure,
      notices: notices,
      reasonInputs: {
        delivery: a.delivery,
        area: a.area,
        preferred: preferred,
        waist: waist,
        hip: hip,
        capped: pressure !== preferred
      }
    };
  }

  return {
    QUESTIONS: QUESTIONS,
    RANGES: RANGES,
    NOTICES: NOTICES,
    PRODUCTS: PRODUCTS,
    parseMeasure: parseMeasure,
    recommend: recommend
  };
});
