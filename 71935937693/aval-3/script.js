
// BOTÃO DESAFIAR RENAN
function mostrarMensagem() {
    alert("🔥 VOCÊ ESTÁ DESAFIANDO O RENAN FF! 👑 O REI DO CAPA ESTÁ ONLINE!");
}

// BOTÃO ACEITAR DESAFIO
function desafiar() {
    let resposta = confirm("🎮 Você tem coragem de enfrentar o Renan no Free Fire?");

    if (resposta) {
        alert("💀 BOA SORTE! Você vai precisar! RENAN FF É BRABO DEMAIS!");
    } else {
        alert("😂 Ficou com medo do Renan! O REI CONTINUA INVENCÍVEL!");
    }
}

// EFEITO NOS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", function() {
        let habilidade = card.querySelector("h3").textContent;

        alert("🔥 HABILIDADE DO RENAN: " + habilidade);
    });
});

// MENSAGEM NO CONSOLE
console.log("🔥 RENAN FF ESTÁ ONLINE!");
console.log("👑 O REI DO CAPA CHEGOU!");
console.log("🎮 NINGUÉM SEGURA O RENAN!");

window.addEventListener("load", function() {
    console.log("Bem-vindo ao site oficial do Renan FF!");
});
