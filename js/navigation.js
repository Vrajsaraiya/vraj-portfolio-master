(() => {
  let initialized = false;

  window.initPortfolioNavigation = () => {
    if (initialized) return;
    initialized = true;

    const body = document.body;
    const nav = document.querySelector("nav");
    const navBar = document.querySelector(".navbar");
    const scrollButton = document.querySelector(".scroll-button a");
    const menuButton = document.querySelector(".menu-btn");
    const cancelButton = document.querySelector(".cancel-btn");
    const navLinks = document.querySelectorAll(".menu li a");
    const sections = document.querySelectorAll("section[id]");
    let scrollFrame = 0;

    const setMenuState = (isOpen) => {
      if (navBar) navBar.classList.toggle("active", isOpen);
      if (body) body.style.overflow = isOpen ? "hidden" : "";
      if (menuButton) menuButton.setAttribute("aria-expanded", String(isOpen));
    };

    const hideNavMenu = () => {
      setMenuState(false);
    };

    const openNavMenu = () => {
      setMenuState(true);
    };

    const handleScrollState = () => {
      const isScrolled = window.scrollY > 24;
      if (nav) nav.classList.toggle("sticky", isScrolled);
      if (scrollButton) scrollButton.classList.toggle("show", window.scrollY > 260);

      let currentSectionId = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute("id") || "";
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${currentSectionId}`);
      });
    };

    if (menuButton) menuButton.addEventListener("click", openNavMenu);
    if (cancelButton) cancelButton.addEventListener("click", hideNavMenu);
    navLinks.forEach((link) => link.addEventListener("click", hideNavMenu));

    const scheduleScrollState = () => {
      if (scrollFrame) return;

      const requestFrame = window.requestAnimationFrame || ((callback) => window.setTimeout(callback, 16));
      scrollFrame = requestFrame(() => {
        scrollFrame = 0;
        handleScrollState();
      });
    };

    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navBar?.classList.contains("active")) {
        hideNavMenu();
        menuButton?.focus();
      }
    });

    window.addEventListener("scroll", scheduleScrollState, { passive: true });
    window.addEventListener("load", handleScrollState);
    handleScrollState();
  };
})();
