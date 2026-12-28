(() => {
  const COPYRIGHT_START_YEAR = 2025;

  function initCopyrightYear() {
    const yearElement = document.querySelector("#year");
    if (!yearElement) return;

    const currentYear = new Date().getFullYear();
    yearElement.textContent =
      currentYear > COPYRIGHT_START_YEAR
        ? `${COPYRIGHT_START_YEAR}–${currentYear}`
        : `${currentYear}`;
  }

  initCopyrightYear();
})();
