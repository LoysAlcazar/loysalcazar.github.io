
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

// BACKGROUND MUSIC WITH AUTOPLAY ATTEMPT
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

if (backgroundMusic && musicToggle) {
  const musicIcon = musicToggle.querySelector(".music-icon");
  const musicLabel = musicToggle.querySelector(".music-label");

  function updateMusicButton(isPlaying) {
    if (musicIcon) {
      musicIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    }

    if (musicLabel) {
      musicLabel.textContent = isPlaying ? "Pause Music" : "Play Music";
    }

    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));

    if (musicStatus) {
      musicStatus.textContent = isPlaying
        ? "Now playing"
        : "Tap Play to start music";
    }
  }

  backgroundMusic.volume = 0.45;

  // Attempt autoplay when the website opens
  backgroundMusic.play()
    .then(() => {
      updateMusicButton(true);
    })
    .catch((error) => {
      console.log("Autoplay was blocked by the browser:", error);
      updateMusicButton(false);
    });

  // Play and pause button
  musicToggle.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
      try {
        await backgroundMusic.play();
        updateMusicButton(true);
      } catch (error) {
        console.error("Music playback error:", error);

        if (musicStatus) {
          musicStatus.textContent = "Unable to play music";
        }
      }
    } else {
      backgroundMusic.pause();
      updateMusicButton(false);
    }
  });

  backgroundMusic.addEventListener("play", () => {
    updateMusicButton(true);
  });

  backgroundMusic.addEventListener("pause", () => {
    updateMusicButton(false);
  });

  backgroundMusic.addEventListener("error", () => {
    if (musicStatus) {
      musicStatus.textContent = "Audio file could not be loaded";
    }
  });
}
