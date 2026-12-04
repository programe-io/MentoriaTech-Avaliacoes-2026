
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Blog Introdução à Web!");
});

// Animação dos cards ao passar o mouse
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", function() {
        card.style.border = "1px solid #00d5a5";
    });

    card.addEventListener("mouseleave", function() {
        card.style.border = "none";
    });
});

// Botão de navegação
document.querySelector(".botao").addEventListener("click", function() {
    console.log("Você começou a explorar nosso blog!");
});
