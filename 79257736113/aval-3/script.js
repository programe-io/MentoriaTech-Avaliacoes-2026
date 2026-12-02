let numeroSecreto = gerarNumero();
let tentativas = 0;

const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btnChutar");
const btnReiniciar = document.getElementById("btnReiniciar");
const dicaEl = document.getElementById("dica");
const tentativasEl = document.getElementById("tentativas");

function gerarNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

function verificarPalpite() {
  const palpite = Number(inputPalpite.value);

  if (!palpite || palpite < 1 || palpite > 100) {
    dicaEl.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  tentativas++;
  tentativasEl.textContent = `Tentativas: ${tentativas}`;

  if (palpite === numeroSecreto) {
    dicaEl.textContent = `Acertou! O número era ${numeroSecreto}.`;
    encerrarJogo();
  } else if (palpite < numeroSecreto) {
    dicaEl.textContent = "O número secreto é MAIOR.";
  } else {
    dicaEl.textContent = "O número secreto é MENOR.";
  }

  inputPalpite.value = "";
  inputPalpite.focus();
}

function encerrarJogo() {
  inputPalpite.disabled = true;
  btnChutar.disabled = true;
  btnReiniciar.classList.remove("oculto");
}

function reiniciarJogo() {
  numeroSecreto = gerarNumero();
  tentativas = 0;
  inputPalpite.disabled = false;
  btnChutar.disabled = false;
  inputPalpite.value = "";
  dicaEl.textContent = "Faça sua primeira tentativa!";
  tentativasEl.textContent = "Tentativas: 0";
  btnReiniciar.classList.add("oculto");
  inputPalpite.focus();
}

btnChutar.addEventListener("click", verificarPalpite);
btnReiniciar.addEventListener("click", reiniciarJogo);
inputPalpite.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && !btnChutar.disabled) {
    verificarPalpite();
  }
});
