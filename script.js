// Highlight active nav pill on scroll
const navLinks = document.querySelectorAll('.browser-bar nav a');
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('on', link.hash === '#' + entry.target.id);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

document.querySelectorAll('main section').forEach((sec) => io.observe(sec));

// Playful 3D card tilt on hover
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Contact form validation preview
const form = document.getElementById('form');
const status = document.getElementById('status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    status.textContent = 'Please fill in your name, a valid email, and a message ♡';
    return;
  }
  status.textContent = 'Sent! (Design preview only — connect a form service when ready 🍒)';
  form.reset();
});