const menuIcon = document.querySelector('#menu-icon');
const navBarLinks = document.querySelector('.navbar');
const navLinks = navBarLinks.querySelectorAll('a');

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

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        setActiveLink(link);
        navBarLinks.classList.remove('active');
    });
});