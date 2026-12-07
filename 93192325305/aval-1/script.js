// Mensagem de boas-vindas
alert("Seja bem-vindo ao meu site!");

// Interação com o botão
const botao = document.querySelector("button");

botao.addEventListener("click", function() {
    alert("Parabéns! Você está aprendendo HTML, CSS e JavaScript!");
});

// Mensagem no console
console.log("Meu primeiro projeto web está funcionando!");

// Efeito de interação
botao.addEventListener("mouseover", function() {
    botao.style.transform = "scale(1.05)";
});

botao.addEventListener("mouseout", function() {
    botao.style.transform = "scale(1)";
});