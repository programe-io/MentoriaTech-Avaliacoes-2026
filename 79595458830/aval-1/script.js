
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Portfólio carregado com sucesso!");
});

// Botão de apresentação
function apresentar() {
    alert("Olá! Seja bem-vindo(a) ao meu portfólio!");
}

// Efeito nos cartões
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function() {
        console.log("Você clicou em um cartão!");
    });
});
