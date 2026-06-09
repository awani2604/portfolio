/* ===========================
   COMPONENT LOADER (SAFE)
=========================== */

async function loadComponent(targetId, filePath) {
  try {
    const res = await fetch(filePath);

    if (!res.ok) {
      throw new Error(`Failed to load: ${filePath}`);
    }

    const html = await res.text();
    const target = document.getElementById(targetId);

    if (target) {
      target.innerHTML = html;
    }

  } catch (err) {
    console.error('Component load error:', err);
  }
}

async function loadAllComponents() {
  // Ek ek karke load karo taaki order maintain ho
  await loadComponent('about-section',     'components/about.html');
  await loadComponent('portfolio-section', 'components/portfolio.html');
  await loadComponent('contact-section',   'components/contact.html');
  await loadComponent('footer-section',    'components/footer.html');

  // Sabke load hone ke BAAD init karo
  initSkillBars();
  initPortfolioFilter();
  initScrollReveal();
  initContactForm();
}

/* ===========================
   SAFE START
=========================== */

document.addEventListener("DOMContentLoaded", () => {
  loadAllComponents();

  // EmailJS safe init — SDK load hone ka wait karo
  window.addEventListener('load', () => {
    if (typeof emailjs !== "undefined") {
      emailjs.init("U1vxf_dtsn2U51_9T");
    } else {
      console.warn("EmailJS not loaded");
    }
  });
});

/* ===========================
   SKILL BARS
=========================== */

function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  if (!fills.length) {
    console.warn('No skill bars found');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        if (width) entry.target.style.width = width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
}

/* ===========================
   PORTFOLIO FILTER
=========================== */

function initPortfolioFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.project-card');

  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const cat = card.getAttribute('data-cat') || '';

        if (filter === 'all' || cat.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeUp 0.4s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ===========================
   SCROLL REVEAL
=========================== */

function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.about-inner, .journey-wrap, .project-card, .contact-inner, .timeline-item, .footer-col'
  );

  if (!targets.length) return;

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
}

/* ===========================
   CONTACT FORM
=========================== */

function initContactForm() {
  // Form submit button ko bind karo
  const btn = document.querySelector('.send-btn');
  if (btn) {
    btn.addEventListener('click', sendMessage);
  }
}

function sendMessage() {
  const nameEl    = document.querySelector('.form-input[placeholder="Your Name"]');
  const emailEl   = document.querySelector('.form-input[placeholder="Your Email"]');
  const subjectEl = document.querySelector('.form-input[placeholder="Subject"]');
  const msgEl     = document.querySelector('.form-textarea');
  const btn       = document.querySelector('.send-btn');
  const success   = document.getElementById('form-success');
  const errorEl   = document.getElementById('form-error');

  if (!nameEl || !emailEl || !subjectEl || !msgEl) {
    console.warn('Contact form elements not found');
    return;
  }

  // Validation
  let valid = true;

  [nameEl, emailEl, subjectEl, msgEl].forEach(el => {
    if (!el.value.trim()) {
      el.style.borderColor = '#ef4444';
      valid = false;
    } else {
      el.style.borderColor = 'rgba(168,85,247,0.3)';
    }
  });

  if (!valid) return;

  if (typeof emailjs === 'undefined') {
    console.error('EmailJS not loaded');
    return;
  }

  btn.textContent = 'Sending...';
  btn.disabled = true;

  emailjs.send('service_8rvbi3v', 'template_w49dgar', {
    from_name:  nameEl.value.trim(),
    from_email: emailEl.value.trim(),
    subject:    subjectEl.value.trim(),
    message:    msgEl.value.trim(),
  })
  .then(() => {
    nameEl.value    = '';
    emailEl.value   = '';
    subjectEl.value = '';
    msgEl.value     = '';

    btn.textContent = 'Send Message ✈️';
    btn.disabled    = false;

    if (success) {
      success.style.display = 'block';
      setTimeout(() => success.style.display = 'none', 4000);
    }
  })
  .catch((err) => {
    console.error('EmailJS error:', err);

    btn.textContent = 'Send Message ✈️';
    btn.disabled    = false;

    if (errorEl) {
      errorEl.style.display = 'block';
      setTimeout(() => errorEl.style.display = 'none', 4000);
    }
  });
}