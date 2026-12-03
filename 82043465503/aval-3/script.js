
function mensagem() {
    alert("Obrigada por visitar meu blog! Você é especial! 💗✨");
}

// Efeito de entrada nos cartões
const cards = document.querySelectorAll('.card');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
        }
    });
}, {
    threshold: 0.15
});

cards.forEach((card) => {
    observador.observe(card);
});
