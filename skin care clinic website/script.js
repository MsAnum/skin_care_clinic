/* ============================================================
   LUMIÈRE SKIN CLINIC — script.js
   All interactive features and animations
   ============================================================ */
 
'use strict';
 
/* ─── UTILITY HELPERS ────────────────────────────────────── */
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
 
/* ─── 1. LOADING SCREEN ──────────────────────────────────── */
(function initLoader() {
  const loader = $('#loader');
  if (!loader) return;
 
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger hero animations after load
      $$('.hero .reveal-up').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), 200 + i * 150);
      });
    }, 2400);
  });
})();
 
/* ─── 2. CURSOR GLOW ─────────────────────────────────────── */
(function initCursorGlow() {
  const glow = $('#cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
 
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
 
  function animateGlow() {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    glow.style.left = currentX + 'px';
    glow.style.top  = currentY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
})();
 
/* ─── 3. NAVBAR ──────────────────────────────────────────── */
(function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#navLinks');
  const links     = $$('.nav-link');
 
  // Scroll: toggle scrolled class
  function onScroll() {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
 
    // Back to top
    const btt = $('#backToTop');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
 
  // Hamburger toggle
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
 
  // Active link on scroll (Intersection approach)
  const sections = $$('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });
 
  sections.forEach(sec => observer.observe(sec));
 
  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger?.classList.remove('active');
    });
  });
})();
 
/* ─── 4. SMOOTH SCROLL ───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
    window.scrollTo({
      top: target.offsetTop - navH,
      behavior: 'smooth'
    });
  });
});
 
/* ─── 5. DARK / LIGHT MODE ───────────────────────────────── */
(function initTheme() {
  const toggle = $('#themeToggle');
  const icon   = $('#themeIcon');
  const html   = document.documentElement;
 
  // Persist preference
  const saved = localStorage.getItem('lumiere-theme') || 'light';
  html.dataset.theme = saved;
  updateIcon(saved);
 
  toggle?.addEventListener('click', () => {
    const current = html.dataset.theme;
    const next    = current === 'light' ? 'dark' : 'light';
    html.dataset.theme = next;
    localStorage.setItem('lumiere-theme', next);
    updateIcon(next);
  });
 
  function updateIcon(theme) {
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
})();
 
/* ─── 6. SCROLL REVEAL ───────────────────────────────────── */
(function initScrollReveal() {
  const elements = $$('.reveal-up, .reveal-left, .reveal-right');
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.style.getPropertyValue('--delay') || '0');
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 1000);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
 
  elements.forEach(el => observer.observe(el));
})();
 
/* ─── 7. ANIMATED COUNTERS ───────────────────────────────── */
(function initCounters() {
  const counters = $$('.counter-num');
  if (!counters.length) return;
 
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step     = target / (duration / 16);
    let current    = 0;
 
    function update() {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        return;
      }
      el.textContent = Math.floor(current).toLocaleString();
      requestAnimationFrame(update);
    }
    update();
  }
 
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
 
  counters.forEach(el => observer.observe(el));
})();
 
