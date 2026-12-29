(() => {
  function initContactForm() {
    const contactForm = document.querySelector(".contact form");
    const contactFormStatus = document.querySelector("#contact-form-status");
    const contactSubmitButton = contactForm?.querySelector(
      'button[type="submit"]'
    );
    if (!contactForm || !contactFormStatus || !contactSubmitButton) return;

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      contactFormStatus.textContent = "";
      contactFormStatus.className = "form-status";
      contactSubmitButton.disabled = true;

      const submitLabel = contactSubmitButton.textContent;
      contactSubmitButton.textContent = "Sending...";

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
        contactSubmitButton.textContent = submitLabel;
      }
    });
  }

  initContactForm();
})();
