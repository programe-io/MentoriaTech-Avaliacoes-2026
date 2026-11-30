
// BOTÃO PRINCIPAL
function mostrarMensagem() {
    alert("🔥 Bem-vindo ao Mundo dos Rebaixados! 🚗 Baixos é estilo!");
}

// MENSAGEM NO CONSOLE
console.log("Mundo dos Rebaixados carregado com sucesso!");

// EFEITO NOS CARDS
const carros = document.querySelectorAll(".card");

carros.forEach((carro) => {
    carro.addEventListener("click", function() {
        const nome = carro.querySelector("h3").textContent;

        alert("Você escolheu: " + nome + " 🚗🔥");
    });
});

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Seja bem-vindo ao nosso site!");
});