/* ─── 8. PARTICLES ───────────────────────────────────────── */
(function initParticles() {
  const container = $('#particles');
  if (!container) return;
 
  const count = window.innerWidth < 768 ? 18 : 35;
 
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
 
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const dur  = Math.random() * 15 + 10;
    const del  = Math.random() * 15;
    const driftX = (Math.random() - 0.5) * 200;
 
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${dur}s;
      animation-delay: ${del}s;
      opacity: ${Math.random() * 0.5 + 0.2};
      --drift: ${driftX}px;
    `;
    container.appendChild(p);
  }
})();
 
/* ─── 9. BEFORE & AFTER SLIDER ──────────────────────────── */
(function initBASlider() {
  const slider   = $('#baSlider');
  const handle   = $('#baHandle');
  const afterDiv = slider?.querySelector('.ba-after');
  if (!slider || !handle || !afterDiv) return;
 
  let isDragging = false;
  let position   = 50; // percent
 
  function setPosition(x) {
    const rect = slider.getBoundingClientRect();
    const pct  = Math.min(100, Math.max(0, ((x - rect.left) / rect.width) * 100));
    position = pct;
    handle.style.left          = pct + '%';
    afterDiv.style.clipPath    = `inset(0 ${100 - pct}% 0 0)`;
  }
 
  // Mouse events
  handle.addEventListener('mousedown', e => { isDragging = true; e.preventDefault(); });
  document.addEventListener('mousemove', e => { if (isDragging) setPosition(e.clientX); });
  document.addEventListener('mouseup',   () => isDragging = false);
 
  // Touch events
  handle.addEventListener('touchstart', e => { isDragging = true; e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', e => {
    if (isDragging) setPosition(e.touches[0].clientX);
  }, { passive: true });
  document.addEventListener('touchend', () => isDragging = false);
 
  // Slider area click
  slider.addEventListener('click', e => setPosition(e.clientX));
 
  // Init
  setPosition(slider.getBoundingClientRect().left + slider.offsetWidth * 0.5);
})();
 
/* ─── 10. GALLERY LIGHTBOX ───────────────────────────────── */
(function initLightbox() {
  const items    = $$('.gallery-item');
  const lightbox = $('#lightbox');
  const lbImg    = $('#lightboxImg');
  const lbClose  = $('#lightboxClose');
  const lbPrev   = $('#lightboxPrev');
  const lbNext   = $('#lightboxNext');
  if (!lightbox || !lbImg) return;
 
  let currentIndex = 0;
  const srcs = items.map(item => item.dataset.src);
 
  function openLightbox(index) {
    currentIndex = index;
    lbImg.src    = srcs[currentIndex];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
 
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
 
  function showNext() {
    currentIndex = (currentIndex + 1) % srcs.length;
    lbImg.src    = srcs[currentIndex];
  }
  function showPrev() {
    currentIndex = (currentIndex - 1 + srcs.length) % srcs.length;
    lbImg.src    = srcs[currentIndex];
  }
 
  items.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });
 
  lbClose?.addEventListener('click', closeLightbox);
  lbNext?.addEventListener('click', showNext);
  lbPrev?.addEventListener('click', showPrev);
 
  // Close on overlay click
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
 
  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft')  showPrev();
    if (e.key === 'Escape')     closeLightbox();
  });
})();
 
/* ─── 11. TESTIMONIAL CAROUSEL ──────────────────────────── */
(function initTestimonials() {
  const track   = $('#testimonialTrack');
  const slides  = $$('.testimonial-slide');
  const prevBtn = $('#testiPrev');
  const nextBtn = $('#testiNext');
  const dotsContainer = $('#testiDots');
  if (!track || !slides.length) return;
 
  let current  = 0;
  let autoTimer = null;
 
  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className  = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer?.appendChild(dot);
  });
 
  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    $$('.testi-dot').forEach((dot, i) => dot.classList.toggle('active', i === current));
  }
 
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }
 
  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
 
  startAuto();
 
  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
  }, { passive: true });
})();
 
/* ─── 12. BOOKING FORM VALIDATION ───────────────────────── */
(function initBookingForm() {
  const form        = $('#bookingForm');
  const popup       = $('#successPopup');
  const overlay     = $('#popupOverlay');
  const closePopup  = $('#closePopup');
  const submitBtn   = $('#formSubmit');
  if (!form) return;
 
  // Set min date to today
  const dateInput = $('#fdate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
 
  function showError(fieldId, message) {
    const input = $('#' + fieldId);
    const err   = $('#' + fieldId + 'Err');
    if (input) input.classList.add('error');
    if (err)   err.textContent = message;
  }
  function clearError(fieldId) {
    const input = $('#' + fieldId);
    const err   = $('#' + fieldId + 'Err');
    if (input) input.classList.remove('error');
    if (err)   err.textContent = '';
  }
 
  // Real-time field clearing
  ['fname','femail','fphone','ftreatment','fdate'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => clearError(id));
  });
 
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function validatePhone(phone) {
    return /^[\+]?[\d\s\-()]{9,15}$/.test(phone.trim());
  }
 
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
 
    const fname     = $('#fname').value.trim();
    const femail    = $('#femail').value.trim();
    const fphone    = $('#fphone').value.trim();
    const ftreat    = $('#ftreatment').value;
    const fdate     = $('#fdate').value;
 
    // Name
    if (!fname || fname.length < 2) {
      showError('fname', 'Please enter your full name (min. 2 characters).');
      valid = false;
    } else clearError('fname');
 
    // Email
    if (!validateEmail(femail)) {
      showError('femail', 'Please enter a valid email address.');
      valid = false;
    } else clearError('femail');
 
    // Phone
    if (!validatePhone(fphone)) {
      showError('fphone', 'Please enter a valid phone number.');
      valid = false;
    } else clearError('fphone');
 
    // Treatment
    if (!ftreat) {
      showError('ftreatment', 'Please select a treatment.');
      valid = false;
    } else clearError('ftreatment');
 
    // Date
    if (!fdate) {
      showError('fdate', 'Please select a preferred date.');
      valid = false;
    } else clearError('fdate');
 
    if (!valid) return;
 
    // Simulate submission
    submitBtn.classList.add('loading');
    submitBtn.querySelector('.btn-text').textContent = 'Submitting…';
 
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.querySelector('.btn-text').textContent = 'Book My Appointment';
      form.reset();
      showSuccessPopup();
    }, 1800);
  });
 
  function showSuccessPopup() {
    popup.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function hideSuccessPopup() {
    popup.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
 
  closePopup?.addEventListener('click', hideSuccessPopup);
  overlay?.addEventListener('click', hideSuccessPopup);
})();
 
/* ─── 13. ACCORDION (FAQ) ────────────────────────────────── */
(function initAccordion() {
  const items = $$('.accordion-item');
 
  items.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      // Close all
      items.forEach(i => i.classList.remove('active'));
      // Toggle current
      if (!isActive) item.classList.add('active');
    });
  });
})();
 
/* ─── 14. BACK TO TOP ────────────────────────────────────── */
$('#backToTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
 
/* ─── 15. PARALLAX (hero bg) ─────────────────────────────── */
(function initParallax() {
  const heroImg = $('.hero-img');
  if (!heroImg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight * 1.2) {
      heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
    }
  }, { passive: true });
})();
 
/* ─── 16. NEWSLETTER ─────────────────────────────────────── */
(function initNewsletter() {
  const form = $('#newsletterForm');
  if (!form) return;
 
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (!input?.value.trim()) return;
    const btn = form.querySelector('button');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = '#4BB543';
    }
    setTimeout(() => {
      if (btn) btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      btn && (btn.style.background = '');
      input.value = '';
    }, 3000);
  });
})();
 
/* ─── 17. ANIMATED GRADIENT BG (about/services) ─────────── */
(function initAnimatedGradient() {
  // Subtle gradient shift for sections with class 'animated-gradient'
  // Applied via CSS animation — no JS needed beyond class toggling.
  // Reserved for future enhancement.
})();
 
/* ─── 18. HOVER GLOW — PRICING CARDS ────────────────────── */
(function initPricingGlow() {
  const cards = $$('.pricing-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--glow-x', x + '%');
      card.style.setProperty('--glow-y', y + '%');
    });
  });
})();
 
/* ─── 19. SERVICE CARD 3D TILT ───────────────────────────── */
(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch
 
  const cards = $$('.service-card, .doctor-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -5;
      const rotateY = ((e.clientX - centerX) / (rect.width  / 2)) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
 
/* ─── 20. ACTIVE NAV HIGHLIGHT ON HASH CHANGE ───────────── */
window.addEventListener('hashchange', () => {
  const hash = window.location.hash;
  $$('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === hash);
  });
});
 
/* ─── 21. INIT FIRST SECTION VISIBILITY ─────────────────── */
// Hero elements are revealed after loader; all others via scroll observer.
// Ensure elements in view on load become visible after loader hides.
window.addEventListener('load', () => {
  setTimeout(() => {
    $$('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('visible');
      }
    });
  }, 2600);
});
 
console.log('%c✨ Lumière Skin Clinic', 'color:#C9A96E;font-size:20px;font-family:Georgia,serif;');
console.log('%cCrafted with luxury & care.', 'color:#9B8E85;font-size:12px;');