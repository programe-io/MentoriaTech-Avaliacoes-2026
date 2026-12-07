
function curtir(botao) {
  const contador = botao.querySelector("b");
    let total = Number(contador.textContent);

      total++;

        contador.textContent = total;
          botao.firstChild.textContent = "❤️ Curtido ";
          }
          