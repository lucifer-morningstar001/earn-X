/* =========================================================
   EARNX — script.js
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      document.body.style.overflow = '';
      revealOnLoad();
    }, 1500);
  });
  // safety fallback in case load event is delayed
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('is-hidden')) {
      preloader.classList.add('is-hidden');
      revealOnLoad();
    }
  }, 3500);

  document.body.style.overflow = 'hidden';

  /* ---------- NAVBAR SCROLL STATE ---------- */
  const nav = document.getElementById('mainNav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    const scrollTopBtn = document.getElementById('scrollTop');
    if (window.scrollY > 600) scrollTopBtn.classList.add('is-visible');
    else scrollTopBtn.classList.remove('is-visible');
  };
  document.addEventListener('scroll', onScroll);
  onScroll();

  /* collapse mobile nav on link click */
  document.querySelectorAll('#navContent .nav-link, #navContent a').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navContent');
      if (collapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });

  /* ---------- CURSOR GLOW ---------- */
  const glow = document.getElementById('cursorGlow');
  if (glow) {
    window.addEventListener('mousemove', (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    });
  }

  /* ---------- FLOATING PILLS PARALLAX ---------- */
  const pills = document.querySelectorAll('[data-float]');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    pills.forEach((pill, i) => {
      const depth = (i + 1) * 6;
      pill.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  function revealOnLoad() {
    // Reveal hero content immediately once preloader hides
    document.querySelectorAll('.hero [data-reveal]').forEach(el => {
      el.classList.add('revealed');
    });
  }

  /* ---------- COUNT-UP NUMBERS ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObserver.observe(el));

  function animateCount(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();
    const decimals = (el.getAttribute('data-count').split('.')[1] || '').length;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- ACCENT LINE-CHART DRAW ---------- */
  document.querySelectorAll('.chart-line, .mini-chart-line, .showcase-line').forEach(path => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 1.8s ease';
          path.style.strokeDashoffset = 0;
          chartObserver.unobserve(path);
        }
      });
    }, { threshold: 0.3 });
    chartObserver.observe(path);
  });

});
