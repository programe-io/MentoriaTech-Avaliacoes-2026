
const botao = document.getElementById("meuBotao");

const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    mensagem.textContent = "Parabéns! JavaScript funcionando!";

    botao.textContent = "Clicado!";

});
