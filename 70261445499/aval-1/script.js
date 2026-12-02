const form = document.getElementById("form-palpite");
const input = document.getElementById("input-palpite");
const mensagem = document.getElementById("mensagem");
const tentativasEl = document.getElementById("tentativas");
const btnReiniciar = document.getElementById("btn-reiniciar");

let numeroSecreto = gerarNumero();
let tentativas = 0;

function gerarNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

function atualizarTentativas() {
  tentativasEl.textContent = `Tentativas: ${tentativas}`;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const palpite = Number(input.value);
  if (palpite < 1 || palpite > 100) return;

  tentativas += 1;
  atualizarTentativas();

  if (palpite === numeroSecreto) {
    mensagem.textContent = `Acertou! O número era ${numeroSecreto}.`;
    input.disabled = true;
    form.querySelector("button").disabled = true;
    btnReiniciar.classList.remove("oculto");
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "Muito baixo! Tente um número maior.";
  } else {
    mensagem.textContent = "Muito alto! Tente um número menor.";
  }

  input.value = "";
  input.focus();
});

btnReiniciar.addEventListener("click", () => {
  numeroSecreto = gerarNumero();
  tentativas = 0;
  atualizarTentativas();
  mensagem.textContent = "";
  input.disabled = false;
  form.querySelector("button").disabled = false;
  btnReiniciar.classList.add("oculto");
  input.focus();
});
