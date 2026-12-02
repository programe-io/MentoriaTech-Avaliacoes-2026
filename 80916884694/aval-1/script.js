const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btn-chutar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensagemEl = document.getElementById("mensagem");
const tentativasEl = document.getElementById("tentativas");

let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;

function gerarNumeroAleatorio() {
  return Math.floor(Math.random() * 100) + 1;
}

function verificarPalpite() {
  const palpite = Number(inputPalpite.value);

  if (!palpite || palpite < 1 || palpite > 100) {
    mensagemEl.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  tentativas += 1;
  tentativasEl.textContent = `Tentativas: ${tentativas}`;

  if (palpite === numeroSecreto) {
    mensagemEl.textContent = `Acertou! O número era ${numeroSecreto}.`;
    finalizarRodada();
  } else if (palpite < numeroSecreto) {
    mensagemEl.textContent = "Muito baixo! Tente um número maior.";
  } else {
    mensagemEl.textContent = "Muito alto! Tente um número menor.";
  }

  inputPalpite.value = "";
  inputPalpite.focus();
}

function finalizarRodada() {
  inputPalpite.disabled = true;
  btnChutar.disabled = true;
  btnReiniciar.classList.remove("escondido");
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  tentativas = 0;
  inputPalpite.disabled = false;
  btnChutar.disabled = false;
  inputPalpite.value = "";
  mensagemEl.textContent = "";
  tentativasEl.textContent = "Tentativas: 0";
  btnReiniciar.classList.add("escondido");
  inputPalpite.focus();
}

btnChutar.addEventListener("click", verificarPalpite);
btnReiniciar.addEventListener("click", reiniciarJogo);
inputPalpite.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && !btnChutar.disabled) {
    verificarPalpite();
  }
});
