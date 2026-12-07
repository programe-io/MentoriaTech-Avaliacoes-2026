let botoes = document.querySelectorAll("button");
let mensagem = document.querySelector("#mensagem");
let contador = 0;

function botaoClicado() {
  contador++;
    mensagem.textContent = "Você clicou " + contador + " vezes!";
      console.log("fui clicado");
      }

      botoes.forEach(function(botao) {
        botao.addEventListener("click", botaoClicado);
        }); 