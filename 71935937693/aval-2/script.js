
// BOTÃO DE APRESENTAÇÃO
function mostrarMensagem() {
    alert("🔥 VOCÊ ESTÁ DESAFIANDO O REI DOS GAMES! 🎮 Boa sorte, você vai precisar!");
}

// EFEITO NOS CARDS DOS JOGOS
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", function() {
        const jogo = card.querySelector("h3").textContent;

        alert("🎮 Você escolheu o jogo: " + jogo + "! Prepare-se para jogar!");
    });
});

// MENSAGEM NO CONSOLE
console.log("🔥 GAME MASTER CARREGADO COM SUCESSO!");
console.log("🎮 O MENINO MAIS BRABO DOS GAMES ESTÁ ONLINE!");

// EFEITO DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo ao universo GAME MASTER!");
});
