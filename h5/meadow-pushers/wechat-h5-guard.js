/* ==========================================================================
   eggbabe H5 · 微信 / 内置 WebView 交互保护（wechat-h5-guard.js）
   - 防止微信内双击缩放、双指缩放、字体大小设置（A+/A-）破坏画布布局
   - 防止长按呼出图片菜单与页面橡皮筋回弹
   ========================================================================== */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__ebH5Guard) return;
  window.__ebH5Guard = true;

  var doc = document;
  var root = doc.documentElement;
  var ua = (navigator && navigator.userAgent) || '';
  var isWeChat = /MicroMessenger/i.test(ua);
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1);

  var st = doc.createElement('style');
  st.setAttribute('data-eb-h5-guard', '');
  st.textContent =
    'html{-webkit-text-size-adjust:100%;text-size-adjust:100%;overscroll-behavior-y:none;}' +
    'html,body{touch-action:pan-x pan-y;}' +
    'a,button,[role=button]{touch-action:manipulation;-webkit-tap-highlight-color:transparent;}' +
    'img,canvas{-webkit-touch-callout:none;}' +
    (isIOS ? 'input,select,textarea{font-size:max(16px,1em)!important;}' : '');
  (doc.head || root).appendChild(st);

  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (evt) {
    doc.addEventListener(evt, function (e) { e.preventDefault(); }, { passive: false });
  });

  doc.addEventListener('dblclick', function (e) {
    var t = e.target;
    var tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;
    e.preventDefault();
  }, { passive: false });

  if (isWeChat) {
    var pinFont = function () {
      try {
        window.WeixinJSBridge.invoke('setFontSizeCallback', { fontSize: 0 });
        window.WeixinJSBridge.on('menu:setfont', function () {
          window.WeixinJSBridge.invoke('setFontSizeCallback', { fontSize: 0 });
        });
      } catch (_) {}
    };
    if (window.WeixinJSBridge && typeof window.WeixinJSBridge.invoke === 'function') {
      pinFont();
    } else {
      doc.addEventListener('WeixinJSBridgeReady', pinFont, false);
    }
  }
})();
