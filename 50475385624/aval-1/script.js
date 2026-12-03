
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    const aberto = navLinks.classList.contains('active');

    menuButton.setAttribute('aria-expanded', aberto);
    menuButton.textContent = aberto ? '✕' : '☰';
});

// Fecha o menu ao clicar em um link

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
    });
});
