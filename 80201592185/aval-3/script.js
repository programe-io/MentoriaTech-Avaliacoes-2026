
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo ao TechFuture!");
});

// Botão Saiba Mais
const botao = document.querySelector(".botao");

botao.addEventListener("click", function() {
    alert("Você está descobrindo o futuro da tecnologia!");
});

// Efeito nos cartões
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        alert("Você selecionou: " + card.querySelector("h3").textContent);
    });
});
