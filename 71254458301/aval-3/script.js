const form = document.getElementById("form-anamnese");
const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const queixaInput = document.getElementById("queixa");
const obsInput = document.getElementById("observacoes");
const lista = document.getElementById("lista-fichas");

let fichas = [];

function render() {
  lista.innerHTML = "";

  fichas.forEach((ficha, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="ficha-info">
        <strong>${ficha.nome}</strong> (${ficha.idade} anos)
        <p><strong>Queixa:</strong> ${ficha.queixa}</p>
        ${ficha.observacoes ? `<p><strong>Observações:</strong> ${ficha.observacoes}</p>` : ""}
      </div>
      <button class="btn-remover" data-index="${index}">X</button>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = nomeInput.value.trim();
  const idade = Number(idadeInput.value);
  const queixa = queixaInput.value.trim();
  const observacoes = obsInput.value.trim();

  if (!nome || idade < 0 || !queixa) return;

  fichas.push({ nome, idade, queixa, observacoes });
  render();
  form.reset();
  nomeInput.focus();
});

lista.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-remover");
  if (!btn) return;
  fichas.splice(Number(btn.dataset.index), 1);
  render();
});

render();