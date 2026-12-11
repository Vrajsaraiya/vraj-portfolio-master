(() => {
  const root = document.documentElement;

  const getSystemTheme = () => {
    if (typeof window.matchMedia !== "function") return "dark";
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  };

  const getSavedTheme = () => {
    try {
      const savedTheme = window.localStorage.getItem("portfolio-theme");
      return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
    } catch (error) {
      return null;
    }
  };

  // Apply the theme immediately, before stylesheets paint, to avoid a theme flash.
  root.dataset.theme = getSavedTheme() || getSystemTheme();

  let initialized = false;

  const getTheme = () => (root.dataset.theme === "light" ? "light" : "dark");

  const updateThemeControl = (control) => {
    const nextTheme = getTheme() === "light" ? "dark" : "light";
    const label = `Switch to ${nextTheme} mode`;
    control.setAttribute("aria-label", label);
    control.setAttribute("title", label);
  };

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      // Theme switching remains available for the current page if storage is blocked.
    }
  };

  window.initPortfolioTheme = () => {
    if (initialized) return;
    initialized = true;

    const control = document.querySelector(".theme-toggle");
    if (!control) return;

    updateThemeControl(control);
    control.addEventListener("click", () => {
      setTheme(getTheme() === "light" ? "dark" : "light");
      updateThemeControl(control);
    });
  };
})();
