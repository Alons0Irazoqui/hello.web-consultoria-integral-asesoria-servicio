/* ═══════════════════════════════════════════════════════════
   AYSC · hero-animations.js
   Preloader impactante · Typewriter del título · Partículas canvas
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1) PRELOADER ─────────────────────────────────────── */
  function initPreloader() {
    var loader = document.getElementById('page-loader');
    if (!loader) { revealHero(); return; }

    var bar = loader.querySelector('.loader-bar');
    var pct = loader.querySelector('.loader-pct');
    document.body.classList.add('is-locked');

    var progress = 0;
    var target = 0;
    var windowLoaded = false;
    var MIN_DURATION = reduceMotion ? 400 : 2600; // ms — deliberadamente lento e impactante
    var startTime = Date.now();

    function tick() {
      var elapsed = Date.now() - startTime;
      var timeRatio = Math.min(elapsed / MIN_DURATION, 1);
      // curva orgánica: rápido → pausa media → rápido final
      target = windowLoaded ? 100 : Math.min(92, timeRatio * 100);
      progress += (target - progress) * 0.09;
      if (target - progress < 0.4) progress = target;

      var shown = Math.floor(progress);
      if (bar) bar.style.width = shown + '%';
      if (pct) pct.textContent = shown + '%';

      if (progress >= 99.5 && windowLoaded && elapsed >= MIN_DURATION) {
        finishLoader(loader);
      } else {
        requestAnimationFrame(tick);
      }
    }

    window.addEventListener('load', function () { windowLoaded = true; });
    // Fallback: no bloquear jamás la experiencia del usuario
    setTimeout(function () { windowLoaded = true; }, 5000);

    requestAnimationFrame(tick);
  }

  function finishLoader(loader) {
    loader.classList.add('loader-exit');
    document.body.classList.remove('is-locked');
    setTimeout(function () {
      loader.classList.add('loader-hidden');
      revealHero();
    }, reduceMotion ? 50 : 950);
  }

  /* ── 2) REVEAL DE HERO (coordinado con el preloader) ──── */
  function revealHero() {
    var heroEls = document.querySelectorAll('#hero-section [data-reveal]');
    heroEls.forEach(function (el) {
      requestAnimationFrame(function () { el.classList.add('is-visible'); });
    });
    var floatCards = document.querySelectorAll('.float-card');
    floatCards.forEach(function (el) {
      var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
      el.style.transition = 'opacity 1s ease, transform 1s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      setTimeout(function () {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, delay);
    });
    startTypewriter();
  }

  /* ── 3) TYPEWRITER del título ──────────────────────────── */
  function startTypewriter() {
    var el = document.querySelector('[data-typewriter]');
    if (!el) return;
    var words = (el.getAttribute('data-typewriter') || '').split('|').filter(Boolean);
    if (!words.length) return;

    if (reduceMotion) { el.textContent = words[0]; return; }

    var wordIndex = 0, charIndex = 0, deleting = false;

    function step() {
      var current = words[wordIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        el.classList.remove('caret-off');
        if (charIndex === current.length) {
          deleting = false;
          setTimeout(function () { deleting = true; step(); }, 1700);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(step, 420);
          return;
        }
      }
      setTimeout(step, deleting ? 34 : 68);
    }
    step();
  }

  /* ── 4) PARTÍCULAS canvas (reutilizable en varias secciones) ── */
  function initParticles(canvas, opts) {
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    var settings = Object.assign({ count: 46, color: '217,168,78', speed: .22, linkDist: 120, radius: 1.6 }, opts || {});
    var w, h, particles = [];
    var parent = canvas.parentElement;

    function resize() {
      w = canvas.width = parent.clientWidth;
      h = canvas.height = parent.clientHeight;
    }

    function makeParticles() {
      var count = window.innerWidth < 640 ? Math.round(settings.count * .5) : settings.count;
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - .5) * settings.speed,
          vy: (Math.random() - .5) * settings.speed,
          r: Math.random() * settings.radius + .6
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + settings.color + ',.75)';
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < settings.linkDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(' + settings.color + ',' + (1 - dist / settings.linkDist) * .18 + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    makeParticles();
    draw();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); makeParticles(); }, 200);
    });
  }

  /* ── 5) Mouse-parallax sutil de los orbes del hero ────── */
  function initHeroMouseParallax() {
    var heroSection = document.getElementById('hero-section');
    var orbs = document.querySelectorAll('.hero-orb');
    if (!heroSection || !orbs.length || reduceMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    heroSection.addEventListener('mousemove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - .5;
      var relY = (e.clientY - rect.top) / rect.height - .5;
      orbs.forEach(function (orb, i) {
        var factor = (i + 1) * 14;
        orb.style.transform = 'translate(' + (relX * factor) + 'px,' + (relY * factor) + 'px)';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initHeroMouseParallax();

    document.querySelectorAll('[data-particles]').forEach(function (canvas) {
      initParticles(canvas, {
        count: parseInt(canvas.getAttribute('data-particles-count') || '46', 10),
        color: canvas.getAttribute('data-particles-color') || '217,168,78'
      });
    });
  });

  window.AYSC = window.AYSC || {};
  window.AYSC.initParticles = initParticles;
})();
