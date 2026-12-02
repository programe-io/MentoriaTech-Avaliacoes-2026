let numeroSecreto = gerarNumero();
let tentativas = 0;

const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btn-chutar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const mensagem = document.getElementById("mensagem");
const textoTentativas = document.getElementById("tentativas");

function gerarNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

function verificarPalpite() {
  const palpite = Number(inputPalpite.value);

  if (!palpite || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  tentativas++;
  textoTentativas.textContent = `Tentativas: ${tentativas}`;

  if (palpite === numeroSecreto) {
    mensagem.textContent = `Acertou! O número era ${numeroSecreto}.`;
    btnChutar.disabled = true;
    inputPalpite.disabled = true;
    btnReiniciar.classList.remove("hidden");
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "Muito baixo! Tente um número maior.";
  } else {
    mensagem.textContent = "Muito alto! Tente um número menor.";
  }

  inputPalpite.value = "";
  inputPalpite.focus();
}

function reiniciarJogo() {
  numeroSecreto = gerarNumero();
  tentativas = 0;
  textoTentativas.textContent = "Tentativas: 0";
  mensagem.textContent = "";
  inputPalpite.value = "";
  inputPalpite.disabled = false;
  btnChutar.disabled = false;
  btnReiniciar.classList.add("hidden");
  inputPalpite.focus();
}

btnChutar.addEventListener("click", verificarPalpite);
btnReiniciar.addEventListener("click", reiniciarJogo);
inputPalpite.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    verificarPalpite();
  }
});
