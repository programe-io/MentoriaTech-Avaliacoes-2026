
// BOTÃO DE MENSAGEM

const botao = document.getElementById("botao");

const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    mensagem.textContent =
        "✨ Nunca desista dos seus sonhos! Cada dia é uma nova oportunidade de aprender e evoluir.";

    botao.textContent = "Mensagem enviada!";

});


// ANIMAÇÃO AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(
    ".card, .sobre-container, .habilidade"
);

const observador = new IntersectionObserver(function(entradas) {

    entradas.forEach(function(entrada) {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visivel");

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(function(elemento) {

    elemento.classList.add("aparecer");

    observador.observe(elemento);

});


// MENSAGEM NO CONSOLE

console.log("Bem-vindo ao portfólio da Ana Silva!");

