
// Botão para ir até os personagens
const btnPersonagens = document.getElementById("btnPersonagens");

btnPersonagens.addEventListener("click", function() {
    document.getElementById("personagens").scrollIntoView({
        behavior: "smooth"
    });
});


// Frases aleatórias
const frases = [
    "Às vezes a verdade não é suficiente.",
    "A noite é mais escura antes do amanhecer.",
    "Não é quem eu sou por dentro, mas o que eu faço que me define.",
    "Gotham precisa de esperança.",
    "A coragem é mais forte que o medo."
];

const btnFrase = document.getElementById("btnFrase");

btnFrase.addEventListener("click", function() {
    const sorteio = Math.floor(Math.random() * frases.length);

    document.getElementById("frase").textContent = frases[sorteio];
});


// Botão para alterar iluminação
const btnIluminacao = document.getElementById("btnIluminacao");

btnIluminacao.addEventListener("click", function() {
    document.body.classList.toggle("claro");

    if (document.body.classList.contains("claro")) {
        btnIluminacao.textContent = "🌙 Voltar ao modo escuro";
    } else {
        btnIluminacao.textContent = "☀️ Alterar iluminação";
    }
});
