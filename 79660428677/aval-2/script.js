
document.addEventListener("DOMContentLoaded", function() {

  const botao = document.getElementById("btnMensagem");
  const resultado = document.getElementById("resultado");

  botao.addEventListener("click", function() {
    resultado.textContent =
      "🚀 O futuro está em suas mãos! Continue explorando.";

    botao.textContent = "MENSAGEM EXIBIDA";
  });

});
