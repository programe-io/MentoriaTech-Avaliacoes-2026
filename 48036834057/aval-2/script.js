
// Mensagem ao clicar no botão
function mensagem() {
    alert("Olá! Seja bem-vindo ao meu site! 🚀");
}

// Efeito de boas-vindas ao carregar a página
window.addEventListener("load", function() {
    console.log("Site carregado com sucesso!");
});

// Animação nos links do menu
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você clicou em: " + link.textContent);
    });
});

// Efeito no botão
const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("mouseover", function() {
        botao.style.transform = "scale(1.05)";
    });

    botao.addEventListener("mouseout", function() {
        botao.style.transform = "scale(1)";
    });
}
