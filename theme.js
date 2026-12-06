/* ============================================================
   «Сказки вслух» — общий переключатель «день/ночь»
   Подключение: <script src="theme.js"></script> в <head> страницы
   ============================================================ */
(function () {
  'use strict';

  var KEY  = 'skazki-vslukh:theme';           // общий ключ темы (тот же, что на странице Маши)
  var root = document.documentElement;

  function read()   { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); }     catch (e) {} }

  /* применяем тему ДО первой отрисовки — без «вспышки» */
  var theme = read() === 'night' ? 'night' : 'day';
  root.setAttribute('data-theme', theme);

  /* ---------- стили (вставляются один раз) ---------- */
  var css = '' +
    /* плавающая кнопка переключения */
    '.skz-theme-btn{position:fixed;right:18px;bottom:18px;z-index:9999;width:52px;height:52px;' +
    'border-radius:50%;border:2px solid #33284a;background:#fffdf6;color:#33284a;font-size:22px;' +
    'line-height:1;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25);transition:transform .2s;}' +
    '.skz-theme-btn:hover{transform:translateY(-2px) rotate(12deg);}' +
    'html[data-theme="night"] .skz-theme-btn{border-color:#e8a13c;background:#2e2549;color:#f7d798;}' +
    /* ночной режим — универсальный, работает на любой вёрстке */
    'html[data-theme="night"] body{background:#161129 !important;}' +
    '.skz-night{transition:filter .3s ease;}' +
    'html[data-theme="night"] .skz-night{filter:invert(1) hue-rotate(180deg);background:#161129;min-height:100vh;}' +
    /* картинки и медиа остаются натуральных цветов */
    'html[data-theme="night"] .skz-night img,' +
    'html[data-theme="night"] .skz-night video,' +
    'html[data-theme="night"] .skz-night iframe,' +
    'html[data-theme="night"] .skz-night canvas{filter:invert(1) hue-rotate(180deg);}' +
    /* при печати — всегда дневной вид */
    '@media print{.skz-night{filter:none !important;}.skz-theme-btn{display:none !important;}}';

  var styleTag = document.createElement('style');
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ---------- кнопка ---------- */
  var btn = document.createElement('button');
  btn.className = 'skz-theme-btn';
  btn.type = 'button';

  function paint() {
    btn.textContent = theme === 'night' ? '☀' : '☾';
    var t = theme === 'night' ? 'Включить день' : 'Включить ночь';
    btn.title = t;
    btn.setAttribute('aria-label', t);
  }

  function apply(t) {
    theme = t;
    root.setAttribute('data-theme', t);
    paint();
  }

  btn.addEventListener('click', function () {
    var next = theme === 'night' ? 'day' : 'night';
    write(next);          // запоминаем для всех страниц сайта
    apply(next);
  });

  /* переключили в соседней вкладке — применяем и здесь */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) apply(e.newValue === 'night' ? 'night' : 'day');
  });

  document.addEventListener('DOMContentLoaded', function () {
    /* если у страницы уже есть своя кнопка темы (как у «Маши и медведя») — не мешаем */
    if (document.getElementById('themeBtn')) return;

    /* оборачиваем содержимое, чтобы ночной режим работал на любой вёрстке */
    var wrap = document.createElement('div');
    wrap.className = 'skz-night';
    var body = document.body;
    while (body.firstChild) wrap.appendChild(body.firstChild);
    body.appendChild(wrap);
    body.appendChild(btn);
    paint();
  });
})();