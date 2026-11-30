
// BOTÃO ENTRAR NO JOGO
function mostrarMensagem() {
    alert("⚽ BEM-VINDO AO FUTEBOL TOTAL! A paixão pelo futebol começa aqui! 🏆");
}

// BOTÃO ACEITAR DESAFIO
function desafio() {
    let resposta = confirm("🔥 Você entende mesmo de futebol? Quer testar seus conhecimentos?");

    if (resposta) {
        alert("🏆 PARABÉNS! Você aceitou o desafio! Vamos jogar!");
    } else {
        alert("😂 Não desista! O futebol é para todos!");
    }
}

// INTERAÇÃO COM OS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", function() {
        let nome = card.querySelector("h3").textContent;

        alert("⚽ Você selecionou: " + nome + "!");
    });
});

// MENSAGEM NO CONSOLE
window.addEventListener("load", function() {
    console.log("⚽ FUTEBOL TOTAL CARREGADO COM SUCESSO!");
    console.log("🏆 A PAIXÃO PELO FUTEBOL NUNCA ACABA!");
});
