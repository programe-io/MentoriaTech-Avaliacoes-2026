const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {
    mensagem.textContent =
        "Parabéns! Você interagiu com nosso projeto. Seja bem-vindo!";

    botao.textContent = "Obrigado!";
});