document.querySelectorAll(".post-actions button:first-child").forEach(function (botao) {
  botao.addEventListener("click", function () {
    botao.textContent = botao.textContent === "Curtir" ? "Curtido" : "Curtir";
  });
});