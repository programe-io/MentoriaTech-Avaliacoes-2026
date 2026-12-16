
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
});

// Botão de voltar ao início
const botaoInicio = document.createElement("button");

botaoInicio.textContent = "Voltar ao início";
botaoInicio.classList.add("botao");

botaoInicio.style.position = "fixed";
botaoInicio.style.bottom = "20px";
botaoInicio.style.right = "20px";
botaoInicio.style.border = "none";
botaoInicio.style.cursor = "pointer";

document.body.appendChild(botaoInicio);

botaoInicio.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Interação com os botões Leia mais
const botoes = document.querySelectorAll(".botao");

botoes.forEach(function(botao, index) {
    if (botao !== botaoInicio) {
        botao.addEventListener("click", function(event) {
            event.preventDefault();

            alert("Você selecionou a publicação " + (index + 1));
        });
    }
});

// Mensagem no console
console.log("JavaScript carregado com sucesso!");
