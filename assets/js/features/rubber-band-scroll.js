(() => {
  function initRubberBandScroll() {
    const pageContent = document.querySelector("main");
    const pageFooter = document.querySelector("footer");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!pageContent || prefersReducedMotion) return;

    const pullTargets = pageFooter ? [pageContent, pageFooter] : [pageContent];
    const maxPull = 72;
    let pullOffset = 0;
    let releaseTimeout;
    let touchStartX = 0;
    let touchStartY = 0;
    let isTouchActive = false;

    const isAtTop = () => window.scrollY <= 0;
    const isAtBottom = () =>
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 1;

    const applyPull = (offset) => {
      pullOffset = Math.max(-maxPull, Math.min(maxPull, offset));
      pullTargets.forEach((target) => {
        target.classList.remove("rubber-band-settling");
        target.classList.add("rubber-band-pulling");
        target.style.setProperty("--rubber-band-offset", `${pullOffset}px`);
      });
    };

    const releasePull = () => {
      window.clearTimeout(releaseTimeout);
      if (pullOffset === 0) return;

      pullOffset = 0;
      pullTargets.forEach((target) => {
        target.classList.remove("rubber-band-pulling");
        target.classList.add("rubber-band-settling");
        target.style.setProperty("--rubber-band-offset", "0px");
      });
    };

    const scheduleRelease = () => {
      window.clearTimeout(releaseTimeout);
      releaseTimeout = window.setTimeout(releasePull, 100);
    };

    window.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || event.deltaY === 0) return;

        const pullingPastTop = isAtTop() && event.deltaY < 0;
        const pullingPastBottom = isAtBottom() && event.deltaY > 0;
        if (!pullingPastTop && !pullingPastBottom) return;

        event.preventDefault();
        applyPull(pullOffset - event.deltaY * 0.22);
        scheduleRelease();
      },
      { passive: false },
    );

    window.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) {
          isTouchActive = false;
          return;
        }

        isTouchActive = true;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true },
    );

    window.addEventListener(
      "touchmove",
      (event) => {
        if (!isTouchActive || event.touches.length !== 1) return;

        const deltaX = event.touches[0].clientX - touchStartX;
        const deltaY = event.touches[0].clientY - touchStartY;
        if (Math.abs(deltaY) <= Math.abs(deltaX)) return;

        const pullingPastTop = isAtTop() && deltaY > 0;
        const pullingPastBottom = isAtBottom() && deltaY < 0;
        if (!pullingPastTop && !pullingPastBottom) return;

        event.preventDefault();
        applyPull(deltaY * 0.45);
      },
      { passive: false },
    );

    const endTouch = () => {
      isTouchActive = false;
      releasePull();
    };
    window.addEventListener("touchend", endTouch, { passive: true });
    window.addEventListener("touchcancel", endTouch, { passive: true });

    pullTargets.forEach((target) => {
      target.addEventListener("transitionend", (event) => {
        if (event.propertyName !== "transform" || pullOffset !== 0) return;

        target.classList.remove("rubber-band-settling");
        target.style.removeProperty("--rubber-band-offset");
      });
    });
  }

  initRubberBandScroll();
})();
