
// BOTÃO CONHEÇA O ESPORTE
function mostrarMensagem() {
    alert("🏈 BEM-VINDO AO MUNDO NFL! Prepare-se para conhecer a emoção do futebol americano!");
}

// BOTÃO DO DESAFIO
function desafio() {
    let resposta = confirm("🔥 Você está preparado para entrar em campo?");

    if (resposta) {
        alert("🏆 PARABÉNS! Você está pronto para jogar futebol americano!");
    } else {
        alert("😂 Não desista! Os grandes campeões nunca fogem do desafio!");
    }
}

// INTERAÇÃO COM OS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", function() {
        let nome = card.querySelector("h3").textContent;

        alert("🏈 Você selecionou: " + nome);
    });
});

// MENSAGEM DE CARREGAMENTO
window.addEventListener("load", function() {
    console.log("🏈 MUNDO NFL CARREGADO COM SUCESSO!");
    console.log("🔥 FORÇA, RAÇA E VITÓRIA!");
});
