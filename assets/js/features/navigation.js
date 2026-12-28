(() => {
  function initNavigation() {
    const navBar = document.querySelector(".navbar");
    if (!navBar) return;

    const navLinks = Array.from(navBar.querySelectorAll("a"));
    const menuIcon = document.querySelector("#menu-icon");
    if (navLinks.length === 0) return;

    const setActiveLink = (activeLink) => {
      navLinks.forEach((link) => {
        const isActive = link === activeLink;
        link.classList.toggle("active", isActive);

        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const updateActiveLink = () => {
      const currentNavLink =
        navLinks.find((link) => link.hash === window.location.hash) ||
        navLinks[0];
      setActiveLink(currentNavLink);
    };

    updateActiveLink();
    window.addEventListener("hashchange", updateActiveLink);
    menuIcon?.addEventListener("click", () => {
      navBar.classList.toggle("active");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveLink(link);
        navBar.classList.remove("active");
      });
    });
  }

  initNavigation();
})();
