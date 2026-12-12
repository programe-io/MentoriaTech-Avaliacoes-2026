const botoes = document.querySelectorAll(".post-acoes button");

botoes.forEach(botao => {
  if (botao.textContent.includes("Curtir")) {
    let curtido = false;
    let numeroCurtidas = parseInt(botao.textContent.replace(/\D/g, ""));

    botao.addEventListener("click", () => {
      curtido = !curtido;
      if (curtido) {
        numeroCurtidas++;
        botao.style.color = "#2563eb";
        botao.textContent = `Curtido (${numeroCurtidas})`;
      } else {
        numeroCurtidas--;
        botao.style.color = "#65676b";
        botao.textContent = `Curtir (${numeroCurtidas})`;
      }
    });
  }
});