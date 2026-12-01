nconst botoes = document.querySelectorAll(".btn-curtir");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const contador = botao.querySelector("span");
    let numero = Number(contador.textContent);

    if (botao.classList.contains("curtido")) {
      numero--;
      botao.classList.remove("curtido");
    } else {
      numero++;
      botao.classList.add("curtido");
    }

    contador.textContent = numero;
  });
});