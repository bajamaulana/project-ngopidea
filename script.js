// Hamburger Menu Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');

// fungsi toggle menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !expanded);
        navMenu.classList.toggle('active');
    });
}

// Tutup menu saat link diklik pada toggle menu
const navLinks = document.querySelectorAll('.nav-links li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
    });
});

// Scroll Event navbar
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar-header');
    const logo = document.querySelector('.logo img');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        logo.src = logo.getAttribute('data-after');
    } else {
        navbar.classList.remove('scrolled');
        logo.src = logo.getAttribute('data-before');
    }
});



