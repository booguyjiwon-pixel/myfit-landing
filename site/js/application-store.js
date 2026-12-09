/*
 * application-store.js — 체험단 신청 저장 담당 (화면·DOM·문구 없음)
 * 브라우저: window.MyfitApplicationStore / Node: module.exports (같은 객체)
 * 내보내는 것은 submitApplication(value) 하나뿐이다.
 * 결과는 '완료' / '중복' / '마감' / '실패' 중 하나이며, 예외를 던지지 않는다.
 * applications 표에 넣기(insert)만 한다. 읽기·고치기·지우기·rpc는 쓰지 않는다.
 * 입력값을 콘솔·브라우저 저장소·쿠키·URL에 남기지 않는다.
 */
(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MyfitApplicationStore = api;
  }
})(typeof window !== 'undefined' ? window : null, function (root) {
  'use strict';

  var TABLE = 'applications';
  var TIMEOUT_MS = 15000;
  var RESULTS = ['완료', '중복', '마감', '실패'];
  var FAILED = '실패';

  var client = null;

  function loadNodeModule(path) {
    try {
      if (typeof module === 'object' && module && typeof module.require === 'function') {
        return module.require(path);
      }
    } catch {
      /* 없으면 null */
    }
    return null;
  }

  function getConfig() {
    if (root && root.MyfitSupabaseConfig) {
      return root.MyfitSupabaseConfig;
    }
    return loadNodeModule('./supabase-config.js');
  }

  function getRules() {
    if (root && root.MyfitApplicationRules) {
      return root.MyfitApplicationRules;
    }
    return loadNodeModule('./application-rules.js');
  }

  function getLibrary() {
    if (root && root.supabase && typeof root.supabase.createClient === 'function') {
      return root.supabase;
    }
    return null;
  }

  function getClient() {
    if (client) {
      return client;
    }
    var lib = getLibrary();
    var config = getConfig();
    if (!lib || !config || typeof config.url !== 'string' || !config.url ||
        typeof config.publishableKey !== 'string' || !config.publishableKey) {
      return null;
    }
    var created = lib.createClient(config.url, config.publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    if (created && typeof created.from === 'function') {
      client = created;
    }
    return client;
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

  function classify(error) {
    try {
      var rules = getRules();
      if (!rules || typeof rules.classifyError !== 'function') {
        return FAILED;
      }
      var result = rules.classifyError(error);
      if (result === '중복' || result === '마감' || result === '실패') {
        return result;
      }
    } catch {
      /* 아래 실패로 */
    }
    return FAILED;
  }

  async function submitApplication(value) {
    try {
      if (!value || typeof value !== 'object') {
        return FAILED;
      }
      var c = getClient();
      if (!c) {
        return FAILED;
      }
      var row = {
        name: value.name,
        phone: value.phone,
        postpartum: value.postpartum,
        product: value.product,
        agree_privacy: true
      };
      var response = await withTimeout(Promise.resolve(c.from(TABLE).insert(row)), TIMEOUT_MS);
      if (!response || response.timedOut) {
        return FAILED;
      }
      if (!response.error) {
        return RESULTS[0];
      }
      return classify(response.error);
    } catch {
      return FAILED;
    }
  }

  return { submitApplication: submitApplication };
});
