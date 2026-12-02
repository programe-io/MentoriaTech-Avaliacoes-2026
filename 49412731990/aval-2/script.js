const btnAcao = document.getElementById("btn-acao");
const statusMsg = document.getElementById("status-msg");
const contadorEl = document.getElementById("contador");

let cliques = 0;

const mensagens = [
  "Interação ativa! Tudo funcionando corretamente.",
  "Você testou o botão novamente. Continue ajustando o projeto!",
  "Pronto para revisar e publicar no GitHub Pages."
];

if (btnAcao && statusMsg && contadorEl) {
  btnAcao.addEventListener("click", () => {
    cliques += 1;
    contadorEl.textContent = String(cliques);
    statusMsg.textContent = mensagens[(cliques - 1) % mensagens.length];
  });
}