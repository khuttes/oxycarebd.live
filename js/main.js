/* Oxy Care BD — vanilla JS. No backend: the form only prepares a WhatsApp message. */
(function () {
  'use strict';
  var WA = '8801710037613';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Mobile menu
  var burger = $('.burger'), menu = $('#menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
    });
  }

  // FAQ: one open at a time
  var faqs = $$('#faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // Booking form
  var form = $('#booking');
  if (!form) return;
  var svc = $('#f-service'), amb = $('#amb-fields'), status = $('#f-status');
  var AMBULANCE = 'অ্যাম্বুলেন্স সার্ভিস';

  function syncAmb() { amb.hidden = svc.value !== AMBULANCE; }
  svc.addEventListener('change', syncAmb);
  syncAmb();

  // Service cards preselect the form
  $$('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () { svc.value = a.getAttribute('data-service'); syncAmb(); });
  });

  function setErr(id, msg) {
    var f = document.getElementById(id), e = document.getElementById(id + '-err');
    e.textContent = msg || '';
    if (msg) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    return !msg;
  }
  function val(id) { return document.getElementById(id).value.trim(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = val('f-phone').replace(/[\s-]/g, '');
    var ok = true;
    ok = setErr('f-name', val('f-name') ? '' : 'আপনার নাম লিখুন') && ok;
    ok = setErr('f-phone', /^(?:\+?88)?01[3-9]\d{8}$/.test(phone) ? '' : 'সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)') && ok;
    if (!ok) { var bad = $('[aria-invalid="true"]', form); if (bad) bad.focus(); status.textContent = ''; return; }

    var lines = ['আসসালামু আলাইকুম, Oxy Care BD.', '', 'আমি আপনাদের সার্ভিস সম্পর্কে জানতে চাই।', '',
      'নাম: ' + val('f-name'), 'মোবাইল: ' + val('f-phone'), 'সার্ভিস: ' + svc.value,
      'ঠিকানা: ' + (val('f-address') || '-')];
    if (svc.value === AMBULANCE) {
      lines.push('পিকআপ লোকেশন: ' + (val('f-pickup') || '-'), 'গন্তব্য: ' + (val('f-dest') || '-'));
    }
    lines.push('অতিরিক্ত তথ্য: ' + (val('f-msg') || '-'), '', 'Please contact me.');
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
    status.textContent = 'WhatsApp খুলেছে। বার্তাটি দেখে নিয়ে Send চাপুন। Oxy Care BD নিশ্চিত না করা পর্যন্ত বুকিং নিশ্চিত নয়।';
  });
})();
