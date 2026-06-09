/* ===========================
   CHARACTER CONFIG
   Har role ke liye color theme
=========================== */
const characters = [
  
  {
    role: 'Designer',
    gradient: 'linear-gradient(135deg, #3d0a28, #6b1040)',
    ringColor: '#ec4899',
    ringRight: 'rgba(236,72,153,0.3)',
    glow: 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)',
    badges: ['🎨', 'Ui', 'Ps'],
    badgeBg: [
      'linear-gradient(135deg,#db2777,#ec4899)',
      'linear-gradient(135deg,#8b5cf6,#7c3aed)',
      'linear-gradient(135deg,#f43f5e,#e11d48)',
    ],
    badgeShadow: ['rgba(219,39,119,0.5)', 'rgba(139,92,246,0.5)', 'rgba(244,63,94,0.5)'],
    btnBg: 'linear-gradient(135deg, #db2777, #ec4899)',
    roleColor: '#ec4899',
  },
{
    role: 'Problem Solver',
    gradient: 'linear-gradient(135deg, #2d1500, #7c3500)',
    ringColor: '#f97316',
    ringRight: 'rgba(249,115,22,0.3)',
    glow: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)',
    badges: ['🧩', '?!', '💡'],
    badgeBg: [
      'linear-gradient(135deg,#ea580c,#f97316)',
      'linear-gradient(135deg,#f97316,#fb923c)',
      'linear-gradient(135deg,#f59e0b,#d97706)',
    ],
    badgeShadow: ['rgba(234,88,12,0.5)', 'rgba(249,115,22,0.5)', 'rgba(245,158,11,0.5)'],
    btnBg: 'linear-gradient(135deg, #ea580c, #f97316)',
    roleColor: '#f97316',
  },
  {
    role: 'Web Developer',
    gradient: 'linear-gradient(135deg, #0f1a3d, #1a2d6b)',
    ringColor: '#3b82f6',
    ringRight: 'rgba(59,130,246,0.3)',
    glow: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
    badges: ['{}', 'Rx', '🌐'],
    badgeBg: [
      'linear-gradient(135deg,#2563eb,#3b82f6)',
      'linear-gradient(135deg,#7c3aed,#6d28d9)',
      'linear-gradient(135deg,#06b6d4,#0891b2)',
    ],
    badgeShadow: ['rgba(37,99,235,0.5)', 'rgba(124,58,237,0.5)', 'rgba(6,182,212,0.5)'],
    btnBg: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    roleColor: '#3b82f6',
  },
];

/* ===========================
   TYPING + CHARACTER SWITCH
=========================== */
const roles = characters.map(c => c.role);

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;

const typedEl      = document.getElementById('typed-text');
const avatarImg    = document.querySelector('.avatar-img');
const avatarGlow   = document.querySelector('.avatar-glow');
const avatarRing   = document.querySelector('.avatar-ring');
const primaryBtn   = document.getElementById('primaryBtn');
const roleLine     = document.querySelector('.hero-role');

// 3 dynamic badges (role-badge class wale)
const badgeEls = document.querySelectorAll('.role-badge');

// Sab character divs (data-role attribute se identify honge)
const charDivs = document.querySelectorAll('.avatar-character');

function switchCharacter(index) {
  const cfg = characters[index];

  // 1. Sab chars hide karo (fade out)
  charDivs.forEach(el => {
    el.classList.remove('char-visible');
    el.classList.add('char-hidden');
  });

  setTimeout(() => {
    // 2. Colors update karo
    if (avatarImg)  avatarImg.style.background  = cfg.gradient;
    if (avatarGlow) avatarGlow.style.background = cfg.glow;
    if (avatarRing) {
      avatarRing.style.borderTopColor   = cfg.ringColor;
      avatarRing.style.borderRightColor = cfg.ringRight;
    }
    if (primaryBtn) {
      primaryBtn.style.background = cfg.btnBg;
    }
    if (roleLine) {
      roleLine.style.color = cfg.roleColor;
    }

    // 3. Badges update karo
    badgeEls.forEach((el, i) => {
      if (cfg.badges[i] !== undefined) {
        el.textContent  = cfg.badges[i];
        el.style.background  = cfg.badgeBg[i];
        el.style.boxShadow   = `0 8px 24px ${cfg.badgeShadow[i]}`;
      }
    });

    // 4. Sirf is role ki image dikhao (fade in + scale up)
    charDivs.forEach(el => {
      if (parseInt(el.dataset.role) === index) {
        el.classList.remove('char-hidden');
        el.classList.add('char-visible');
      }
    });

  }, 300);
}

function typeEffect() {
  const current = roles[roleIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    switchCharacter(roleIndex);
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

// Init
switchCharacter(0);
typeEffect();

/* ===========================
   DARK / LIGHT TOGGLE
=========================== */
const toggleBtn = document.getElementById('darkToggle');

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  toggleBtn.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

/* ===========================
   HAMBURGER MENU
=========================== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===========================
   ACTIVE NAV ON SCROLL
=========================== */
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const top    = section.offsetTop - 100;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) link.classList.add('active');
      });
    }
  });
});

/* ===========================
   SCROLL REVEAL + SKILL BARS
=========================== */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));
