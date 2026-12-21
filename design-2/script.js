// Spasht Capital Private Limited - Interactive Scripts

function toggleMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) {
    nav.classList.toggle('open');
  }
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form && status) {
    status.style.display = 'block';
    form.reset();
  }
}
