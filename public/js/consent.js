/* Cookie consent. Loaded only when an optional tool is configured (src/data/consent.ts).
   No optional tool loads, and no optional cookie is set, until the visitor says yes.
   The choice itself lives in localStorage, which is strictly necessary and needs no consent. */
(function () {
  'use strict';

  var me = document.currentScript;
  var cfg = {
    ga4: (me && me.getAttribute('data-ga4')) || '',
    meta: (me && me.getAttribute('data-meta-pixel')) || '',
    version: Number((me && me.getAttribute('data-version')) || 1),
    months: Number((me && me.getAttribute('data-months')) || 12),
  };
  var KEY = 'pvbiz-consent';
  var MAX_AGE = cfg.months * 30.44 * 864e5;
  var banner = document.getElementById('cc-banner');
  var dialog = document.getElementById('cc-dialog');
  var loaded = { analytics: false, marketing: false };
  var listeners = [];

  function read() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === cfg.version && Date.now() - s.ts < MAX_AGE) return s;
    } catch (e) {
      /* unreadable or blocked storage: treat as no choice yet */
    }
    return null;
  }

  function write(choice, source) {
    var s = {
      v: cfg.version,
      ts: Date.now(),
      analytics: !!choice.analytics,
      marketing: !!choice.marketing,
      source: source,
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {
      /* private mode: the choice holds for this page only */
    }
    return s;
  }

  function inject(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  /* Remove a tool's cookies when consent is withdrawn, on every domain level they may sit on. */
  function dropCookies(prefixes) {
    var host = location.hostname;
    var parts = host.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++)
      domains.push('; domain=.' + parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      var hit = prefixes.some(function (p) {
        return name.indexOf(p) === 0;
      });
      if (!hit) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  function gtagConsent(state) {
    var g = state.analytics ? 'granted' : 'denied';
    var m = state.marketing ? 'granted' : 'denied';
    return {
      analytics_storage: g,
      ad_storage: m,
      ad_user_data: m,
      ad_personalization: m,
    };
  }

  function apply(state) {
    /* Google Analytics 4, with Consent Mode v2 signals. */
    if (cfg.ga4) {
      if (state.analytics && !loaded.analytics) {
        window.dataLayer = window.dataLayer || [];
        window.gtag =
          window.gtag ||
          function () {
            window.dataLayer.push(arguments);
          };
        window.gtag('consent', 'default', gtagConsent(state));
        window.gtag('js', new Date());
        window.gtag('config', cfg.ga4);
        inject('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4));
        loaded.analytics = true;
      } else if (loaded.analytics) {
        window.gtag('consent', 'update', gtagConsent(state));
      }
      if (!state.analytics) dropCookies(['_ga', '_gid', '_gat']);
    }

    /* Meta Pixel. */
    if (cfg.meta) {
      if (state.marketing && !loaded.marketing) {
        /* Meta's standard loader, unminified. */
        var n = (window.fbq = function () {
          if (n.callMethod) n.callMethod.apply(n, arguments);
          else n.queue.push(arguments);
        });
        if (!window._fbq) window._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        inject('https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', cfg.meta);
        window.fbq('track', 'PageView');
        loaded.marketing = true;
      } else if (loaded.marketing) {
        window.fbq('consent', state.marketing ? 'grant' : 'revoke');
      }
      if (!state.marketing) dropCookies(['_fbp', '_fbc']);
    }

    listeners.forEach(function (fn) {
      try {
        fn(state);
      } catch (e) {
        /* a listener's error must not break consent */
      }
    });
  }

  function hideBanner() {
    if (!banner || banner.hidden) return;
    banner.setAttribute('data-leaving', 'true');
    setTimeout(function () {
      banner.hidden = true;
      banner.removeAttribute('data-leaving');
    }, 200);
  }

  function choose(choice, source) {
    var state = write(choice, source);
    hideBanner();
    apply(state);
  }

  function openSettings() {
    if (!dialog) return;
    var s = read() || { analytics: false, marketing: false };
    dialog.querySelectorAll('.cc-switch').forEach(function (box) {
      box.checked = !!s[box.name];
    });
    dialog.returnValue = '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  if (banner) {
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cc]');
      if (!b) return;
      var act = b.getAttribute('data-cc');
      if (act === 'accept') choose({ analytics: true, marketing: true }, 'banner');
      else if (act === 'reject') choose({}, 'banner');
      else if (act === 'choose') openSettings();
    });
  }

  if (dialog) {
    dialog.addEventListener('close', function () {
      var v = dialog.returnValue;
      if (v === 'accept') choose({ analytics: true, marketing: true }, 'settings');
      else if (v === 'reject') choose({}, 'settings');
      else if (v === 'save') {
        var c = {};
        dialog.querySelectorAll('.cc-switch').forEach(function (box) {
          c[box.name] = box.checked;
        });
        choose(c, 'settings');
      }
      /* Escape or a click outside changes nothing. */
    });
    /* Click on the backdrop closes without changing anything. */
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-consent-open]');
    if (!opener) return;
    e.preventDefault();
    openSettings();
  });

  window.pvbizConsent = {
    get: read,
    open: openSettings,
    onChange: function (fn) {
      listeners.push(fn);
    },
  };

  var stored = read();
  if (stored) {
    apply(stored);
    return;
  }

  /* A browser that sends Global Privacy Control has already said no: respect it quietly. */
  if (navigator.globalPrivacyControl === true) {
    choose({}, 'gpc');
    return;
  }

  /* Show the card only once the page is up, so it never competes with the first paint. */
  function show() {
    if (!banner || read()) return;
    banner.hidden = false;
  }
  function later() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(show, { timeout: 2500 });
    else setTimeout(show, 800);
  }
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
})();
