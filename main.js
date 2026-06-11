/* =============================================
   APEX AI WORX — main.js
============================================= */

// ---- NAV TOGGLE (mobile) ----
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    navMobile.classList.toggle('open');
  });
  // Close on link click
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMobile.classList.remove('open'));
  });
}

// ---- SCROLL: nav background ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (nav) {
    if (window.scrollY > 40) {
      nav.style.background = 'rgba(10,10,15,0.97)';
    } else {
      nav.style.background = 'rgba(10,10,15,0.82)';
    }
  }
});

// ---- SCROLL FADE-IN ----
const fadeEls = document.querySelectorAll(
  '.feature-card, .step, .testimonial-card, .pricing-card, .section-header'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ---- DEMO FORM ----
const demoForm = document.getElementById('demoForm');
const formSuccess = document.getElementById('formSuccess');

if (demoForm) {
  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(demoForm);
    const payload = Object.fromEntries(data.entries());

    // Build mailto link as fallback (since no backend)
    const subject = encodeURIComponent(`Demo Request from ${payload.name} — ${payload.business}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nBusiness: ${payload.business}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\nIndustry: ${payload.industry || 'N/A'}`
    );
    window.location.href = `mailto:tony@apexaiworx.com?subject=${subject}&body=${body}`;

    // Show success state
    demoForm.style.display = 'none';
    if (formSuccess) formSuccess.style.display = 'block';
  });
}

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name')?.value || '';
    const email = document.getElementById('c-email')?.value || '';
    const msg = document.getElementById('c-msg')?.value || '';

    const subject = encodeURIComponent(`Contact from ${name} via ApexAIWorx.com`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
    window.location.href = `mailto:tony@apexaiworx.com?subject=${subject}&body=${body}`;

    if (contactSuccess) contactSuccess.style.display = 'block';
    contactForm.reset();
  });
}

// ---- SMOOTH ANCHOR SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
