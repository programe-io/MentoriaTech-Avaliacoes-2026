
function mostrarMensagem() {
    alert("🎮 Bem-vindo ao Universo dos Games! Prepare-se para explorar!");
}

// Efeito de boas-vindas no console
console.log("Bem-vindo ao Universo dos Games!");

// Efeito nos cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const titulo = card.querySelector("h3").textContent;
        alert("Você escolheu: " + titulo);
    });
});
