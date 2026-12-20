
// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// HORIZONTAL PANEL NAVIGATION
const main = document.getElementById('panels');
const panels = document.querySelectorAll('main > section');
const navLinks = document.querySelectorAll('nav a');

function goToPanel(target) {
  if (!main || !target) return;

  main.scrollTo({
    left: target.offsetLeft,
    behavior: 'smooth'
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target) {
      event.preventDefault();
      goToPanel(target);
    }
  });
});

const brand = document.querySelector('.brand');

if (brand) {
  brand.addEventListener('click', (event) => {
    event.preventDefault();
    goToPanel(document.getElementById('home'));
  });
}

// ACTIVE NAVIGATION
function updateActiveNavigation() {
  if (!main) return;

  const currentIndex = Math.round(
    main.scrollLeft / main.clientWidth
  );

  navLinks.forEach((link) => {
    const targetIndex = Array.from(panels).findIndex(
      (panel) => '#' + panel.id === link.getAttribute('href')
    );

    if (targetIndex === currentIndex) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

if (main) {
  main.addEventListener('scroll', updateActiveNavigation, {
    passive: true
  });

  window.addEventListener('resize', updateActiveNavigation);
  updateActiveNavigation();
}

// TYPING ANIMATION
const typingText = document.getElementById('typing-text');

if (typingText) {
  const roles = [
    'BS Information Systems Student',
    'Aspiring Systems Analyst',
    'Future IT Professional'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const currentRole = roles[roleIndex];

    if (deleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 85;

    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 350;
    } else if (!deleting && charIndex === roles[roleIndex].length) {
      deleting = true;
      speed = 1800;
    }

    setTimeout(typeRole, speed);
  }

  setTimeout(typeRole, 1800);
}
