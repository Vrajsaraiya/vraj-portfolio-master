const body = document.body;
const nav = document.querySelector("nav");
const navBar = document.querySelector(".navbar");
const scrollBtn = document.querySelector(".scroll-button a");
const menuBtn = document.querySelector(".menu-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const themeToggle = document.querySelector(".theme-toggle");
const navLinks = document.querySelectorAll(".menu li a");
const sections = document.querySelectorAll("section[id]");
const revealItems = document.querySelectorAll(".reveal");

const getTheme = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

const updateThemeControl = () => {
  const isLight = getTheme() === "light";
  const nextTheme = isLight ? "dark" : "light";
  const label = `Switch to ${nextTheme} mode`;

  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
};

const setTheme = (theme, persist = true) => {
  document.documentElement.dataset.theme = theme;

  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      // Theme switching still works for the current session if storage is unavailable.
    }
  }

  updateThemeControl();
};

const handleScrollState = () => {
  const isScrolled = window.scrollY > 24;

  nav.classList.toggle("sticky", isScrolled);
  scrollBtn.classList.toggle("show", window.scrollY > 260);

  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentSectionId}`;
    link.classList.toggle("active-link", isActive);
  });
};

const openNavMenu = () => {
  navBar.classList.add("active");
  body.style.overflow = "hidden";
};

const hideNavMenu = () => {
  navBar.classList.remove("active");
  body.style.overflow = "";
};

menuBtn.addEventListener("click", openNavMenu);
cancelBtn.addEventListener("click", hideNavMenu);

themeToggle.addEventListener("click", () => {
  setTheme(getTheme() === "light" ? "dark" : "light");
});

navLinks.forEach((link) => {
  link.addEventListener("click", hideNavMenu);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

window.addEventListener("scroll", handleScrollState);
window.addEventListener("load", handleScrollState);
updateThemeControl();
