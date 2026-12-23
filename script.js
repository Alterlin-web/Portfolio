const menuIcon = document.querySelector('#menu-icon');
const navBarLinks = document.querySelector('.navbar');

menuIcon.onclick = () => {
    navBarLinks.classList.toggle('active');
}