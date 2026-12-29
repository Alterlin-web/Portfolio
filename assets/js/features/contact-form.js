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
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);

      try {
        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData);
        if (!String(payload.subject || "").trim()) {
          payload.subject = "New portfolio inquiry";
        }

        const response = await fetch(contactForm.action, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const result = await response.json().catch(() => null);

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
        const formData = new FormData(contactForm);
        const name = String(formData.get("name") || "");
        const email = String(formData.get("email") || "");
        const subject =
          String(formData.get("subject") || "").trim() ||
          "Portfolio inquiry";
        const message = String(formData.get("message") || "");
        const emailBody = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${String(formData.get("phone") || "Not provided")}`,
          "",
          message,
        ].join("\n");
        const emailDraft = document.createElement("a");
        emailDraft.href = `mailto:29linhtet@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(emailBody)}`;
        emailDraft.textContent = "Open your email app to send it";

        contactFormStatus.replaceChildren(
          document.createTextNode(
            "Automatic delivery is unavailable. "
          ),
          emailDraft,
          document.createTextNode(".")
        );
        contactFormStatus.classList.add("error");
      } finally {
        window.clearTimeout(timeout);
        contactSubmitButton.disabled = false;
        contactSubmitButton.textContent = submitLabel;
      }
    });
  }

  initContactForm();
})();
