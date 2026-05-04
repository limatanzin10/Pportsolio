/* =============================================
   TANZIN AKTER LIMA — PORTFOLIO SCRIPTS (FIXED)
   ============================================= */

(function () {
  'use strict';

  const html = document.documentElement;

  /* ========== THEME TOGGLE ========== */
  const themeBtn = document.getElementById('themeToggle');

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ========== CUSTOM CURSOR ========== */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    

    document.querySelectorAll('a, button, .project-card, .service-card')
      .forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursor.classList.add('expanded');
          follower.classList.add('expanded');
        });
        el.addEventListener('mouseleave', () => {
          cursor.classList.remove('expanded');
          follower.classList.remove('expanded');
        });
      });
  }

  /* ========== NAV SCROLL ========== */
  const nav = document.getElementById('nav');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
      updateActiveLink();
    }, { passive: true });
  }

  /* ========== HAMBURGER ========== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ========== ACTIVE NAV ========== */
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      const link = document.querySelector(
        `.nav-link[href="#${section.id}"]`
      );

      if (link) {
        link.classList.toggle(
          'active',
          scrollPos >= top && scrollPos < bottom
        );
      }
    });
  }

  /* ========== TYPED TEXT ========== */
  const typedEl = document.getElementById('typed');

  const phrases = [
    'CSE Student',
    'Web Developer',
    'Frontend Builder',
    'Programmer (C & Java)',
    'UI/UX Enthusiast',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let delay = 100;

  function typeLoop() {
    if (!typedEl) return;

    const phrase = phrases[phraseIdx];

    if (!deleting) {
      typedEl.textContent = phrase.substring(0, ++charIdx);

      if (charIdx === phrase.length) {
        deleting = true;
        delay = 1500;
      } else {
        delay = 80;
      }
    } else {
      typedEl.textContent = phrase.substring(0, --charIdx);
      delay = 40;

      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    setTimeout(typeLoop, delay);
  }

  if (typedEl) setTimeout(typeLoop, 800);

  /* ========== SCROLL REVEAL ========== */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ========== SKILL BARS ========== */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.getAttribute('data-width');
        if (width) el.style.width = width + '%';
        skillObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(el => skillObserver.observe(el));

  /* ========== CONTACT FORM ========== */
  const form = document.getElementById('contactForm');

  function showError(id, errorId, show) {
    const field = document.getElementById(id);
    const error = document.getElementById(errorId);

    if (!field || !error) return;

    field.classList.toggle('error', show);
    error.classList.toggle('visible', show);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    ['name', 'email', 'message'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      el.addEventListener('input', () => {
        showError(id, id + 'Error', false);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      let valid = true;

      if (!name) { showError('name', 'nameError', true); valid = false; }
      if (!email || !validateEmail(email)) {
        showError('email', 'emailError', true);
        valid = false;
      }
      if (!message) { showError('message', 'messageError', true); valid = false; }

      if (valid) {
        const btn = form.querySelector('button[type="submit"]');
        const btnText = btn?.querySelector('.btn-text');

        if (btnText) btnText.textContent = 'Sending...';
        if (btn) btn.disabled = true;

        setTimeout(() => {
          form.reset();
          if (btn) btn.disabled = false;
          if (btnText) btnText.textContent = 'Send Message';

          const success = document.getElementById('formSuccess');
          if (success) {
            success.classList.add('visible');
            setTimeout(() => success.classList.remove('visible'), 5000);
          }
        }, 1200);
      }
    });
  }

  /* ========== SMOOTH SCROLL ========== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ========== HERO PARALLAX ========== */
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const orbs = document.querySelectorAll('.hero .orb');

        orbs.forEach((orb, i) => {
          const speed = [0.3, 0.15, 0.2][i] || 0.2;
          orb.style.transform = `translateY(${scrollY * speed}px)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  });

})();