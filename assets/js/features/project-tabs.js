(() => {
  function initFeaturedCardStacking() {
    const featuredGrid = document.querySelector(".featured-projects-grid");
    if (!featuredGrid) return;

    const cards = Array.from(featuredGrid.querySelectorAll(".project-card"));
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (cards.length === 0 || prefersReducedMotion) return;

    let frameRequested = false;
    let sectionOffsets = [];

    const measureCards = () => {
      const isMobile = window.matchMedia("(max-width: 600px)").matches;
      const lastCard = cards[cards.length - 1];

      if (isMobile && lastCard) {
        featuredGrid.style.setProperty(
          "--featured-stack-spacer",
          `${lastCard.offsetHeight}px`
        );
      } else {
        featuredGrid.style.removeProperty("--featured-stack-spacer");
      }

      sectionOffsets = cards.map((card) => {
        const stickyTop = Number.parseFloat(getComputedStyle(card).top) || 0;
        return card.offsetTop - stickyTop - window.innerHeight * 0.18;
      });
    };

    const updateStack = () => {
      frameRequested = false;

      if (featuredGrid.closest(".project-panel")?.hidden) return;

      cards.forEach((card, index) => {
        if (index === cards.length - 1) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-offset", "0px");
          return;
        }

        if (window.matchMedia("(max-width: 600px)").matches) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-offset", "0px");
          return;
        }

        const scrollRange = Math.max(160, window.innerHeight * 0.28);
        const progress = Math.min(
          1,
          Math.max(0, (window.scrollY - sectionOffsets[index]) / scrollRange)
        );
        const scale = 1 - progress * 0.04;
        const offset = progress * 6;

        card.style.setProperty("--stack-scale", scale.toFixed(3));
        card.style.setProperty("--stack-offset", `${offset.toFixed(2)}px`);
      });
    };

    const requestStackUpdate = () => {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(updateStack);
    };

    measureCards();
    updateStack();

    window.addEventListener("scroll", requestStackUpdate, { passive: true });
    window.addEventListener("resize", () => {
      measureCards();
      requestStackUpdate();
    });
  }

  function initProjectTabs() {
    const projectTabs = Array.from(document.querySelectorAll(".project-tab"));
    const projectPanels = Array.from(
      document.querySelectorAll(".project-panel")
    );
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

  initProjectTabs();
  initFeaturedCardStacking();
})();
