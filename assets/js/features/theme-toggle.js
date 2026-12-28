(() => {
  function initThemeToggle() {
    const themeToggle = document.querySelector("#theme-toggle");
    const themeIcon = themeToggle?.querySelector("i");
    const profileImage = document.querySelector(".profile-img");
    if (!themeToggle || !themeIcon) return;

    const applyTheme = (theme, savePreference = false) => {
      const isDark = theme === "dark";
      if (profileImage) {
        profileImage.src = isDark ? "images/blackme.png" : "images/me.png";
      }
      const actionLabel = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

      document.documentElement.dataset.theme = isDark ? "dark" : "light";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", actionLabel);
      themeToggle.title = actionLabel;
      themeIcon.classList.toggle("fa-moon", !isDark);
      themeIcon.classList.toggle("fa-sun", isDark);

      if (savePreference) {
        try {
          window.localStorage.setItem(
            "portfolio-theme",
            isDark ? "dark" : "light"
          );
        } catch (error) {
          console.error("Unable to save the theme preference:", error);
        }
      }
    };

    applyTheme(document.documentElement.dataset.theme);
    themeToggle.addEventListener("click", () => {
      const nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
    });
  }

  initThemeToggle();
})();
