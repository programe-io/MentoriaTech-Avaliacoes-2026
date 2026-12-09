const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

let cliques = 0;

botao.addEventListener("click", () => {
  cliques += 1;
    mensagem.textContent = `Você clicou ${cliques} vez(es)!`;
    });
    