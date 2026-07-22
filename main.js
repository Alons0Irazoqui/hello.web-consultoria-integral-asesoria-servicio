/* ═══════════════════════════════════════════════════════════
   AYSC · main.js
   Scroll reveal · Contadores · Parallax · Menú móvil · Header
   Formulario de contacto → WhatsApp
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATSAPP_NUMBER = '524496602994'; // 52 + 449 660 2994 (Aguascalientes)

  /* ── Reveal on scroll ─────────────────────────────────── */
  function initReveal() {
    var targets = document.querySelectorAll('[data-reveal]:not(#hero-section [data-reveal]), .section-anim-title');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── Mask-reveal de encabezados (interactivo) ─────────── */
  function initMaskHeadings() {
    document.querySelectorAll('.mask-reveal').forEach(function (el) {
      if (el.dataset.split) return;
      el.dataset.split = '1';
      var inner = el.innerHTML;
      var span = document.createElement('span');
      span.innerHTML = inner;
      el.innerHTML = '';
      el.appendChild(span);
    });
    if (!('IntersectionObserver' in window) || reduceMotion) {
      document.querySelectorAll('.mask-reveal').forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.mask-reveal').forEach(function (el) { io.observe(el); });
  }

  /* ── Contadores numéricos ──────────────────────────────── */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
      var duration = 1900;
      var startTime = null;

      function frame(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        el.textContent = decimals ? value.toFixed(decimals) : Math.floor(value).toLocaleString('es-MX');
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString('es-MX');
        }
      }
      if (reduceMotion) {
        el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString('es-MX');
      } else {
        requestAnimationFrame(frame);
      }
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ── Parallax de imágenes de fondo (fixed con movimiento) ─ */
  function initParallax() {
    var layers = document.querySelectorAll('[data-parallax]');
    if (!layers.length || reduceMotion) return;

    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      layers.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
        var center = rect.top + rect.height / 2 - vh / 2;
        var offset = center * speed * -1;
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ── Header: sombra/compactado al hacer scroll ─────────── */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Menú móvil ─────────────────────────────────────────── */
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.mobile-nav');
    var overlay = document.querySelector('.mobile-nav-overlay');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
    }
    function open() {
      nav.classList.add('is-open');
      if (overlay) overlay.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
    }
    toggle.addEventListener('click', function () {
      nav.classList.contains('is-open') ? close() : open();
    });
    if (overlay) overlay.addEventListener('click', close);
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  /* ── Formulario de contacto → WhatsApp ─────────────────── */
  function initContactForm() {
    var form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var nombre = (form.nombre && form.nombre.value || '').trim();
      var telefono = (form.telefono && form.telefono.value || '').trim();
      var email = (form.email && form.email.value || '').trim();
      var servicioSelect = form.servicio;
      var servicio = servicioSelect ? (servicioSelect.options[servicioSelect.selectedIndex] || {}).text || '' : '';
      var mensaje = (form.mensaje && form.mensaje.value || '').trim();

      var lines = [
        'Hola AYSC, me gustaría agendar una cita.',
        'Nombre: ' + nombre,
        'Teléfono: ' + telefono
      ];
      if (email) lines.push('Correo: ' + email);
      if (servicio) lines.push('Servicio de interés: ' + servicio);
      if (mensaje) lines.push('Mensaje: ' + mensaje);

      var text = encodeURIComponent(lines.join('\n'));
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        var original = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Abriendo WhatsApp…';
        setTimeout(function () { submitBtn.innerHTML = original; }, 2600);
      }

      window.open(url, '_blank', 'noopener');
    });
  }

  /* ── scroll-margin dinámico para anchors bajo header fijo ─ */
  function initAnchorOffset() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function setOffset() {
      var h = header.offsetHeight + 14;
      document.querySelectorAll('main section[id]').forEach(function (s) {
        s.style.scrollMarginTop = h + 'px';
      });
    }
    setOffset();
    window.addEventListener('resize', setOffset);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initMaskHeadings();
    initCounters();
    initParallax();
    initHeader();
    initMobileNav();
    initContactForm();
    initAnchorOffset();
  });
})();
