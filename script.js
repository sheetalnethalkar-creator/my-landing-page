// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {

  // Smooth scroll helper
  window.scrollToSection = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Contact form submit handler
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      // simple validation (more can be added)
      if (!name) {
        alert('Please enter your name.');
        return;
      }
      // mimic successful send
      alert(`Thank you, ${name}! Your message has been sent successfully.`);
      form.reset();
    });
  }

  // Reveal sections on scroll
  const sections = document.querySelectorAll('main section, .contact, footer');
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top < trigger) sec.classList.add('visible');
    });
  };
  // initial reveal and hook
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);
});
