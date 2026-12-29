(() => {
  function initNavigation() {
    const navBar = document.querySelector(".navbar");
    if (!navBar) return;

    const navLinks = Array.from(navBar.querySelectorAll("a"));
    const menuIcon = document.querySelector("#menu-icon");
    if (navLinks.length === 0) return;

    const setMenuOpen = (isOpen) => {
      navBar.classList.toggle("active", isOpen);
      menuIcon?.setAttribute("aria-expanded", String(isOpen));
      menuIcon?.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation",
      );
    };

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
      setMenuOpen(!navBar.classList.contains("active"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveLink(link);
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navBar.classList.contains("active")) {
        setMenuOpen(false);
        menuIcon?.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navBar.classList.contains("active") &&
        !navBar.contains(event.target) &&
        !menuIcon?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  initNavigation();
})();
