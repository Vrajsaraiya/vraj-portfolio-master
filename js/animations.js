(() => {
  let initialized = false;

  window.initPortfolioAnimations = () => {
    if (initialized) return;
    initialized = true;

    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if (typeof window.IntersectionObserver !== "function") {
      revealItems.forEach((item) => item.classList.add("visible"));
      return;
    }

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

    revealItems.forEach((item) => revealObserver.observe(item));
  };
})();
