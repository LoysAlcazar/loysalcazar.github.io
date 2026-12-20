
document.getElementById('year').textContent = new Date().getFullYear();

const sections = document.querySelectorAll('main > section');
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target && target.matches('section')) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest'
      });
    }
  });
});

