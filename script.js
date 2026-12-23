
// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// PROFESSIONAL FADE PANEL NAVIGATION
const main = document.getElementById("panels");
const panels = document.querySelectorAll("main > .panel");
const navLinks = document.querySelectorAll("nav a");
const brand = document.querySelector(".brand");
const heroButtons = document.querySelectorAll(".actions a");

let navigationTimer = null;

function updateActiveLink(target) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + target.id;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function goToPanel(target) {
  if (!main || !target) return;

  const panelIndex = Array.from(panels).indexOf(target);

  if (panelIndex === -1) return;

  clearTimeout(navigationTimer);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  updateActiveLink(target);

  if (reduceMotion) {
    main.scrollLeft = panelIndex * main.clientWidth;
    return;
  }

  main.classList.add("is-transitioning");

  navigationTimer = setTimeout(() => {
    main.scrollLeft = panelIndex * main.clientWidth;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        main.classList.remove("is-transitioning");
      });
    });
  }, 220);
}

// NAVIGATION LINKS
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);

    if (target) {
      event.preventDefault();
      goToPanel(target);
    }
  });
});

// BRAND: RETURN TO HOME
if (brand) {
  brand.addEventListener("click", (event) => {
    event.preventDefault();
    goToPanel(document.getElementById("home"));
  });
}

// HERO BUTTONS
heroButtons.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);

    if (target) {
      event.preventDefault();
      goToPanel(target);
    }
  });
});

// ACTIVE NAVIGATION ON SCROLL
function updateActiveNavigation() {
  if (!main || !panels.length) return;

  const currentIndex = Math.round(
    main.scrollLeft / main.clientWidth
  );

  const currentPanel = panels[currentIndex];

  if (currentPanel) {
    updateActiveLink(currentPanel);
  }
}

if (main) {
  main.addEventListener("scroll", updateActiveNavigation, {
    passive: true
  });

  window.addEventListener("resize", updateActiveNavigation);
  updateActiveNavigation();
}

// PROFESSIONAL TYPING ANIMATION
const typingText = document.getElementById("typing-text");

if (typingText) {
  const roles = [
    "BS Information Systems",
    "Aspiring Systems Analyst",
    "Business Process Enthusiast"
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
    } else if (!deleting && charIndex === currentRole.length) {
      deleting = true;
      speed = 1800;
    }

    setTimeout(typeRole, speed);
  }

  setTimeout(typeRole, 3000);
}

// INTERACTIVE SKILL DETAILS
const skillData = {
  html: {
    number: "01",
    title: "HTML & CSS",
    description: "Learning how to build and design responsive websites.",
    details: `
      <strong>HTML:</strong> Creating website structure.<br>
      <strong>CSS:</strong> Styling layouts, colors, and animations.<br>
      <strong>Current Practice:</strong> Personal Portfolio Website.<br>
      <strong>Learning Level:</strong> Beginner
    `
  },

  cpp: {
    number: "02",
    title: "C++",
    description: "Developing programming logic and problem-solving skills.",
    details: `
      <strong>Focus:</strong> Variables, conditions, loops, and functions.<br>
      <strong>Goal:</strong> Improve programming fundamentals.<br>
      <strong>Learning Level:</strong> Beginner
    `
  },

  python: {
    number: "03",
    title: "Python",
    description: "Exploring programming through Python.",
    details: `
      <strong>Focus:</strong> Basic syntax and programming logic.<br>
      <strong>Goal:</strong> Build simple programs.<br>
      <strong>Learning Level:</strong> Beginner
    `
  },

  mysql: {
    number: "04",
    title: "MySQL",
    description: "Learning how to organize and manage database information.",
    details: `
      <strong>Focus:</strong> Tables, queries, and database basics.<br>
      <strong>Goal:</strong> Practice data management.<br>
      <strong>Learning Level:</strong> Beginner
    `
  },

  systems: {
    number: "05",
    title: "Systems Analysis",
    description: "Understanding how information systems are planned and analyzed.",
    details: `
      <strong>Focus:</strong> Requirements and system processes.<br>
      <strong>Goal:</strong> Understand how systems solve problems.<br>
      <strong>Learning Level:</strong> Developing
    `
  },

  bpm: {
    number: "06",
    title: "Business Process Management",
    description: "Learning how business workflows can be understood and improved.",
    details: `
      <strong>Focus:</strong> Process analysis and workflow improvement.<br>
      <strong>Goal:</strong> Understand efficient business operations.<br>
      <strong>Learning Level:</strong> Developing
    `
  }
};

const skillCards = document.querySelectorAll(".skill");
const skillModal = document.getElementById("skill-modal");
const skillClose = document.getElementById("skill-close");

const modalNumber = document.getElementById("skill-modal-number");
const modalTitle = document.getElementById("skill-modal-title");
const modalDescription = document.getElementById("skill-modal-description");
const modalDetails = document.getElementById("skill-modal-details");

