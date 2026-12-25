(function () {
  'use strict';

  var I18N = window.XYH5I18N;
  if (!I18N) return;

  var lang = I18N.detect();

  function syncUrl(nextLang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) {}
  }

  function applyLanguage(nextLang) {
    lang = nextLang;
    var dict = I18N.dictionaries[lang] || I18N.dictionaries['zh-Hant'];
    var htmlLangMap = { 'zh-Hant': 'zh-Hant', en: 'en', ko: 'ko', ru: 'ru' };
    document.documentElement.lang = htmlLangMap[lang] || 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n-aria')];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('.lang-option').forEach(function (button) {
      var active = button.getAttribute('data-lang') === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    var page = document.body.getAttribute('data-page');
    if (page) {
      var titleKey = 'pageTitle' + page.charAt(0).toUpperCase() + page.slice(1);
      if (dict[titleKey]) document.title = dict[titleKey];
    }

    document.querySelectorAll('a[href*=".html"]').forEach(function (link) {
      var base = link.getAttribute('href').split('?')[0];
      link.setAttribute('href', base + '?lang=' + lang);
    });

    I18N.set(lang);
    syncUrl(lang);
  }

  document.querySelectorAll('.lang-option').forEach(function (button) {
    button.addEventListener('click', function () {
      applyLanguage(button.getAttribute('data-lang'));
    });
  });

  applyLanguage(lang);

  var button = document.getElementById('backTop');
  if (!button) return;

  var update = function () {
    if (window.scrollY > 240) {
      button.classList.add('show');
    } else {
      button.classList.remove('show');
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
