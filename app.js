// Mobile nav toggle
const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:68px;left:0;right:0;background:var(--dark-800);padding:20px 24px;gap:20px;border-bottom:1px solid var(--border);z-index:99';
    navCta.style.display = open ? '' : 'none';
  });
}

// Smooth active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.removeAttribute('style'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--green-400)';
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => observer.observe(s));

// Waitlist form
const form = document.querySelector('.cta-form');
const input = document.querySelector('.cta-input');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleWaitlist();
  });

  form.querySelector('button').addEventListener('click', handleWaitlist);
}

function handleWaitlist() {
  const email = input?.value?.trim();
  if (!email || !email.includes('@')) {
    input.style.borderColor = '#ef4444';
    input.placeholder = 'Please enter a valid email';
    setTimeout(() => {
      input.style.borderColor = '';
      input.placeholder = 'Enter your email to get updates';
    }, 2000);
    return;
  }
  // Replace this with your actual API call / mailing list integration
  const btn = form.querySelector('button');
  btn.textContent = 'You\'re on the list!';
  btn.style.background = 'var(--green-600)';
  btn.disabled = true;
  input.disabled = true;
  input.value = email;
}

// Animate feature cards on scroll
const cards = document.querySelectorAll('.feature-card, .step, .token-stat');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

cards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
  cardObserver.observe(card);
});
