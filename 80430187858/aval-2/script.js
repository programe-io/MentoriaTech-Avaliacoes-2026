const botoes = document.querySelectorAll("button");

function botaoClicado(event) {
  console.log("fui clicado");
    const span = event.currentTarget.querySelector("span");
      span.textContent = Number(span.textContent) + 1;
      }

      botoes.forEach(botao => {
        botao.addEventListener("click", botaoClicado);
        });