function openSkillModal(skillKey) {
  const skill = skillData[skillKey];

  if (!skill || !skillModal) return;

  modalNumber.textContent = skill.number;
  modalTitle.textContent = skill.title;
  modalDescription.textContent = skill.description;
  modalDetails.innerHTML = skill.details;

  skillModal.classList.add("active");
  skillModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (skillClose) {
    skillClose.focus();
  }
}

function closeSkillModal() {
  if (!skillModal) return;

  skillModal.classList.remove("active");
  skillModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

skillCards.forEach((card) => {
  card.addEventListener("click", () => {
    openSkillModal(card.dataset.skill);
  });
});

if (skillClose) {
  skillClose.addEventListener("click", closeSkillModal);
}

if (skillModal) {
  skillModal.addEventListener("click", (event) => {
    if (event.target === skillModal) {
      closeSkillModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSkillModal();
  }
});

// HIDDEN BACKGROUND MUSIC
const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {
  backgroundMusic.volume = 0.35;

  // Attempt autoplay when website opens
  backgroundMusic.play().catch((error) => {
    console.log("Autoplay was blocked by the browser:", error);
  });

  // Start music after the visitor's first interaction if autoplay was blocked
  async function startBackgroundMusic() {
    if (!backgroundMusic.paused) return;

    try {
      await backgroundMusic.play();

      document.removeEventListener("pointerdown", startBackgroundMusic);
      document.removeEventListener("keydown", startBackgroundMusic);

    } catch (error) {
      console.log("Waiting for another interaction:", error);
    }
  }

  document.addEventListener("pointerdown", startBackgroundMusic);
  document.addEventListener("keydown", startBackgroundMusic);

  backgroundMusic.addEventListener("error", () => {
    console.error("Background music file could not be loaded.");
  });
}

// NATURAL BUTTERFLY FLIGHT
(function initButterflies() {
  const container = document.getElementById("fireflies");
  if (!container) return;

  const butterflyCount = 2;
  const butterflies = [];

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createFlightPath(fly) {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const startX = fly.x;
    const startY = fly.y;

    const endX = random(40, Math.max(41, width - 40));
    const endY = random(70, Math.max(71, height - 70));

    fly.path = {
      startX,
      startY,
      endX,
      endY,
      controlX1: startX + random(-150, 150),
      controlY1: startY + random(-120, 120),
      controlX2: endX + random(-150, 150),
      controlY2: endY + random(-120, 120),
      duration: random(9000, 16000),
      startTime: null
    };
  }

  for (let i = 0; i < butterflyCount; i++) {
    const butterfly = document.createElement("span");
    butterfly.className = "butterfly";

    const leftWing = document.createElement("span");
    leftWing.className = "butterfly-wing wing-left";

    const rightWing = document.createElement("span");
    rightWing.className = "butterfly-wing wing-right";

    const body = document.createElement("span");
    body.className = "butterfly-body";

    butterfly.append(leftWing, rightWing, body);
    container.appendChild(butterfly);

    const fly = {
      element: butterfly,
      x: random(50, window.innerWidth - 50),
      y: random(100, window.innerHeight - 100),
      phase: random(0, 2000),
      path: null
    };

    createFlightPath(fly);
    butterflies.push(fly);
  }

  function animate(time) {
    butterflies.forEach((fly) => {
      const path = fly.path;

      if (path.startTime === null) {
        path.startTime = time + fly.phase;
      }

      let progress = Math.max(
        0,
        Math.min(1, (time - path.startTime) / path.duration)
      );

      const t = progress;
      const inverse = 1 - t;

      const x =
        inverse ** 3 * path.startX +
        3 * inverse ** 2 * t * path.controlX1 +
        3 * inverse * t ** 2 * path.controlX2 +
        t ** 3 * path.endX;

      const y =
        inverse ** 3 * path.startY +
        3 * inverse ** 2 * t * path.controlY1 +
        3 * inverse * t ** 2 * path.controlY2 +
        t ** 3 * path.endY;

      const nextT = Math.min(1, t + 0.01);
      const nextInverse = 1 - nextT;

      const nextX =
        nextInverse ** 3 * path.startX +
        3 * nextInverse ** 2 * nextT * path.controlX1 +
        3 * nextInverse * nextT ** 2 * path.controlX2 +
        nextT ** 3 * path.endX;

      const nextY =
        nextInverse ** 3 * path.startY +
        3 * nextInverse ** 2 * nextT * path.controlY1 +
        3 * nextInverse * nextT ** 2 * path.controlY2 +
        nextT ** 3 * path.endY;

      const angle = Math.atan2(nextY - y, nextX - x) * 180 / Math.PI + 90;

      const bob = Math.sin(time / 700 + fly.phase) * 5;

      fly.x = x;
      fly.y = y;

      fly.element.style.transform =
        `translate3d(${x}px, ${y + bob}px, 0) rotate(${angle}deg)`;

      if (progress >= 1) {
        createFlightPath(fly);
      }
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  window.addEventListener("resize", () => {
    butterflies.forEach((fly) => {
      fly.x = random(50, window.innerWidth - 50);
      fly.y = random(100, window.innerHeight - 100);
      createFlightPath(fly);
    });
  });
})();
