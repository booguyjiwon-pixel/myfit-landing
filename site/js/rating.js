/* rating.js — 기대 별점 남기기 화면(v3). 저장은 window.MyfitRatingStore의 세 함수만 사용한다. */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var STAR_POINTS = '12 2.5 14.9 8.8 21.7 9.5 16.6 14.1 18.1 20.9 12 17.4 5.9 20.9 7.4 14.1 2.3 9.5 9.1 8.8';
  var TEXT_QUESTION = '이 제품, 얼마나 기대되나요?';
  var TEXT_MINE_TAIL = ' · 다시 누르면 바뀌어요';
  var TEXT_ERROR = '지금은 별점을 저장할 수 없어요';

  function getStore() {
    var s = window.MyfitRatingStore;
    return s && typeof s === 'object' ? s : null;
  }

  // 저장 함수 호출을 예외·reject 없이 Promise로 돌려준다. 실패하면 fallback 값.
  function safeCall(name, args, fallback) {
    try {
      var store = getStore();
      if (!store || typeof store[name] !== 'function') { return Promise.resolve(fallback); }
      return Promise.resolve(store[name].apply(store, args)).then(function (v) { return v; }, function () { return fallback; });
    } catch {
      return Promise.resolve(fallback);
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text !== undefined) { node.textContent = text; }
    return node;
  }

  function makeIcon() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'rating__icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', STAR_POINTS);
    svg.appendChild(poly);
    return svg;
  }

  function starText(n) {
    var s = '';
    for (var i = 1; i <= 5; i++) { s += i <= n ? '★' : '☆'; }
    return s;
  }

  function isValid(n) {
    return typeof n === 'number' && n >= 1 && n <= 5 && Math.floor(n) === n;
  }

  function mount(root) {
    var id = root.getAttribute('data-product-id');
    if (!id) { return; }
    while (root.firstChild) { root.removeChild(root.firstChild); }

    var question = el('p', 'rating__question', TEXT_QUESTION);
    question.id = 'rating-question-' + id;

    var group = el('div', 'rating__stars');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', question.id);

    var buttons = [];
    for (var i = 1; i <= 5; i++) {
      var b = el('button', 'rating__star');
      b.type = 'button';
      b.setAttribute('aria-label', '별 ' + i + '개');
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('data-value', String(i));
      b.appendChild(makeIcon());
      group.appendChild(b);
      buttons.push(b);
    }

    var mine = el('p', 'rating__mine');
    mine.id = 'rating-status-' + id;
    mine.setAttribute('role', 'status');
    mine.setAttribute('aria-live', 'polite');

    var avg = el('p', 'rating__avg');

    var notice = el('div', 'rating__notice');
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    var error = el('p', 'rating__error', TEXT_ERROR);
    error.id = 'rating-error-' + id;
    error.hidden = true;
    notice.appendChild(error);

    root.appendChild(question);
    root.appendChild(group);
    root.appendChild(mine);
    root.appendChild(avg);
    root.appendChild(notice);

    var visibleSpan = null;
    var starsSpan = null;
    var srSpan = null;

    function ensureMineSpans() {
      if (visibleSpan) { return; }
      visibleSpan = el('span');
      visibleSpan.setAttribute('aria-hidden', 'true');
      visibleSpan.appendChild(document.createTextNode('내 별점 '));
      starsSpan = el('span', 'rating__mine-stars');
      visibleSpan.appendChild(starsSpan);
      visibleSpan.appendChild(document.createTextNode(TEXT_MINE_TAIL));
      srSpan = el('span', 'visually-hidden');
      mine.appendChild(visibleSpan);
      mine.appendChild(srSpan);
    }

    // 버튼은 다시 만들지 않고 클래스·aria-pressed만 바꾼다.
    function showRating(n, withEffect) {
      var firstTime = !visibleSpan;
      for (var k = 0; k < buttons.length; k++) {
        var v = k + 1;
        buttons[k].classList.toggle('is-filled', v <= n);
        buttons[k].setAttribute('aria-pressed', v === n ? 'true' : 'false');
      }
      ensureMineSpans();
      starsSpan.textContent = starText(n);
      srSpan.textContent = '내 별점 별 ' + n + '개' + TEXT_MINE_TAIL;
      if (withEffect && firstTime) {
        mine.classList.add('is-fade');
      }
      if (withEffect) {
        var btn = buttons[n - 1];
        btn.classList.remove('is-pop');
        void btn.offsetWidth;
        btn.classList.add('is-pop');
      }
    }

    // 평균 자리: 서버 요약만 보여 준다. 첫 응답 전·규칙 없음·앞뒤 안 맞는 값은 비워 둔다.
    function summaryText(sum) {
      var rules = window.MyfitRatingRules;
      if (!rules || typeof rules.formatAverage !== 'function' || typeof rules.EMPTY_TEXT !== 'string' || !sum) { return ''; }
      var count = sum.participantCount;
      if (typeof count !== 'number' || !isFinite(count) || count < 0 || Math.floor(count) !== count) { return ''; }
      if (count === 0) { return rules.EMPTY_TEXT; }
      var text = rules.formatAverage(sum.average);
      return typeof text === 'string' ? '★ ' + text + ' · ' + count + '명이 기대해요' : '';
    }

    // 겹친 요청은 마지막 것만 반영한다.
    var summarySeq = 0;
    function loadSummary() {
      var seq = ++summarySeq;
      safeCall('getSummary', [id], { average: null, participantCount: 0 }).then(function (sum) {
        if (seq === summarySeq) { avg.textContent = summaryText(sum); }
      });
    }

    mine.addEventListener('animationend', function () { mine.classList.remove('is-fade'); });
    buttons.forEach(function (btn) {
      btn.addEventListener('animationend', function () { btn.classList.remove('is-pop'); });
      btn.addEventListener('click', function () {
        var value = Number(btn.getAttribute('data-value'));
        safeCall('saveRating', [id, value], { ok: false, reason: 'unavailable' }).then(function (res) {
          if (res && res.ok === true) {
            error.hidden = true;
            showRating(isValid(res.rating) ? res.rating : value, true);
            loadSummary();
          } else {
            error.hidden = false;
          }
        });
      });
    });

    // 새로 고침 복원: 효과 없음, 읽기 실패는 처음 상태와 같게.
    safeCall('getMyRating', [id], null).then(function (saved) {
      if (isValid(saved)) { showRating(saved, false); }
    });
    loadSummary();
  }

  function init() {
    var roots = document.querySelectorAll('[data-rating]');
    for (var i = 0; i < roots.length; i++) {
      try { mount(roots[i]); } catch { while (roots[i].firstChild) { roots[i].removeChild(roots[i].firstChild); } }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
