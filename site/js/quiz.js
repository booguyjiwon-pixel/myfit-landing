/* quiz.js — 화면 전환·입력·결과 표시 (builder-B)
   규칙(제품·사이즈·압박 강도·범위)은 window.MyfitQuizRules만 부른다. 여기서 계산하지 않는다.
   응답은 이 파일의 변수에만 둔다(저장·전송·주소 변경 없음). */
(function () {
  'use strict';

  var rules = window.MyfitQuizRules;
  if (!rules || typeof rules.recommend !== 'function' || !rules.QUESTIONS) {
    if (window.console) console.warn('[quiz.js] MyfitQuizRules가 없어 퀴즈를 시작할 수 없습니다.');
    return;
  }

  var TOTAL = 6;
  var SKIP_TEXT = '보기를 하나 골라 주세요';
  var NOT_NUMBER_TEXT = '숫자로 입력해 주세요';
  var FIELD_LABEL = { waist: '허리', hip: '골반' };

  var root = document.querySelector('[data-quiz]');
  if (!root) return;

  var screens = {};
  Array.prototype.forEach.call(root.querySelectorAll('[data-screen]'), function (el) {
    screens[el.getAttribute('data-screen')] = el;
  });
  var qScreen = screens.question;
  var mScreen = screens.measure;
  var rScreen = screens.result;

  var optionsBox = qScreen.querySelector('[data-options]');
  var qTitle = qScreen.querySelector('[data-title]');
  var skipNotice = qScreen.querySelector('[data-skip-notice]');
  var prevBtnQ = qScreen.querySelector('[data-prev]');

  var inputs = {
    waist: mScreen.querySelector('[data-field="waist"]'),
    hip: mScreen.querySelector('[data-field="hip"]')
  };
  var errors = {
    waist: mScreen.querySelector('[data-error="waist"]'),
    hip: mScreen.querySelector('[data-error="hip"]')
  };

  var QUESTIONS = rules.QUESTIONS;
  var answers = {}; // 응답은 변수에만
  var step = 0;     // 0 = 시작, 1~5 = 설문, 6 = 치수

  // ---------- 화면 전환 ----------
  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    var title = screens[name].querySelector('[data-title]');
    window.scrollTo(0, 0);
    if (title) title.focus({ preventScroll: true });
  }

  function setProgress(screen, n) {
    var text = screen.querySelector('[data-progress-text]');
    var sr = screen.querySelector('[data-progress-sr]');
    var prog = screen.querySelector('.quiz-progress');
    if (text) text.textContent = n + ' / ' + TOTAL;
    if (sr) sr.textContent = TOTAL + '단계 중 ' + n + '단계';
    if (prog) prog.style.setProperty('--quiz-progress', String(Math.round((n / TOTAL) * 10000) / 100));
  }

  // ---------- 설문 ----------
  function renderQuestion(n) {
    var q = QUESTIONS[n - 1];
    step = n;
    qScreen.setAttribute('data-step', String(n));
    setProgress(qScreen, n);
    qTitle.textContent = q.title;
    optionsBox.textContent = '';
    skipNotice.hidden = true;
    skipNotice.textContent = '';
    prevBtnQ.hidden = n === 1;

    q.options.forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-option';
      b.setAttribute('data-value', label);
      b.textContent = label;
      var on = answers[q.key] === label;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) b.classList.add('is-selected');
      optionsBox.appendChild(b);
    });
    show('question');
  }

  optionsBox.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.quiz-option') : null;
    if (!btn || !optionsBox.contains(btn)) return;
    var q = QUESTIONS[step - 1];
    answers[q.key] = btn.getAttribute('data-value');
    Array.prototype.forEach.call(optionsBox.children, function (el) {
      var on = el === btn;
      el.classList.toggle('is-selected', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    skipNotice.hidden = true;
    skipNotice.textContent = '';
  });

  qScreen.querySelector('[data-next]').addEventListener('click', function () {
    var q = QUESTIONS[step - 1];
    if (!answers[q.key]) {
      skipNotice.textContent = SKIP_TEXT;
      skipNotice.hidden = false;
      return;
    }
    if (step < QUESTIONS.length) renderQuestion(step + 1);
    else renderMeasure();
  });

  prevBtnQ.addEventListener('click', function () {
    if (step > 1) renderQuestion(step - 1);
  });

  // ---------- 치수 ----------
  function clearError(field) {
    inputs[field].classList.remove('is-invalid');
    inputs[field].removeAttribute('aria-invalid');
    inputs[field].setAttribute('aria-describedby', field + '-hint');
    errors[field].hidden = true;
    errors[field].textContent = '';
  }

  function setError(field, text) {
    inputs[field].classList.add('is-invalid');
    inputs[field].setAttribute('aria-invalid', 'true');
    inputs[field].setAttribute('aria-describedby', field + '-hint ' + field + '-error');
    errors[field].textContent = text;
    errors[field].hidden = false;
  }

  function rangeText(field) {
    var r = rules.RANGES[field];
    return FIELD_LABEL[field] + ' 둘레는 ' + r.min + '~' + r.max + 'cm 사이로 다시 입력해 주세요';
  }

  function renderMeasure() {
    step = TOTAL;
    setProgress(mScreen, TOTAL);
    show('measure');
  }

  function focusField(field) {
    var el = inputs[field];
    el.focus();
    if (el.scrollIntoView) el.scrollIntoView({ block: 'center' });
  }

  ['waist', 'hip'].forEach(function (f) {
    inputs[f].addEventListener('focus', function () {
      if (inputs[f].scrollIntoView) inputs[f].scrollIntoView({ block: 'center' });
    });
  });

  mScreen.querySelector('[data-prev]').addEventListener('click', function () {
    renderQuestion(QUESTIONS.length);
  });

  mScreen.querySelector('[data-submit]').addEventListener('click', function () {
    var fields = ['waist', 'hip'];
    var bad = [];
    var values = {};
    fields.forEach(function (f) {
      clearError(f);
      var text = inputs[f].value.replace(/,/g, '.').trim();
      var p = rules.parseMeasure(text);
      if (p && p.ok) values[f] = p.value;
      else {
        bad.push(f);
        setError(f, NOT_NUMBER_TEXT);
      }
    });
    if (bad.length) { focusField(bad[0]); return; }

    var input = {};
    QUESTIONS.forEach(function (q) { input[q.key] = answers[q.key]; });
    input.waist = values.waist;
    input.hip = values.hip;

    var res = rules.recommend(input);
    if (!res || !res.ok) {
      var list = (res && res.fields && res.fields.length) ? res.fields : fields;
      var notNumber = res && res.reason === 'not_number';
      list.forEach(function (f) {
        setError(f, notNumber ? NOT_NUMBER_TEXT : rangeText(f));
      });
      focusField(list[0]);
      return;
    }
    renderResult(res, values);
  });

  // ---------- 결과 ----------
  function reasonText(res, values) {
    var r = res.reasonInputs || {};
    var head = r.delivery + '·' + r.area + ' 고민·압박 \'' + r.preferred + '\' ';
    var body = r.capped
      ? head + '선호로 입력하셔서 압박 강도는 \'' + res.pressure + '\'으로 안내했어요'
      : head + '선호에 맞췄어요';
    return body + ' · 허리 ' + values.waist + 'cm · 골반 ' + values.hip + 'cm 기준';
  }

  function renderResult(res, values) {
    function field(name) { return rScreen.querySelector('[data-result="' + name + '"]'); }
    field('product').textContent = res.product;
    field('size').textContent = res.size;
    field('pressure').textContent = res.pressure;
    field('reason').textContent = reasonText(res, values);

    var list = rScreen.querySelector('[data-result-notices]');
    list.textContent = '';
    (res.notices || []).forEach(function (t) {
      var li = document.createElement('li');
      li.className = 'quiz-notice';
      li.textContent = t;
      list.appendChild(li);
    });
    list.hidden = list.children.length === 0;
    show('result');
  }

  // ---------- 시작·다시 하기 ----------
  screens.start.querySelector('[data-start]').addEventListener('click', function () {
    renderQuestion(1);
  });

  rScreen.querySelector('[data-restart]').addEventListener('click', function () {
    answers = {};
    ['waist', 'hip'].forEach(function (f) { inputs[f].value = ''; clearError(f); });
    var an = rScreen.querySelector('[data-apply-notice]');
    if (an) { an.hidden = true; an.textContent = ''; }
    renderQuestion(1);
  });
})();
