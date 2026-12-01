
const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {
    mensagem.textContent = "✨ Obrigado pela visita! Continue explorando e criando!";
    botao.textContent = "Obrigado!";
});
