(() => {
  function initScrollReveal() {
    const revealTargets = document.querySelectorAll(
      ".section-title, .timeline-item, .grid-card, .tech-card, .project-card, .contact form",
    );
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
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
        { threshold: 0.15 },
      );

      revealTargets.forEach((target) => revealObserver.observe(target));
    }
  }

  initScrollReveal();
})();
