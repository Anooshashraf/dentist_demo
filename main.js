/* =====================================================
   3 DOTS DENTAL — MAIN JS
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAV SCROLL ──────────────────────────────────────
  const nav = document.getElementById('nav');
  function handleNavScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ─── HAMBURGER / MOBILE MENU ─────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ─── HERO SLIDESHOW ──────────────────────────────────
  const slides = document.querySelectorAll('.hero-slide');
  const sdots = document.querySelectorAll('.sdot');
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(n) {
    if (!slides.length || n === currentSlide || n < 0 || n >= slides.length) return;

    const fromIndex = currentSlide;
    const toIndex = n;

    slides[fromIndex].classList.remove('active');
    if (sdots[fromIndex]) sdots[fromIndex].classList.remove('active');
    currentSlide = toIndex;
    slides[currentSlide].classList.add('active');
    if (sdots[currentSlide]) sdots[currentSlide].classList.add('active');
  }

  // ─── IMAGE FALLBACKS ─────────────────────────────────
  const imageFallbacks = {
    orthodontics: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200',
    braces: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200',
    whitening: 'https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=1200',
    equipment: 'https://images.pexels.com/photos/3845758/pexels-photo-3845758.jpeg?auto=compress&cs=tinysrgb&w=1200',
    interior: 'https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=1200',
    clinic: 'https://images.pexels.com/photos/305565/pexels-photo-305565.jpeg?auto=compress&cs=tinysrgb&w=1200',
    default: 'https://images.pexels.com/photos/3845757/pexels-photo-3845757.jpeg?auto=compress&cs=tinysrgb&w=1200'
  };

  function fallbackForAlt(alt = '') {
    const normalized = alt.toLowerCase();
    if (normalized.includes('orthodontics')) return imageFallbacks.orthodontics;
    if (normalized.includes('braces')) return imageFallbacks.braces;
    if (normalized.includes('whitening')) return imageFallbacks.whitening;
    if (normalized.includes('equipment') || normalized.includes('technology')) return imageFallbacks.equipment;
    if (normalized.includes('interior')) return imageFallbacks.interior;
    if (normalized.includes('clinic')) return imageFallbacks.clinic;
    return imageFallbacks.default;
  }

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === 'true') return;
      img.dataset.fallbackApplied = 'true';
      img.src = fallbackForAlt(img.alt);
    }, { once: true });
  });

  function startSlideAutoPlay() {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, 5500);
  }

  if (slides.length > 0) {
    startSlideAutoPlay();

    sdots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        startSlideAutoPlay();
      });
    });
  }

  // ─── SCROLL REVEAL ───────────────────────────────────
  const revealEls = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  // ─── PARALLAX QUOTE ──────────────────────────────────
  const pqBg = document.getElementById('pqBg');
  const pqSection = document.getElementById('pq');

  function handleParallax() {
    if (!pqBg || !pqSection) return;
    const rect = pqSection.getBoundingClientRect();
    const viewH = window.innerHeight;
    if (rect.bottom < 0 || rect.top > viewH) return;
    const progress = (viewH - rect.top) / (viewH + rect.height);
    const offset = (progress - 0.5) * 120;
    pqBg.style.transform = `translateY(${offset}px)`;
  }

  window.addEventListener('scroll', handleParallax, { passive: true });
  handleParallax();

  // ─── STATS COUNTER ───────────────────────────────────
  const statNums = document.querySelectorAll('.stat-num[data-target]');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  // ─── SMOOTH PAGE TRANSITION ──────────────────────────
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel')) {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.35s ease';
        setTimeout(() => {
          window.location.href = href;
        }, 350);
      }
    });
  });

  // Fade in on load
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });

});