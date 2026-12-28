(() => {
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
})();
