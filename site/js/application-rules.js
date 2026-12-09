/*
 * application-rules.js — 체험단 신청 폼 규칙 전용 (화면 코드·DOM 없음, Supabase 모름)
 * 브라우저: window.MyfitApplicationRules / Node: module.exports (같은 객체)
 * 규칙·문구는 PRD V4-C(입력 규칙 + 해석 메모)·V4-E-2·V4-F-2 그대로.
 * 마감 판단은 countdown.js(window.MyfitCountdown)의 getCountdown을 그대로 쓴다.
 * processApplication은 예외를 던지지 않고 결과 값으로만 알린다.
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitApplicationRules = api;
  }
})(typeof window !== 'undefined' ? window : null, function (root) {
  'use strict';

  var POSTPARTUM_OPTIONS = Object.freeze(['6주 이내', '6주~3개월', '3~6개월', '6~12개월']);

  var PRODUCT_OPTIONS = Object.freeze({
    panty: '하이웨스트 세미보정 팬티',
    bellyband: '산후 벨리밴드형 보정밴드',
    undecided: '아직 모르겠어요'
  });

  var DEFAULT_PRODUCT = 'undecided';
  var NAME_MAX = 20;

  var MESSAGES = Object.freeze({
    name: '이름을 입력해 주세요',
    phone: '휴대폰 번호를 확인해 주세요',
    postpartum: '출산 후 경과를 골라 주세요',
    product: '관심 제품을 다시 골라 주세요',
    agree: '개인정보 수집에 동의해 주세요',
    closed: '모집이 마감됐어요',
    duplicate: '이미 신청하셨어요. 선정 결과를 기다려 주세요',
    failed: '잠시 후 다시 시도해 주세요',
    done: '신청이 완료됐어요',
    announce: '선정 발표일: 추후 안내 예정',
    consentNote: '체험단 선정 연락을 위해 이름 · 휴대폰 번호를 받습니다. 보관 기간: 추후 안내 예정',
    agreeLabel: '개인정보 수집·이용에 동의해요 (필수)',
    sending: '신청하는 중이에요',
    close: '닫기'
  });

  // 저장 담당(submitApplication)이 돌려주는 값 → 결과 상태
  var STORE_STATUS = {
    '완료': 'done',
    '중복': 'duplicate',
    '마감': 'closed',
    '실패': 'failed'
  };

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function getCountdownApi() {
    if (root && root.MyfitCountdown) {
      return root.MyfitCountdown;
    }
    if (typeof module === 'object' && module && typeof module.require === 'function') {
      try {
        return module.require('./countdown.js');
      } catch {
        return null;
      }
    }
    return null;
  }

  // 마감 여부: countdown.js와 같은 계산(getCountdown(nowMs).status === 'closed')
  // countdown.js를 찾지 못하면 화면에서는 막지 않는다(데이터베이스가 마감 뒤 저장을 거절하고, 그때 '마감'으로 안내).
  function isClosed(nowMs) {
    var countdown = getCountdownApi();
    if (!countdown || typeof countdown.getCountdown !== 'function') {
      return false;
    }
    return countdown.getCountdown(nowMs).status === 'closed';
  }

  // 하이픈·공백을 지운 뒤 010으로 시작하는 11자리면 '010-XXXX-XXXX', 아니면 null
  function normalizePhone(text) {
    if (typeof text !== 'string') {
      return null;
    }
    var digits = text.replace(/[-\s]/g, '');
    if (!/^010\d{8}$/.test(digits)) {
      return null;
    }
    return digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7);
  }

  // 앞뒤 공백을 뺀 이름(코드 포인트 기준 1~20자), 아니면 null
  function cleanName(text) {
    if (typeof text !== 'string') {
      return null;
    }
    var t = text.trim();
    var length = Array.from(t).length;
    if (length < 1 || length > NAME_MAX) {
      return null;
    }
    return t;
  }

  function cleanProduct(value) {
    if (value === undefined || value === null || value === '') {
      return DEFAULT_PRODUCT;
    }
    if (typeof value === 'string' && hasOwn(PRODUCT_OPTIONS, value)) {
      return value;
    }
    return null;
  }

  // 마감을 먼저 보고, 그다음 틀린 칸을 모두 한꺼번에 알린다.
  function validateApplication(input, nowMs) {
    if (isClosed(nowMs)) {
      return { ok: false, status: 'closed', message: MESSAGES.closed };
    }

    var data = input && typeof input === 'object' ? input : {};
    var errors = {};

    var name = cleanName(data.name);
    if (name === null) {
      errors.name = MESSAGES.name;
    }

    var phone = normalizePhone(data.phone);
    if (phone === null) {
      errors.phone = MESSAGES.phone;
    }

    var postpartum = data.postpartum;
    if (typeof postpartum !== 'string' || POSTPARTUM_OPTIONS.indexOf(postpartum) === -1) {
      errors.postpartum = MESSAGES.postpartum;
    }

    var product = cleanProduct(data.product);
    if (product === null) {
      errors.product = MESSAGES.product;
    }

    if (data.agree !== true) {
      errors.agree = MESSAGES.agree;
    }

    if (Object.keys(errors).length > 0) {
      return { ok: false, status: 'invalid', errors: errors };
    }

    return {
      ok: true,
      value: {
        name: name,
        phone: phone,
        postpartum: postpartum,
        product: product,
        agree_privacy: true
      }
    };
  }

  // 데이터베이스 오류 → '중복' / '마감' / '실패'
  function classifyError(error) {
    try {
      if (!error || typeof error !== 'object') {
        return '실패';
      }
      var code = String(error.code === undefined || error.code === null ? '' : error.code);
      if (code === '23505') {
        return '중복';
      }
      if (code === 'P0001' && error.hint === 'application_closed') {
        return '마감';
      }
    } catch {
      /* 아래 '실패'로 */
    }
    return '실패';
  }

  // 퀴즈 결과 제품 이름 → panty / bellyband, 모르면 undecided
  function productIdFromQuizName(name) {
    var t = typeof name === 'string' ? name.trim() : '';
    if (t === PRODUCT_OPTIONS.panty) {
      return 'panty';
    }
    if (t === PRODUCT_OPTIONS.bellyband) {
      return 'bellyband';
    }
    return DEFAULT_PRODUCT;
  }

  function resolveNow(now) {
    try {
      var v = typeof now === 'function' ? now() : now;
      var n = Number(v);
      if (v !== undefined && v !== null && isFinite(n)) {
        return n;
      }
    } catch {
      /* 아래 현재 시각으로 */
    }
    return Date.now();
  }

  function resultFor(status, input) {
    if (status === 'done') {
      return { status: 'done', message: MESSAGES.done, input: input };
    }
    if (status === 'duplicate') {
      return { status: 'duplicate', message: MESSAGES.duplicate, keepInput: true, input: input };
    }
    if (status === 'closed') {
      return { status: 'closed', message: MESSAGES.closed, input: input };
    }
    return { status: 'failed', message: MESSAGES.failed, keepInput: true, input: input };
  }

  // 검사 → 통과하면 저장 담당 1번 호출 → 결과. 자동 재시도는 하지 않는다.
  async function processApplication(input, options) {
    try {
      var opts = options || {};
      var checked = validateApplication(input, resolveNow(opts.now));

      if (!checked.ok) {
        if (checked.status === 'closed') {
          return resultFor('closed', input);
        }
        return { status: 'invalid', errors: checked.errors, keepInput: true, input: input };
      }

      if (typeof opts.submitApplication !== 'function') {
        return resultFor('failed', input);
      }

      var answer;
      try {
        answer = await opts.submitApplication(checked.value);
      } catch {
        return resultFor('failed', input);
      }

      var status = typeof answer === 'string' && hasOwn(STORE_STATUS, answer) ? STORE_STATUS[answer] : 'failed';
      return resultFor(status, input);
    } catch {
      return resultFor('failed', input);
    }
  }

  return {
    POSTPARTUM_OPTIONS: POSTPARTUM_OPTIONS,
    PRODUCT_OPTIONS: PRODUCT_OPTIONS,
    MESSAGES: MESSAGES,
    normalizePhone: normalizePhone,
    validateApplication: validateApplication,
    processApplication: processApplication,
    classifyError: classifyError,
    productIdFromQuizName: productIdFromQuizName
  };
});
