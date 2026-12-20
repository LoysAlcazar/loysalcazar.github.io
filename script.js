
// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// HORIZONTAL PANEL NAVIGATION
const main = document.getElementById('panels');
const panels = document.querySelectorAll('main > section');
const navLinks = document.querySelectorAll('nav a');

// Move to a panel smoothly
function goToPanel(target) {
  if (!main || !target) return;

  main.scrollTo({
    left: target.offsetLeft,
    behavior: 'smooth'
  });
}

// Navigation click
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();
      goToPanel(target);
    }
  });
});

// Brand returns to Home
const brand = document.querySelector('.brand');

if (brand) {
  brand.addEventListener('click', (event) => {
    event.preventDefault();
    goToPanel(document.getElementById('home'));
  });
}

// Update active navigation while swiping
function updateActiveNavigation() {
  if (!main) return;

  const currentIndex = Math.round(main.scrollLeft / main.clientWidth);

  navLinks.forEach((link) => {
    const targetId = link.getAttribute('href');
    const targetIndex = Array.from(panels).findIndex(
      (panel) => '#' + panel.id === targetId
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
