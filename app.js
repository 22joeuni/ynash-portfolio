(function () {
  var KEY = 'ynash-lang';
  var html = document.documentElement;
  var btn = document.getElementById('lang');
  if (!btn) return;

  var nodes = [].slice.call(document.querySelectorAll('[data-en]'));
  var alts = [].slice.call(document.querySelectorAll('img[data-en-alt]'));
  var labels = [].slice.call(document.querySelectorAll('[data-en-aria]'));

  nodes.forEach(function (el) { el.setAttribute('data-ar', el.innerHTML); });
  alts.forEach(function (el) { el.setAttribute('data-ar-alt', el.getAttribute('alt') || ''); });
  labels.forEach(function (el) { el.setAttribute('data-ar-aria', el.getAttribute('aria-label') || ''); });

  var metaDesc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  var arTitle = document.title;
  var arDesc = metaDesc ? metaDesc.getAttribute('content') : '';
  var arOgTitle = ogTitle ? ogTitle.getAttribute('content') : '';
  var arOgDesc = ogDesc ? ogDesc.getAttribute('content') : '';

  function content(node, value) { if (node) node.setAttribute('content', value); }

  function apply(lang) {
    var en = lang === 'en';
    html.lang = en ? 'en' : 'ar';
    html.dir = en ? 'ltr' : 'rtl';
    html.classList.toggle('lang-en', en);

    nodes.forEach(function (el) {
      el.innerHTML = el.getAttribute(en ? 'data-en' : 'data-ar');
    });
    alts.forEach(function (el) {
      el.setAttribute('alt', el.getAttribute(en ? 'data-en-alt' : 'data-ar-alt'));
    });
    labels.forEach(function (el) {
      el.setAttribute('aria-label', el.getAttribute(en ? 'data-en-aria' : 'data-ar-aria'));
    });

    document.title = en ? html.getAttribute('data-en-title') : arTitle;
    content(metaDesc, en ? html.getAttribute('data-en-desc') : arDesc);
    content(ogTitle, en ? html.getAttribute('data-en-ogtitle') : arOgTitle);
    content(ogDesc, en ? html.getAttribute('data-en-ogdesc') : arOgDesc);

    btn.textContent = en ? 'ع' : 'EN';
    btn.setAttribute('lang', en ? 'ar' : 'en');
    btn.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
    btn.setAttribute('title', en ? 'التبديل إلى العربية' : 'Switch to English');
  }

  var lang = 'ar';
  try { if (localStorage.getItem(KEY) === 'en') lang = 'en'; } catch (e) {}
  apply(lang);

  btn.addEventListener('click', function () {
    lang = (lang === 'en') ? 'ar' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  });
})();
