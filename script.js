const projectDetails = {
  fullstack: {
    kicker: "Flagship Build",
    title: "Full-Stack Web Application",
    description:
      "A complete platform experience with admin controls, practical workflows, and online deployment.",
    points: [
      "Shows ownership across frontend, backend logic, and deployment.",
      "Highlights the ability to build admin-friendly operational tools.",
      "Signals that the project was taken beyond local development into a live environment."
    ]
  },
  jobportal: {
    kicker: "Career Tech",
    title: "Job Portal Website",
    description:
      "A recruitment-focused product for listing roles, handling applications, and supporting administration.",
    points: [
      "Demonstrates understanding of job-related workflows and user roles.",
      "Reflects experience with structured data, filtering, and process-based UI design.",
      "Useful proof of product thinking for real-world business use cases."
    ]
  },
  attendance: {
    kicker: "Operations",
    title: "Attendance & Task Management System",
    description:
      "A practical internal system designed to support employee accountability and task execution.",
    points: [
      "Connects daily attendance tracking with task visibility and management.",
      "Shows comfort with operational software rather than only showcase projects.",
      "Communicates reliability and systems thinking."
    ]
  },
  recsys: {
    kicker: "AI / ML",
    title: "Recommendation System",
    description:
      "A machine learning project built to improve relevance through personalized recommendations.",
    points: [
      "Shows exposure to data-driven decision logic.",
      "Adds AI/ML depth to a portfolio that also includes web and database work.",
      "Signals curiosity beyond standard coursework implementations."
    ]
  },
  dbms: {
    kicker: "Database Design",
    title: "Gym Database System",
    description:
      "A relational database structure designed to support common workflows in gym operations.",
    points: [
      "Demonstrates clear DBMS fundamentals and schema thinking.",
      "Reflects understanding of how software maps to real operational entities.",
      "Built using XAMPP-oriented database workflows."
    ]
  },
  python: {
    kicker: "Utility Build",
    title: "Supermarket Management System",
    description:
      "A Python system focused on billing and inventory management for retail-style usage.",
    points: [
      "Shows ability to convert business rules into usable software flows.",
      "Combines practicality with core programming fundamentals.",
      "Strengthens the portfolio with a non-web implementation."
    ]
  }
};

const reveals = document.querySelectorAll(".reveal");
const projectCards = document.querySelectorAll(".project-card");
const tiltCards = document.querySelectorAll(".tilt-card");
const scrollProgress = document.querySelector(".scroll-progress");
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalKicker = document.getElementById("modal-kicker");
const modalDescription = document.getElementById("modal-description");
const modalPoints = document.getElementById("modal-points");
const cursorOuter = document.querySelector(".cursor--outer");
const cursorInner = document.querySelector(".cursor--inner");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.18
  }
);

reveals.forEach((item) => revealObserver.observe(item));

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const width = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${width}%`;
};

const openModal = (projectKey) => {
  const project = projectDetails[projectKey];
  if (!project) return;

  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalPoints.innerHTML = project.points.map((point) => `<p>${point}</p>`).join("");
  modal.classList.add("is-visible");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeModal = () => {
  modal.classList.remove("is-visible");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

projectCards.forEach((card) => {
  card.querySelector(".project-trigger")?.addEventListener("click", () => {
    openModal(card.dataset.project);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((node) => {
  node.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

const applyTilt = (event, card) => {
  const rect = card.getBoundingClientRect();
  const percentX = (event.clientX - rect.left) / rect.width;
  const percentY = (event.clientY - rect.top) / rect.height;
  const rotateY = (percentX - 0.5) * 12;
  const rotateX = (0.5 - percentY) * 12;
  card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
};

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => applyTilt(event, card));
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    const { clientX, clientY } = event;
    cursorOuter.style.transform = `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`;
    cursorInner.style.transform = `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`;
  });

  document.querySelectorAll("a, button, .tilt-card").forEach((node) => {
    node.addEventListener("mouseenter", () => {
      cursorOuter.classList.add("is-hovering");
    });
    node.addEventListener("mouseleave", () => {
      cursorOuter.classList.remove("is-hovering");
    });
  });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("load", updateScrollProgress);
