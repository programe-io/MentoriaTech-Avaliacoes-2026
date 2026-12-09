const btnIncrementar = document.getElementById("btn-incrementar");
const btnResetar = document.getElementById("btn-resetar");
const contadorEl = document.getElementById("contador");
const statusEl = document.getElementById("status");

const form = document.getElementById("form-mensagem");
const inputNome = document.getElementById("nome");
const inputRecado = document.getElementById("recado");
const saidaMensagem = document.getElementById("saida-mensagem");

let total = 0;

function atualizarContador() {
  contadorEl.textContent = total;
  statusEl.textContent =
    total > 0 ? `Interações registradas: ${total}` : "Pronto para interagir";
}

btnIncrementar.addEventListener("click", () => {
  total += 1;
  atualizarContador();
});

btnResetar.addEventListener("click", () => {
  total = 0;
  atualizarContador();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const recado = inputRecado.value.trim() || "Sem recado adicional.";

  saidaMensagem.textContent = `Enviado por ${nome}: "${recado}"`;
  saidaMensagem.classList.add("visivel");

  form.reset();
});