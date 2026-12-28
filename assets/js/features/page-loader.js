(() => {
  function initPageLoader() {
    const pageLoader = document.querySelector("#page-loader");
    if (!pageLoader) return;

    const finishPageLoading = () => {
      document.documentElement.classList.add("page-loaded");
      document.documentElement.setAttribute("aria-busy", "false");
    };

    document.documentElement.classList.add("page-loading");
    document.documentElement.setAttribute("aria-busy", "true");

    if (document.readyState === "complete") {
      finishPageLoading();
    } else {
      window.addEventListener("load", finishPageLoading, { once: true });
    }
  }

  initPageLoader();
})();
