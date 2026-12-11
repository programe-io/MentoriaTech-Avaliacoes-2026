
function mostrarMensagem() {
    alert("Bem-vindo ao Mundo dos Goleiros! 🧤⚽");
}

// Efeito de destaque nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function() {
        const nome = this.querySelector("h3").textContent;

        alert("Você selecionou o goleiro: " + nome);
    });
});

// Mensagem no console
console.log("Mundo dos Goleiros carregado com sucesso!");
