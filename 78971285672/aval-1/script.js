
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vinda ao Estética by Maria Elloah! ♡");
});

// Animação ao aparecer na tela
const elementos = document.querySelectorAll(
    ".card, .sobre, .dica-box"
);

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecer");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {
    elemento.classList.add("animar");
    observador.observe(elemento);
});
