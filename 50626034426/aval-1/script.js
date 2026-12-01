
// Efeito de entrada ao rolar a página
const secoes = document.querySelectorAll(
    ".historia, .personagens, .card"
);

secoes.forEach(secao => {
    secao.classList.add("revelar");
});

const observador = new IntersectionObserver((itens) => {
    itens.forEach(item => {
        if (item.isIntersecting) {
            item.target.classList.add("visivel");
            observador.unobserve(item.target);
        }
    });
}, {
    threshold: 0.15
});

secoes.forEach(secao => {
    observador.observe(secao);
});

// Efeito nos links do menu
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('nav a').forEach(item => {
            item.style.color = "white";
        });

        link.style.color = "#e0a52b";
    });
});
