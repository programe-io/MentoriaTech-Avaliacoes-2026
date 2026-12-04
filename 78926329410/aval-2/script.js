// Menu mobile: abre e fecha a navegação sem recarregar a página.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Revela os elementos apenas quando eles entram na área visível.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach((element) => revealObserver.observe(element));

// Permite que o botão de retorno funcione também em navegadores antigos.
document.querySelector('.back-top').addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Like do blog: alterna o estado e atualiza o contador.
const likeButton = document.querySelector('.like-button');
const likeCount = likeButton.querySelector('.like-count');
const heart = likeButton.querySelector('.heart');

likeButton.addEventListener('click', () => {
  const isLiked = likeButton.getAttribute('aria-pressed') === 'true';
  const nextState = !isLiked;
  const currentCount = Number(likeCount.textContent);

  likeButton.setAttribute('aria-pressed', String(nextState));
  likeCount.textContent = String(nextState ? currentCount + 1 : Math.max(0, currentCount - 1));
  heart.textContent = nextState ? '♥' : '♡';
});
