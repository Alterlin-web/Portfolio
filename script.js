const menuIcon = document.querySelector('#menu-icon');
const navBarLinks = document.querySelector('.navbar');
const navLinks = navBarLinks.querySelectorAll('a');

// Keep the highlighted navigation link in sync with the current URL hash.
const setActiveLink = (activeLink) => {
    navLinks.forEach((link) => {
        const isActive = link === activeLink;
        link.classList.toggle('active', isActive);

        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
};

const updateActiveLink = () => {
    const currentNavLink = Array.from(navLinks).find(
        (link) => link.hash === window.location.hash
    ) || navLinks[0];

    setActiveLink(currentNavLink);
};

updateActiveLink();
window.addEventListener('hashchange', updateActiveLink);

menuIcon.onclick = () => {
    navBarLinks.classList.toggle('active');
}

// Close the mobile menu after a section is selected.
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        setActiveLink(link);
        navBarLinks.classList.remove('active');
    });
});

// Send the contact form as JSON and report the result beside the submit button.
const contactForm = document.querySelector('.contact form');
const contactFormStatus = document.querySelector('#contact-form-status');
const contactSubmitButton = contactForm.querySelector('input[type="submit"]');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    contactFormStatus.textContent = '';
    contactFormStatus.className = 'form-status';
    contactSubmitButton.disabled = true;

    const submitLabel = contactSubmitButton.value;
    contactSubmitButton.value = 'Sending...';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
        });
        const result = await response.json();

        if (!response.ok || !result || (result.success !== true && result.success !== 'true')) {
            throw new Error(
                result && typeof result.message === 'string'
                    ? result.message
                    : `Request failed with status ${response.status}.`
            );
        }

        contactForm.reset();
        contactFormStatus.textContent = 'Your message was sent successfully. Thank you for reaching out!';
        contactFormStatus.classList.add('success');
    } catch (error) {
        console.error('Contact form submission failed:', error);
        contactFormStatus.textContent = 'Sorry, your message could not be sent. Please try again.';
        contactFormStatus.classList.add('error');
    } finally {
        contactSubmitButton.disabled = false;
        contactSubmitButton.value = submitLabel;
    }
});