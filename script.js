/* =============================================
   OYC SAILING — JAVASCRIPT
   ============================================= */

// --- NAVBAR: scroll behavior & mobile toggle ---
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// --- FADE-IN ANIMATION ON SCROLL ---
const fadeEls = document.querySelectorAll(
  '.section-header, .exp-card, .pricing-card, .testimonial-card, ' +
  '.about-grid, .boat-grid, .included-inner, .booking-inner, ' +
  '.highlight-item, .gallery-item, .faq-item, .footer-col, .footer-brand'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));


// --- STAGGERED CARD ANIMATION ---
function staggerChildren(parentSelector, childSelector, delay = 100) {
  const parents = document.querySelectorAll(parentSelector);
  parents.forEach(parent => {
    const children = parent.querySelectorAll(childSelector);
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * delay}ms`;
    });
  });
}

staggerChildren('.exp-grid', '.exp-card', 80);
staggerChildren('.pricing-grid', '.pricing-card', 100);
staggerChildren('.testimonials-grid', '.testimonial-card', 80);
staggerChildren('.gallery-grid', '.gallery-item', 60);
staggerChildren('.highlights-grid', '.highlight-item', 80);


// --- FAQ ACCORDION ---
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer   = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all
    faqItems.forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-answer').style.maxHeight = '0';
    });

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});


// --- BOOKING FORM ---
const form        = document.getElementById('booking-form');
const formSuccess = document.getElementById('form-success');

// Set min date to today
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation
  const required = form.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#e53e3e';
      valid = false;
    }
  });

  if (!valid) {
    const firstInvalid = form.querySelector('[required]:not([value])');
    const invalidEl = [...required].find(f => !f.value.trim());
    if (invalidEl) invalidEl.focus();
    return;
  }

  // Simulate form submission
  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    formSuccess.classList.add('visible');
    form.reset();
    submitBtn.textContent = 'Send Booking Request';
    submitBtn.disabled = false;
  }, 1200);
});

// Remove error styling on input
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => {
    field.style.borderColor = '';
  });
});


// --- SMOOTH SCROLL OFFSET (for fixed navbar) ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});


// --- ACTIVE NAV LINK HIGHLIGHT ---
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${id}`) {
          a.style.color = 'var(--gold-light)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));
