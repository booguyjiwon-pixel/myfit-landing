/* 화면 갱신 — builder-A
   계산은 js/countdown.js(window.MyfitCountdown)만 쓴다. 여기서는 계산하지 않는다. */
(function () {
  'use strict';

  var NOTICE_TEXT = '신청 접수를 준비하고 있어요. 곧 열립니다.';
  var CLOSED_TEXT = '모집 마감';
  var TODAY_TEXT = 'D-Day · 오늘 마감';

  var api = window.MyfitCountdown;
  var applyBtns = document.querySelectorAll('[data-apply-btn]');

  function findNotice(btn) {
    var box = btn.parentElement;
    return box ? box.querySelector('[data-apply-notice]') : null;
  }

  // ---------- 신청 버튼: '준비 중' 인라인 안내 ----------
  Array.prototype.forEach.call(applyBtns, function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      var form = window.MyfitApplicationForm;
      if (form && typeof form.open === 'function') {
        form.open(btn);
        return;
      }
      var notice = findNotice(btn);
      if (!notice) return;
      notice.hidden = false;
      if (notice.textContent !== NOTICE_TEXT) notice.textContent = NOTICE_TEXT;
    });
  });

  // countdown.js가 없으면 카운트는 건너뛴다(버튼 안내는 동작).
  if (!api || typeof api.getCountdown !== 'function') {
    if (window.console) console.warn('[main.js] MyfitCountdown이 없어 카운트다운을 표시하지 않습니다.');
    return;
  }

  function pad2(n) {
    return typeof api.pad2 === 'function' ? api.pad2(n) : (n < 10 ? '0' : '') + n;
  }

  var largeEls = document.querySelectorAll('[data-countdown="large"]');
  var smallEls = document.querySelectorAll('[data-countdown="small"]');
  var allEls = document.querySelectorAll('[data-countdown]');
  var srEls = document.querySelectorAll('[data-countdown-sr]');

  var lastStatus = null;
  var lastSrMinute = null;
  var timer = null;

  function labelText(c) {
    if (c.status === 'closed') return CLOSED_TEXT;
    if (c.status === 'today') return TODAY_TEXT;
    return c.label;
  }

  function smallText(c) {
    if (c.status === 'closed') return '0시간 0분 0초';
    var hms = pad2(c.hours) + '시간 ' + pad2(c.minutes) + '분 ' + pad2(c.seconds) + '초';
    if (c.status === 'today') return hms;
    return c.days + '일 ' + hms;
  }

  function srText(c) {
    if (c.status === 'closed') return CLOSED_TEXT;
    var t = c.hours + '시간 ' + c.minutes + '분 남음';
    if (c.status === 'open') t = c.days + '일 ' + t;
    return '마감까지 ' + t;
  }

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function setNum(numEl, text) {
    if (!numEl || numEl.textContent === text) return;
    var first = numEl.textContent === '--';
    numEl.textContent = text;
    if (first) return; // 처음 채울 때는 넘김 효과 없음
    numEl.classList.remove('is-flip');
    void numEl.offsetWidth; // 효과 다시 시작
    numEl.classList.add('is-flip');
  }

  function applyStatus(status) {
    // base.css 연결 고리: [data-status="open|today|closed"] (배지·상자 색, 당일 3칸 배치)
    Array.prototype.forEach.call(allEls, function (el) {
      el.setAttribute('data-status', status);
    });
    // 당일에는 일 상자 숨김(hidden), 진행 중·마감에는 보임
    Array.prototype.forEach.call(largeEls, function (el) {
      var dayBox = el.querySelector('[data-unit="days"]');
      if (dayBox) dayBox.hidden = status === 'today';
    });
    if (status === 'closed') {
      Array.prototype.forEach.call(applyBtns, function (btn) {
        btn.disabled = true;
        btn.textContent = CLOSED_TEXT;
        var notice = findNotice(btn);
        if (notice) {
          notice.hidden = true;
          notice.textContent = '';
        }
      });
    }
  }

  function render() {
    var c;
    try {
      c = api.getCountdown(Date.now());
    } catch (e) {
      if (window.console) console.error('[main.js] getCountdown 실패', e);
      stop();
      return;
    }
    if (!c) return;

    var closed = c.status === 'closed';
    var vals = {
      days: closed ? '0' : String(c.days),
      hours: pad2(closed ? 0 : c.hours),
      minutes: pad2(closed ? 0 : c.minutes),
      seconds: pad2(closed ? 0 : c.seconds)
    };
    if (closed) vals.days = pad2(0);

    if (c.status !== lastStatus) {
      applyStatus(c.status);
    }

    var label = labelText(c);

    Array.prototype.forEach.call(largeEls, function (el) {
      setText(el.querySelector('[data-dday-label]'), label);
      ['days', 'hours', 'minutes', 'seconds'].forEach(function (unit) {
        var box = el.querySelector('[data-unit="' + unit + '"]');
        if (!box) return;
        var numEl = box.querySelector('.countdown__num') || box;
        setNum(numEl, vals[unit]);
      });
    });

    var small = smallText(c);
    Array.prototype.forEach.call(smallEls, function (el) {
      var prefix = closed ? '' : (el.getAttribute('data-dday-prefix') || '');
      setText(el.querySelector('[data-dday-label]'), prefix + label);
      setText(el.querySelector('[data-count-text]'), small);
    });

    // 화면 읽기용: 1분 단위로만 갱신, 마감 순간 한 번 알림
    var srKey = closed ? 'closed' : c.status + ':' + c.days + ':' + c.hours + ':' + c.minutes;
    if (srKey !== lastSrMinute) {
      lastSrMinute = srKey;
      var sr = srText(c);
      Array.prototype.forEach.call(srEls, function (el) { setText(el, sr); });
    }

    lastStatus = c.status;
    if (closed) stop();
  }

  function stop() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  render();
  if (lastStatus !== 'closed') {
    timer = setInterval(render, 1000);
  }
})();
