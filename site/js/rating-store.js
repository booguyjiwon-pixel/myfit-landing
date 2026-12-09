/*
 * v5: Supabase 함수 submit_rating·get_rating_summary로 저장·요약
 *
 * rating-store.js — 기대 별점 저장·읽기·요약 (화면·DOM 없음)
 * 브라우저: window.MyfitRatingStore / Node: module.exports (같은 객체)
 * 별점·제품 검사는 rating-rules.js(window.MyfitRatingRules)를 사용한다.
 * 서버: rpc('submit_rating')·rpc('get_rating_summary') 두 가지만 쓴다(표 직접 접근 없음).
 * 브라우저 저장소(localStorage): 방문자 ID와 내 별점만 기억한다. 내 별점은 서버 저장 성공 뒤에만 기록한다.
 * 주소·공개 키는 supabase-config.js(window.MyfitSupabaseConfig)에서 읽기만 한다.
 * 세 함수는 예외를 던지지 않고 값으로만 알린다.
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
  var RPC_SUBMIT = 'submit_rating';
  var RPC_SUMMARY = 'get_rating_summary';
  var TIMEOUT_MS = 15000;

  // ---- DOMContentLoaded 플래그 (PRD V5-E-3) ----
  // defer 실행 때 readyState는 이미 'interactive'이므로 readyState로 판단하지 않고 이벤트로 판단한다.
  var domReady = true;
  var domReadyPromise = Promise.resolve();
  (function watchDomReady() {
    try {
      var doc = root && root.document;
      if (!doc || typeof doc.addEventListener !== 'function' || doc.readyState === 'complete') {
        return;
      }
      domReady = false;
      domReadyPromise = new Promise(function (resolve) {
        doc.addEventListener('DOMContentLoaded', function () {
          domReady = true;
          resolve();
        }, { once: true });
      });
    } catch {
      domReady = true;
      domReadyPromise = Promise.resolve();
    }
  })();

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

  // ---- 기본 클라이언트: 필요한 순간에 한 번 만들어 재사용 (실패는 기억하지 않음) ----
  var sharedClient = null;

  function isClient(c) {
    return !!c && typeof c.rpc === 'function';
  }

  function tryCreateClient() {
    if (sharedClient) {
      return sharedClient;
    }
    try {
      var lib = root && root.supabase;
      var config = root && root.MyfitSupabaseConfig;
      if (!lib || typeof lib.createClient !== 'function' || !config ||
          typeof config.url !== 'string' || !config.url ||
          typeof config.publishableKey !== 'string' || !config.publishableKey) {
        return null;
      }
      var created = lib.createClient(config.url, config.publishableKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
      });
      if (isClient(created)) {
        sharedClient = created;
      }
    } catch {
      /* 다음 호출 때 다시 시도 */
    }
    return sharedClient;
  }

  // 라이브러리·설정이 아직 없고 DOMContentLoaded 전이면 그 이벤트까지 기다린 뒤 한 번 더 확인한다.
  function defaultGetClient() {
    var c = tryCreateClient();
    if (c || domReady) {
      return Promise.resolve(c);
    }
    return domReadyPromise.then(tryCreateClient);
  }

  function withTimeout(promise, ms) {
    var timer = null;
    var timeout = new Promise(function (resolve) {
      timer = setTimeout(function () {
        resolve({ timedOut: true });
      }, ms);
    });
    return Promise.race([promise, timeout]).then(
      function (result) {
        clearTimeout(timer);
        return result;
      },
      function (err) {
        clearTimeout(timer);
        throw err;
      }
    );
  }

  function createRatingStore(getStorage, getClient) {
    var clientSource = typeof getClient === 'function' ? getClient : defaultGetClient;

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

    function acquireClient() {
      return Promise.resolve()
        .then(function () {
          return clientSource();
        })
        .then(
          function (c) {
            return isClient(c) ? c : null;
          },
          function () {
            return null;
          }
        );
    }

    // 클라이언트 준비(기다림 포함)와 서버 응답을 합쳐 15초 제한. 실패는 모두 null.
    function callRpc(name, args) {
      var work = acquireClient().then(function (c) {
        if (!c) {
          return null;
        }
        return c.rpc(name, args);
      });
      return withTimeout(work, TIMEOUT_MS).then(
        function (response) {
          if (!response || typeof response !== 'object' || response.timedOut || response.error) {
            return null;
          }
          return response;
        },
        function () {
          return null;
        }
      );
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

    function toCount(value) {
      var n = value;
      if (typeof n === 'string' && /^\d+$/.test(n)) {
        n = Number(n);
      }
      if (typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 0) {
        return n;
      }
      return null;
    }

    function toAverage(value) {
      if (typeof value === 'number') {
        return isFinite(value) ? value : null;
      }
      if (typeof value === 'string' && value.trim() !== '') {
        var n = Number(value);
        return isFinite(n) ? n : null;
      }
      return null;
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
          try {
            s.setItem(VISITOR_KEY, visitorId);
          } catch {
            return { ok: false, reason: 'unavailable' };
          }
        }
        var response = await callRpc(RPC_SUBMIT, {
          visitor_id: visitorId,
          product_id: productId,
          stars: rating
        });
        if (!response) {
          return { ok: false, reason: 'unavailable' };
        }
        var saved = rules.isValidRating(response.data) ? response.data : rating;
        try {
          s.setItem(
            RATING_KEY_PREFIX + productId,
            JSON.stringify({ rating: saved, visitorId: visitorId, savedAt: new Date().toISOString() })
          );
        } catch {
          /* 서버에는 저장됨. 브라우저 기억만 못 함 */
        }
        return { ok: true, rating: saved };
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
        var rules = getRules();
        if (!rules.isValidProductId(productId)) {
          return emptySummary();
        }
        var response = await callRpc(RPC_SUMMARY, { product_id: productId });
        if (!response || !Array.isArray(response.data)) {
          return emptySummary();
        }
        var row = response.data[0];
        if (!row || typeof row !== 'object') {
          return emptySummary();
        }
        var count = toCount(row.participant_count);
        var average = toAverage(row.average);
        if (count === null || count === 0 || average === null) {
          return emptySummary();
        }
        return { average: average, participantCount: count };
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
