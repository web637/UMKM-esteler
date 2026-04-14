/* =============================================
   ESTELER ABAH – Modern App JS 2026
   ============================================= */

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }
    // Start reveal animations after load
    revealOnScroll();
    animateCounters();
  }, 1800);
  document.body.style.overflow = 'hidden';
});

// ===== CUSTOM CURSOR GLOW =====
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  if (cursorGlow) {
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ===== MUSIC PLAYER =====
const audio = document.getElementById("musik");
const btn = document.getElementById("musicBtn");
const musicWave = document.getElementById("musicWave");
const musicLabel = document.getElementById("musicLabel");

function toggleMusic() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().catch(() => {});
    btn.classList.add('playing');
    if (musicWave) musicWave.classList.add('active');
    if (musicLabel) musicLabel.textContent = "Pause";
  } else {
    audio.pause();
    btn.classList.remove('playing');
    if (musicWave) musicWave.classList.remove('active');
    if (musicLabel) musicLabel.textContent = "Play";
  }
}

if (audio) {
  audio.addEventListener("ended", () => {
    btn.classList.remove('playing');
    if (musicWave) musicWave.classList.remove('active');
    if (musicLabel) musicLabel.textContent = "Play";
  });
}

// ===== WHATSAPP ORDER =====
function order(product) {
  const phone = "6283895744805";
  const msg = `Halo Esteler Abah, saya mau pesan ${product} 😊`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ===== SCROLL REVEAL =====
function revealOnScroll() {
  const targets = document.querySelectorAll('[data-reveal], .product-card, .whyus-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

// Run on scroll too in case load fires before DOM ready
document.addEventListener('DOMContentLoaded', revealOnScroll);

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count, 10);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      counter.textContent = current;
      if (current >= target) clearInterval(interval);
    }, 40);
  });
}

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (scrollTopBtn) {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
  // Parallax hero image
  const heroImg = document.getElementById('heroImg');
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1.08) translateY(${window.scrollY * 0.15}px)`;
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const emojis = ['🧊', '❄️', '✨', '💧', '🍃'];
  const count = window.innerWidth < 600 ? 8 : 15;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 14;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      font-size: ${size}px;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: 0.25;
    `;
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.background = 'transparent';
    container.appendChild(p);
  }
}

document.addEventListener('DOMContentLoaded', createParticles);

// ===== HERO PARALLAX on mouse =====
const hero = document.getElementById('hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = `translate(${x * 12}px, ${y * 8}px)`;
    }
  });
  hero.addEventListener('mouseleave', () => {
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = '';
    }
  });
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});