// Seleciona os elementos da página
const botao = document.getElementById("meuBotao");
const mensagem = document.getElementById("mensagem");

// Contador de cliques
let cliques = 0;

// Adiciona o evento de clique ao botão
botao.addEventListener("click", function () {
  cliques++;

    if (cliques === 1) {
        mensagem.textContent = "Você clicou 1 vez no botão!";
          } else {
              mensagem.textContent = `Você clicou ${cliques} vezes no botão!`;
                }
                });
                