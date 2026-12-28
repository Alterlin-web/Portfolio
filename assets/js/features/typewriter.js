(() => {
  function initTypewriter() {
    const title = document.querySelector(".role-title");
    const textElement = title?.querySelector(".typewriter-text");
    if (!title || !textElement) return;

    const roles = [
      "Aspiring Full-stack Developer",
      "Backend Developer",
      "Frontend Developer",
      "WordPress Developer",
    ];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    title.classList.add("typewriter-active");
    textElement.textContent = "";

    let roleIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    const typeNextCharacter = () => {
      const activeRole = roles[roleIndex];
      characterIndex += isDeleting ? -1 : 1;
      textElement.textContent = activeRole.slice(0, characterIndex);

      let nextDelay = isDeleting ? 35 : 75;
      if (!isDeleting && characterIndex === activeRole.length) {
        isDeleting = true;
        nextDelay = 1200;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        nextDelay = 350;
      }

      window.setTimeout(typeNextCharacter, nextDelay);
    };

    title.setAttribute("aria-label", roles.join(", "));
    window.setTimeout(typeNextCharacter, 250);
  }

  initTypewriter();
})();
