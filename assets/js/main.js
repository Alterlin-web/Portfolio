const COPYRIGHT_START_YEAR = 2025;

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

function initThemeToggle() {
  const themeToggle = document.querySelector("#theme-toggle");
  const themeIcon = themeToggle?.querySelector("i");
  if (!themeToggle || !themeIcon) return;

  const applyTheme = (theme, savePreference = false) => {
    const isDark = theme === "dark";
    const actionLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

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
      navLinks.find((link) => link.hash === window.location.hash) || navLinks[0];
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

function initContactForm() {
  const contactForm = document.querySelector(".contact form");
  const contactFormStatus = document.querySelector("#contact-form-status");
  const contactSubmitButton = contactForm?.querySelector(
    'input[type="submit"]'
  );
  if (!contactForm || !contactFormStatus || !contactSubmitButton) return;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    contactFormStatus.textContent = "";
    contactFormStatus.className = "form-status";
    contactSubmitButton.disabled = true;

    const submitLabel = contactSubmitButton.value;
    contactSubmitButton.value = "Sending...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
      });
      const result = await response.json();

      if (
        !response.ok ||
        !result ||
        (result.success !== true && result.success !== "true")
      ) {
        throw new Error(
          result && typeof result.message === "string"
            ? result.message
            : `Request failed with status ${response.status}.`
        );
      }

      contactForm.reset();
      contactFormStatus.textContent =
        "Your message was sent successfully. Thank you for reaching out!";
      contactFormStatus.classList.add("success");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      contactFormStatus.textContent =
        "Sorry, your message could not be sent. Please try again.";
      contactFormStatus.classList.add("error");
    } finally {
      contactSubmitButton.disabled = false;
      contactSubmitButton.value = submitLabel;
    }
  });
}

function initScrollReveal() {
  const revealTargets = document.querySelectorAll(
    ".section-title, .timeline-item, .grid-card, .tech-card, .project-card, .contact form"
  );
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealTargets.forEach((target) => target.classList.add("scroll-reveal"));
    document.documentElement.classList.add("scroll-reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
  }
}

function initProjectTabs() {
  const projectTabs = Array.from(document.querySelectorAll(".project-tab"));
  const projectPanels = Array.from(document.querySelectorAll(".project-panel"));
  if (projectTabs.length === 0 || projectPanels.length === 0) return;

  const activateProjectTab = (selectedTab) => {
    const selectedPanelId = selectedTab.getAttribute("aria-controls");

    projectTabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });

    projectPanels.forEach((panel) => {
      panel.hidden = panel.id !== selectedPanelId;
    });
  };

  projectTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateProjectTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % projectTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + projectTabs.length) % projectTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = projectTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      projectTabs[nextIndex].focus();
      activateProjectTab(projectTabs[nextIndex]);
    });
  });
}

function initCopyrightYear() {
  const yearElement = document.querySelector("#year");
  if (!yearElement) return;

  const currentYear = new Date().getFullYear();
  yearElement.textContent =
    currentYear > COPYRIGHT_START_YEAR
      ? `${COPYRIGHT_START_YEAR}–${currentYear}`
      : `${currentYear}`;
}

initPageLoader();
initThemeToggle();
initNavigation();
initContactForm();
initScrollReveal();
initProjectTabs();
initCopyrightYear();
