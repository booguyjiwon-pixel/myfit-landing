/* application.js — 체험단 신청 창 화면(v4).
   검사·문구는 window.MyfitApplicationRules, 저장은 window.MyfitApplicationStore.submitApplication만 쓴다.
   Supabase·오류 코드는 여기서 다루지 않는다. 입력값은 console·브라우저 저장소에 남기지 않는다. */
(function () {
  'use strict';

  // <dialog> 미지원이면 내보내지 않는다 → main.js가 기존 '준비 중' 안내를 보여 준다(PRD E-5 대체 동작).
  if (typeof document.createElement('dialog').showModal !== 'function') { return; }

  // 규칙 파일이 없을 때만 쓰는 같은 글자(PRD V4-F-2 / design-spec V4-D5 그대로)
  var TEXT_FAILED = '잠시 후 다시 시도해 주세요';
  var TEXT_CLOSED = '모집이 마감됐어요';
  var TEXT_DONE = '신청이 완료됐어요';
  var TEXT_DONE_SUB = '선정 발표일: 추후 안내 예정';
  var TEXT_SUBMIT = '신청하기';
  var TEXT_SUBMITTING = '신청하는 중이에요';
  var FALLBACK_POSTPARTUM = ['6주 이내', '6주~3개월', '3~6개월', '6~12개월'];
  var PRODUCT_IDS = ['panty', 'bellyband', 'undecided'];
  var FALLBACK_PRODUCTS = {
    panty: '하이웨스트 세미보정 팬티',
    bellyband: '산후 벨리밴드형 보정밴드',
    undecided: '아직 모르겠어요'
  };
  var DEFAULT_PRODUCT = 'undecided';
  var FIELD_ORDER = ['name', 'phone', 'postpartum', 'product', 'agree'];

  var TEMPLATE =
    '<header class="application__head">' +
      '<h2 class="application__title" id="application-title" tabindex="-1">체험단 신청</h2>' +
      '<button type="button" class="application__close" aria-label="닫기" data-application-close>' +
        '<svg class="application__close-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          '<path d="M6 6l12 12M18 6L6 18"/>' +
        '</svg>' +
      '</button>' +
    '</header>' +
    '<div class="application__body">' +
      '<form class="application__form" novalidate data-application-form>' +
        '<div class="application__field">' +
          '<label class="application__label" for="application-name">이름(또는 닉네임)</label>' +
          '<p class="application__hint" id="application-name-hint">20자 이내</p>' +
          '<input class="application__input" id="application-name" name="name" type="text"' +
            ' autocomplete="name" required aria-describedby="application-name-hint">' +
          '<p class="application__error" id="application-name-error" hidden></p>' +
        '</div>' +
        '<div class="application__field">' +
          '<label class="application__label" for="application-phone">휴대폰</label>' +
          '<p class="application__hint" id="application-phone-hint">010-0000-0000</p>' +
          '<input class="application__input" id="application-phone" name="phone" type="tel"' +
            ' inputmode="numeric" autocomplete="tel-national" required' +
            ' aria-describedby="application-phone-hint">' +
          '<p class="application__error" id="application-phone-error" hidden></p>' +
        '</div>' +
        '<fieldset class="application__group" id="application-postpartum">' +
          '<legend class="application__label">출산 후 경과</legend>' +
          '<div class="application__choices" data-application-choices="postpartum"></div>' +
          '<p class="application__error" id="application-postpartum-error" hidden></p>' +
        '</fieldset>' +
        '<fieldset class="application__group" id="application-product">' +
          '<legend class="application__label">관심 제품</legend>' +
          '<div class="application__choices" data-application-choices="product"></div>' +
          '<p class="application__error" id="application-product-error" hidden></p>' +
        '</fieldset>' +
        '<div class="application__group">' +
          '<label class="application__agree">' +
            '<input class="application__agree-input" id="application-agree" name="agree" type="checkbox"' +
              ' required aria-describedby="application-privacy">' +
            '<span class="application__agree-text">개인정보 수집·이용에 동의해요 (필수)</span>' +
          '</label>' +
          '<p class="application__error" id="application-agree-error" hidden></p>' +
          '<p class="application__privacy" id="application-privacy">체험단 선정 연락을 위해 이름 · 휴대폰 번호를 받습니다. 보관 기간: 추후 안내 예정</p>' +
        '</div>' +
        '<div class="application__status" role="status" aria-live="polite">' +
          '<p class="application__notice" hidden data-application-notice-box></p>' +
        '</div>' +
        '<button type="submit" class="application__submit" data-application-submit>신청하기</button>' +
      '</form>' +
      '<div class="application__result-live" role="status" aria-live="polite">' +
        '<div class="application__result" hidden data-application-result>' +
          '<p class="application__result-title" tabindex="-1" data-application-result-title></p>' +
          '<p class="application__result-sub" hidden data-application-result-sub></p>' +
          '<button type="button" class="application__submit application__result-close" data-application-close>닫기</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  var ui = null;          // 만든 창의 요소 모음(처음 open 때 한 번)
  var opener = null;      // 창을 연 버튼(닫을 때 초점 복귀)
  var submitting = false;
  var timer = null;
  var noticeTimer = null;

  // ---------- 외부 전역 (호출 시점에 읽음) ----------
  function getRules() {
    var r = window.MyfitApplicationRules;
    return r && typeof r === 'object' ? r : null;
  }

  function getSubmit() {
    var s = window.MyfitApplicationStore;
    if (s && typeof s.submitApplication === 'function') {
      return function (value) { return s.submitApplication(value); };
    }
    return function () { return Promise.resolve('실패'); };
  }

  function isClosedNow() {
    var api = window.MyfitCountdown;
    if (!api || typeof api.getCountdown !== 'function') { return false; }
    try {
      var c = api.getCountdown(Date.now());
      return !!c && c.status === 'closed';
    } catch {
      return false;
    }
  }

  function postpartumOptions() {
    var r = getRules();
    var list = r && r.POSTPARTUM_OPTIONS;
    if (Array.isArray(list) && list.length) { return list.slice(); }
    return FALLBACK_POSTPARTUM.slice();
  }

  function productLabel(id) {
    var r = getRules();
    var map = r && r.PRODUCT_OPTIONS;
    if (map && typeof map[id] === 'string' && map[id]) { return map[id]; }
    return FALLBACK_PRODUCTS[id];
  }

  // ---------- 마크업 ----------
  function makeChoice(name, value, text, required) {
    var label = document.createElement('label');
    label.className = 'application__choice';
    var input = document.createElement('input');
    input.className = 'application__choice-input';
    input.type = 'radio';
    input.name = name;
    input.value = value;
    if (required) { input.required = true; }
    var box = document.createElement('span');
    box.className = 'application__choice-box';
    box.textContent = text;
    label.appendChild(input);
    label.appendChild(box);
    return label;
  }

  function build() {
    var dialog = document.createElement('dialog');
    dialog.className = 'application';
    dialog.id = 'application-dialog';
    dialog.setAttribute('aria-labelledby', 'application-title');
    dialog.setAttribute('data-application', '');
    dialog.innerHTML = TEMPLATE;

    var ppBox = dialog.querySelector('[data-application-choices="postpartum"]');
    postpartumOptions().forEach(function (v) { ppBox.appendChild(makeChoice('postpartum', v, v, true)); });
    var pdBox = dialog.querySelector('[data-application-choices="product"]');
    PRODUCT_IDS.forEach(function (id) { pdBox.appendChild(makeChoice('product', id, productLabel(id), false)); });
    ppBox.removeAttribute('data-application-choices');
    pdBox.removeAttribute('data-application-choices');

    document.body.appendChild(dialog);

    var form = dialog.querySelector('[data-application-form]');
    ui = {
      dialog: dialog,
      title: dialog.querySelector('#application-title'),
      form: form,
      name: dialog.querySelector('#application-name'),
      phone: dialog.querySelector('#application-phone'),
      postpartumSet: dialog.querySelector('#application-postpartum'),
      productSet: dialog.querySelector('#application-product'),
      agree: dialog.querySelector('#application-agree'),
      agreeLabel: dialog.querySelector('.application__agree'),
      notice: dialog.querySelector('[data-application-notice-box]'),
      submit: dialog.querySelector('[data-application-submit]'),
      result: dialog.querySelector('[data-application-result]'),
      resultTitle: dialog.querySelector('[data-application-result-title]'),
      resultSub: dialog.querySelector('[data-application-result-sub]')
    };

    form.addEventListener('submit', onSubmit);
    ui.name.addEventListener('input', function () { clearFieldError('name'); });
    ui.phone.addEventListener('input', function () { clearFieldError('phone'); });
    radios('postpartum').forEach(function (r) {
      r.addEventListener('change', function () { clearFieldError('postpartum'); });
    });
    radios('product').forEach(function (r) {
      r.addEventListener('change', function () { clearFieldError('product'); });
    });
    ui.agree.addEventListener('change', function () {
      syncAgree();
      clearFieldError('agree');
    });
    Array.prototype.forEach.call(dialog.querySelectorAll('[data-application-close]'), function (b) {
      b.addEventListener('click', closeDialog);
    });
    // Esc: 닫기 버튼과 같은 처리
    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeDialog();
    });
    // 어떤 방법으로 닫혀도 정리·초점 복귀
    dialog.addEventListener('close', afterClose);
  }

  function radios(name) {
    return Array.prototype.slice.call(ui.form.querySelectorAll('input[type="radio"][name="' + name + '"]'));
  }

  function checkedValue(name) {
    var found = radios(name).filter(function (r) { return r.checked; })[0];
    return found ? found.value : '';
  }

  function syncAgree() {
    ui.agreeLabel.classList.toggle('is-checked', ui.agree.checked);
  }

  // ---------- aria-describedby 토큰 ----------
  function addDescribed(el, id) {
    var list = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (list.indexOf(id) === -1) { list.push(id); }
    el.setAttribute('aria-describedby', list.join(' '));
  }

  function removeDescribed(el, id) {
    var list = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (t) { return t && t !== id; });
    if (list.length) { el.setAttribute('aria-describedby', list.join(' ')); } else { el.removeAttribute('aria-describedby'); }
  }

  // ---------- 칸 오류 ----------
  function errorEl(field) {
    return ui.dialog.querySelector('#application-' + field + '-error');
  }

  function showFieldError(field, text) {
    var box = errorEl(field);
    var id = box.id;
    box.textContent = text;
    box.hidden = false;
    if (field === 'name' || field === 'phone') {
      ui[field].setAttribute('aria-invalid', 'true');
      addDescribed(ui[field], id);
    } else if (field === 'postpartum' || field === 'product') {
      var set = field === 'postpartum' ? ui.postpartumSet : ui.productSet;
      set.classList.add('is-invalid');
      addDescribed(set, id);
      radios(field).forEach(function (r) { r.setAttribute('aria-invalid', 'true'); });
    } else if (field === 'agree') {
      ui.agreeLabel.classList.add('is-invalid');
      ui.agree.setAttribute('aria-invalid', 'true');
      addDescribed(ui.agree, id);
    }
  }

  function clearFieldError(field) {
    var box = errorEl(field);
    var id = box.id;
    box.hidden = true;
    box.textContent = '';
    if (field === 'name' || field === 'phone') {
      ui[field].removeAttribute('aria-invalid');
      removeDescribed(ui[field], id);
    } else if (field === 'postpartum' || field === 'product') {
      var set = field === 'postpartum' ? ui.postpartumSet : ui.productSet;
      set.classList.remove('is-invalid');
      removeDescribed(set, id);
      radios(field).forEach(function (r) { r.removeAttribute('aria-invalid'); });
    } else if (field === 'agree') {
      ui.agreeLabel.classList.remove('is-invalid');
      ui.agree.removeAttribute('aria-invalid');
      removeDescribed(ui.agree, id);
    }
  }

  function clearAllErrors() {
    FIELD_ORDER.forEach(clearFieldError);
  }

  function focusField(field) {
    if (field === 'name' || field === 'phone') { ui[field].focus(); return; }
    if (field === 'agree') { ui.agree.focus(); return; }
    var list = radios(field);
    if (list.length) { list[0].focus(); }
  }

  // ---------- 칸 밖 안내 상자 ----------
  function hideNotice() {
    if (noticeTimer !== null) { clearTimeout(noticeTimer); noticeTimer = null; }
    ui.notice.hidden = true;
    ui.notice.textContent = '';
  }

  function showNotice(text) {
    hideNotice();
    ui.notice.hidden = false;
    noticeTimer = setTimeout(function () {
      noticeTimer = null;
      ui.notice.textContent = text;
    }, 0);
  }

  // ---------- 보기 전환 ----------
  function setSubmitting(on) {
    submitting = on;
    ui.submit.disabled = on;
    ui.submit.textContent = on ? TEXT_SUBMITTING : TEXT_SUBMIT;
  }

  function showFormView() {
    ui.resultTitle.textContent = '';
    ui.resultSub.textContent = '';
    ui.resultSub.hidden = true;
    ui.result.hidden = true;
    ui.form.hidden = false;
  }

  function showResult(kind, message) {
    stopTimer();
    hideNotice();
    ui.form.hidden = true;
    ui.result.hidden = false;
    if (kind === 'done') {
      ui.resultTitle.textContent = TEXT_DONE;
      ui.resultSub.hidden = false;
      ui.resultSub.textContent = TEXT_DONE_SUB;
    } else {
      ui.resultSub.hidden = true;
      ui.resultSub.textContent = '';
      ui.resultTitle.textContent = typeof message === 'string' && message ? message : TEXT_CLOSED;
    }
    if (ui.dialog.open) { ui.resultTitle.focus(); }
  }

  function resetForm() {
    ui.form.reset();
    clearAllErrors();
    syncAgree();
  }

  function preselectProduct(btn) {
    var id = DEFAULT_PRODUCT;
    if (btn && btn.getAttribute && btn.getAttribute('data-apply-source') === 'quiz') {
      var el = document.querySelector('[data-result="product"]');
      var r = getRules();
      if (el && r && typeof r.productIdFromQuizName === 'function') {
        try {
          id = r.productIdFromQuizName((el.textContent || '').trim());
        } catch {
          id = DEFAULT_PRODUCT;
        }
      }
    }
    if (PRODUCT_IDS.indexOf(id) === -1) { id = DEFAULT_PRODUCT; }
    radios('product').forEach(function (r) { r.checked = r.value === id; });
    clearFieldError('product');
  }

  // ---------- 1초마다 마감 확인(폼 보기일 때만) ----------
  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      if (!ui.dialog.open || ui.form.hidden || submitting) { return; }
      if (isClosedNow()) { showResult('closed'); }
    }, 1000);
  }

  function stopTimer() {
    if (timer !== null) { clearInterval(timer); timer = null; }
  }

  // ---------- 열기·닫기 ----------
  function open(btn) {
    if (!ui) { build(); }
    opener = btn || null;

    clearAllErrors();
    hideNotice();
    showFormView();
    preselectProduct(btn);

    var closed = isClosedNow();
    if (closed) { showResult('closed'); }

    if (!ui.dialog.open) { ui.dialog.showModal(); }
    document.documentElement.classList.add('application-lock');

    if (closed) {
      ui.resultTitle.focus();
    } else {
      ui.title.focus();
      startTimer();
    }
  }

  function closeDialog() {
    if (ui && ui.dialog.open) { ui.dialog.close(); }
    afterClose();
  }

  // close 이벤트는 비동기로 온다. 그 사이 다시 열렸으면 정리하지 않는다.
  function afterClose() {
    if (!ui || ui.dialog.open) { return; }
    stopTimer();
    document.documentElement.classList.remove('application-lock');
    if (opener && typeof opener.focus === 'function') { opener.focus(); }
  }

  // ---------- 신청하기 ----------
  function readInput() {
    return {
      name: ui.name.value,
      phone: ui.phone.value,
      postpartum: checkedValue('postpartum'),
      product: checkedValue('product'),
      agree: ui.agree.checked
    };
  }

  function handleResult(res) {
    var status = res && res.status;
    if (status === 'done') {
      setSubmitting(false);
      resetForm();
      showResult('done');
      return;
    }
    if (status === 'closed') {
      setSubmitting(false);
      showResult('closed', res.message);
      return;
    }
    setSubmitting(false);
    if (status === 'invalid' && res.errors && typeof res.errors === 'object') {
      var first = null;
      FIELD_ORDER.forEach(function (f) {
        var text = res.errors[f];
        if (typeof text === 'string' && text) {
          showFieldError(f, text);
          if (!first) { first = f; }
        } else {
          clearFieldError(f);
        }
      });
      if (first) { focusField(first); return; }
    }
    // 중복·실패(그리고 알 수 없는 결과): 입력 유지 + 안내 상자, 초점은 신청하기
    var text = res && typeof res.message === 'string' && res.message
      ? res.message
      : TEXT_FAILED;
    if (status === 'duplicate' || status === 'failed') { clearAllErrors(); }
    showNotice(text);
    ui.submit.focus();
  }

  function onSubmit(e) {
    e.preventDefault();
    if (submitting) { return; }
    hideNotice();

    var rules = getRules();
    if (!rules || typeof rules.processApplication !== 'function') {
      showNotice(TEXT_FAILED);
      ui.submit.focus();
      return;
    }

    setSubmitting(true);
    var input = readInput();
    var p;
    try {
      p = Promise.resolve(rules.processApplication(input, { submitApplication: getSubmit(), now: Date.now() }));
    } catch {
      p = Promise.resolve({ status: 'failed' });
    }
    p.then(handleResult, function () { handleResult({ status: 'failed' }); });
  }

  var api = { open: open };
  window.MyfitApplicationForm = api;
})();
