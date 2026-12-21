(function () {
  var CIRCUMFERENCE = 2 * Math.PI * 82;
  var onSec = 1 * 3600 + 24 * 60 + 18;
  var offSec = 8 * 3600 + 42 * 60 + 15;
  var currentScreenIdx = 0;

  function formatClock(sec) {
    var safe = Math.max(0, sec);
    var h = Math.floor(safe / 3600);
    var m = Math.floor((safe % 3600) / 60);
    var s = safe % 60;
    return [h, m, s].map(function (v) { return String(v).padStart(2, '0'); }).join(':');
  }

  function renderTicks(svgGroup, progress, phaseHours, accent) {
    if (!svgGroup) return;
    var tickCount = Math.min(24, Math.max(3, phaseHours));
    var out = '';
    for (var i = 0; i < tickCount; i++) {
      var frac = i / tickCount;
      var angle = frac * 2 * Math.PI - Math.PI / 2;
      var major = i % 3 === 0 || tickCount <= 6;
      var innerR = 82 - (major ? 14 : 11);
      var outerR = 82 - 7;
      var x1 = (102 + innerR * Math.cos(angle)).toFixed(2);
      var y1 = (102 + innerR * Math.sin(angle)).toFixed(2);
      var x2 = (102 + outerR * Math.cos(angle)).toFixed(2);
      var y2 = (102 + outerR * Math.sin(angle)).toFixed(2);
      var passed = frac <= progress;
      var stroke = passed ? accent : 'rgba(248, 250, 252, 0.32)';
      var opacity = passed ? '0.9' : (major ? '0.8' : '0.45');
      var width = major ? '1.8' : '1.1';
      out += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-opacity="' + opacity + '" stroke-width="' + width + '" stroke-linecap="round"></line>';
    }
    svgGroup.innerHTML = out;
  }

  function updateDials() {
    var onProgress = Math.min(1, Math.max(0.04, 1 - onSec / (3 * 3600)));
    var offProgress = Math.min(1, Math.max(0.04, 1 - offSec / (15 * 3600)));
    var onText = formatClock(onSec);
    var offText = formatClock(offSec);

    document.querySelectorAll('[data-dial-kind]').forEach(function (card) {
      var isOn = card.getAttribute('data-dial-kind') === 'on';
      var progress = isOn ? onProgress : offProgress;
      var offset = CIRCUMFERENCE * (1 - progress);
      var tipAngle = progress * 2 * Math.PI - Math.PI / 2;
      var tipX = (102 + 82 * Math.cos(tipAngle)).toFixed(2);
      var tipY = (102 + 82 * Math.sin(tipAngle)).toFixed(2);
      var accent = isOn ? '#FFB300' : '#F87171';
      var glow = isOn ? 'rgba(255,179,0,0.36)' : 'rgba(248,113,113,0.30)';
      var phaseHours = isOn ? 3 : 15;

      var tm = card.querySelector('[data-dial-time]');
      var pCircle = card.querySelector('[data-dial-progress]');
      var gCircle = card.querySelector('[data-dial-glow]');
      var mCircle = card.querySelector('[data-dial-mask-circle]');
      var tipHalo = card.querySelector('[data-dial-tip-halo]');
      var tipCore = card.querySelector('[data-dial-tip-core]');
      var tickGroup = card.querySelector('[data-dial-ticks]');

      if (tm) tm.textContent = isOn ? onText : offText;
      if (pCircle) pCircle.setAttribute('stroke-dashoffset', offset.toFixed(2));
      if (gCircle) gCircle.setAttribute('stroke-dashoffset', offset.toFixed(2));
      if (mCircle) mCircle.setAttribute('stroke-dashoffset', offset.toFixed(2));
      if (tipHalo) {
        tipHalo.setAttribute('cx', tipX);
        tipHalo.setAttribute('cy', tipY);
        tipHalo.setAttribute('fill', glow);
      }
      if (tipCore) {
        tipCore.setAttribute('cx', tipX);
        tipCore.setAttribute('cy', tipY);
      }
      renderTicks(tickGroup, progress, phaseHours, accent);
    });

    document.querySelectorAll('[data-on-clock]').forEach(function (el) {
      el.textContent = onText;
    });
  }

  updateDials();
  setInterval(function () {
    if (document.hidden) return;
    onSec = onSec > 1 ? onSec - 1 : 3 * 3600;
    offSec = offSec > 1 ? offSec - 1 : 15 * 3600;
    updateDials();
  }, 1000);

  /* Mobile nav */
  var menuToggle = document.getElementById('menuToggle');
  var navMobile = document.getElementById('navMobile');
  function closeMobileNav() {
    if (!menuToggle || !navMobile) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    menuToggle.textContent = '☰';
    navMobile.classList.remove('is-open');
    navMobile.hidden = true;
  }
  function openMobileNav() {
    if (!menuToggle || !navMobile) return;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
    menuToggle.textContent = '✕';
    navMobile.hidden = false;
    navMobile.classList.add('is-open');
  }
  if (menuToggle && navMobile) {
    closeMobileNav();
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMobileNav(); else openMobileNav();
    });
    navMobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMobileNav);
    });
    document.addEventListener('click', function (e) {
      if (!navMobile.hidden && !navMobile.contains(e.target) && e.target !== menuToggle) {
        closeMobileNav();
      }
    });
  }

  /* Verify APK presence in Netlify without blocking valid native downloads */
  var apkStatus = 'unknown';
  var apkToast = document.getElementById('apkToast');
  var apkToastClose = document.getElementById('apkToastClose');
  var apkToastTimer = null;
  function showApkToast() {
    if (!apkToast) return;
    apkToast.hidden = false;
    if (apkToastTimer) clearTimeout(apkToastTimer);
    apkToastTimer = setTimeout(function () { apkToast.hidden = true; }, 9000);
  }
  if (apkToastClose && apkToast) {
    apkToastClose.addEventListener('click', function () { apkToast.hidden = true; });
  }
  /* Read dynamic APK version from downloads/version.json (relative path for GitHub Pages compatibility) */
  if (typeof fetch === 'function' && location.protocol !== 'file:') {
    fetch('downloads/version.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.version) return;
        var raw = String(data.version).trim();
        if (!raw) return;
        var formatted = /^v/i.test(raw) ? raw : 'v' + raw;
        document.querySelectorAll('[data-app-version]').forEach(function (el) {
          el.textContent = formatted;
        });
      })
      .catch(function () {});

    fetch('downloads/llego.apk', { method: 'HEAD', cache: 'no-store' })
      .then(function (res) {
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        apkStatus = res.ok && ct.indexOf('text/html') === -1 ? 'ready' : 'missing';
      })
      .catch(function () { apkStatus = 'unknown'; });
  }
  document.querySelectorAll('[data-apk-download]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (apkStatus === 'missing') {
        e.preventDefault();
        showApkToast();
      }
    });
  });

  /* Real screens gallery carousel */
  var screenTabs = Array.prototype.slice.call(document.querySelectorAll('[data-screen-tab]'));
  var screenPanels = Array.prototype.slice.call(document.querySelectorAll('[data-screen-panel]'));
  function setScreen(idx) {
    currentScreenIdx = (idx + screenPanels.length) % screenPanels.length;
    screenTabs.forEach(function (t, i) { t.classList.toggle('is-active', i === currentScreenIdx); });
    screenPanels.forEach(function (p, i) { p.classList.toggle('is-active', i === currentScreenIdx); });
  }
  screenTabs.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { setScreen(idx); });
  });
  var screenPrev = document.getElementById('screenPrev');
  var screenNext = document.getElementById('screenNext');
  if (screenPrev) screenPrev.addEventListener('click', function () { setScreen(currentScreenIdx - 1); });
  if (screenNext) screenNext.addEventListener('click', function () { setScreen(currentScreenIdx + 1); });

  /* Pro Plan 6M / 12M switcher */
  var priceValue = document.getElementById('proPriceValue');
  var priceDetail = document.getElementById('proPriceDetail');
  var priceRow = document.getElementById('proPriceRow');
  var proWaBtn = document.getElementById('proWhatsappBtn');
  var PLANS = {
    '6M': { price: '120 CUP', detail: '183 días de acceso completo' },
    '12M': { price: '220 CUP', detail: '365 días · Ahorras 20 CUP' }
  };
  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var planId = btn.getAttribute('data-plan');
      document.querySelectorAll('[data-plan]').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      if (priceValue && PLANS[planId]) priceValue.textContent = PLANS[planId].price;
      if (priceDetail && PLANS[planId]) priceDetail.textContent = PLANS[planId].detail;
      if (priceRow) {
        priceRow.classList.remove('is-swap');
        void priceRow.offsetWidth;
        priceRow.classList.add('is-swap');
      }
      if (proWaBtn) {
        proWaBtn.href = planId === '6M' ? proWaBtn.getAttribute('data-wa-6m') : proWaBtn.getAttribute('data-wa-12m');
      }
    });
  });

  /* Scroll progress (rAF throttled) */
  var progressBar = document.getElementById('scrollProgress');
  var scrollTicking = false;
  function updateScroll() {
    if (!progressBar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    progressBar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
    scrollTicking = false;
  }
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  /* Gentle 3D pointer tilt on desktop pointers only */
  var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tiltWrap = document.getElementById('heroTiltWrap');
  var heroPhone = document.getElementById('heroPhone');
  if (canHover && tiltWrap && heroPhone) {
    tiltWrap.addEventListener('pointermove', function (e) {
      var rect = heroPhone.getBoundingClientRect();
      var px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      var py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      var rx = Math.max(-5, Math.min(5, -py * 8));
      var ry = Math.max(-6, Math.min(6, px * 10));
      heroPhone.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    });
    tiltWrap.addEventListener('pointerleave', function () {
      heroPhone.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* Scroll reveals */
  var reveals = document.querySelectorAll('.reveal');
  if (typeof IntersectionObserver !== 'undefined') {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Ambient rising amber sparks (paused off-screen and in background tabs) */
  var canvas = document.getElementById('heroSparks');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reduceMotion && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, tick = 0, rafId = 0, heroVisible = true;
    function resize() {
      var parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = parent.clientHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    var count = w < 640 ? 16 : 28;
    var particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * Math.max(w, 320),
        y: Math.random() * Math.max(h, 400),
        r: 0.9 + Math.random() * 1.7,
        vy: -(0.16 + Math.random() * 0.34),
        vx: (Math.random() - 0.5) * 0.2,
        alpha: 0.12 + Math.random() * 0.3,
        phase: i * 0.75
      });
    }
    function frame() {
      rafId = 0;
      if (document.hidden || !heroVisible) return;
      tick += 0.022;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick + p.phase) * 0.14;
        if (p.y < -12) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 10;
        if (p.x > w + 12) p.x = -10;
        var tw = 0.72 + Math.sin(tick * 2 + p.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,195,45,' + (p.alpha * tw).toFixed(3) + ')';
        ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    }
    function startSparks() {
      if (!rafId && !document.hidden && heroVisible) rafId = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', startSparks);
    if (typeof IntersectionObserver !== 'undefined') {
      var heroObs = new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        startSparks();
      }, { threshold: 0.02 });
      heroObs.observe(canvas);
    }
    startSparks();
  }
})();
