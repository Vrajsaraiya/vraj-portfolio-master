(() => {
  let initialized = false;

  const initializeActions = () => {
    document.querySelectorAll("[data-navigation-target]").forEach((control) => {
      if (control.dataset.actionInitialized === "true") return;

      control.addEventListener("click", () => {
        const target = control.dataset.navigationTarget;
        if (target) window.location.href = target;
      });
      control.dataset.actionInitialized = "true";
    });
  };

  window.initPortfolio = () => {
    if (initialized) return;
    initialized = true;

    if (typeof window.initPortfolioTheme === "function") {
      window.initPortfolioTheme();
    }
    if (typeof window.initPortfolioNavigation === "function") {
      window.initPortfolioNavigation();
    }
    if (typeof window.initPortfolioAnimations === "function") {
      window.initPortfolioAnimations();
    }
    initializeActions();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.initPortfolio, { once: true });
  } else {
    window.initPortfolio();
  }
})();
