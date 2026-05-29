/* Bipolar Factory — Script */

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect
const hoverables = document.querySelectorAll('a, button, .product-card, .service-item, .case-card, .client-slot');
hoverables.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ---- NAV SCROLL ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- MOBILE MENU ----
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

// ---- REVEAL ON SCROLL ----
const revealEls = document.querySelectorAll(
  '.product-card, .service-item, .case-card, .testimonial-card, .client-slot, .section-heading, .section-sub, .about-body, .about-address'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger by position in parent
      const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---- TESTIMONIALS SLIDER ----
const track = document.getElementById('testimonialsTrack');
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
let testiIndex = 0;

function getCardWidth() {
  if (!cards.length) return 0;
  return cards[0].offsetWidth + 24; // gap
}

function updateSlider() {
  track.style.transform = `translateX(-${testiIndex * getCardWidth()}px)`;
}

const testiPrev = document.getElementById('testiPrev');
const testiNext = document.getElementById('testiNext');

if (testiNext) {
  testiNext.addEventListener('click', () => {
    testiIndex = (testiIndex + 1) % cards.length;
    updateSlider();
  });
}
if (testiPrev) {
  testiPrev.addEventListener('click', () => {
    testiIndex = (testiIndex - 1 + cards.length) % cards.length;
    updateSlider();
  });
}

// Auto-advance testimonials
setInterval(() => {
  if (cards.length) {
    testiIndex = (testiIndex + 1) % cards.length;
    updateSlider();
  }
}, 6000);

// ---- HERO HEADLINE STAGGER ----
const hlRows = document.querySelectorAll('.hl-row');
hlRows.forEach((row, i) => {
  row.style.opacity = '0';
  row.style.transform = 'translateY(24px)';
  row.style.transition = `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.15}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.15}s`;
  setTimeout(() => {
    row.style.opacity = '1';
    row.style.transform = 'translateY(0)';
  }, 100);
});

// Sub and actions stagger
['.hero-eyebrow', '.hero-sub', '.hero-actions'].forEach((sel, i) => {
  const el = document.querySelector(sel);
  if (!el) return;
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.5 + i * 0.12}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.5 + i * 0.12}s`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 100);
});

// ---- SMOOTH SCROLL FOR NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ---- PRODUCT CARD TILT ----
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateZ(4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
