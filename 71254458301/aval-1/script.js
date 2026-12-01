const form = document.getElementById("form-item");
const nomeInput = document.getElementById("nome");
const qtdInput = document.getElementById("qtd");
const precoInput = document.getElementById("preco");
const lista = document.getElementById("lista");
const totalGeralEl = document.getElementById("total-geral");

let itens = [];

function formatar(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function render() {
  lista.innerHTML = "";
  let totalGeral = 0;

  itens.forEach((item, index) => {
    const subtotal = item.qtd * item.preco;
    totalGeral += subtotal;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.qtd}</td>
      <td>${formatar(item.preco)}</td>
      <td>${formatar(subtotal)}</td>
      <td><button class="btn-remover" data-index="${index}">X</button></td>
    `;
    lista.appendChild(tr);
  });

  totalGeralEl.textContent = formatar(totalGeral);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = nomeInput.value.trim();
  const qtd = Number(qtdInput.value);
  const preco = Number(precoInput.value);

  if (!nome || qtd < 0 || preco < 0) return;

  itens.push({ nome, qtd, preco });
  render();
  form.reset();
  nomeInput.focus();
});

lista.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-remover");
  if (!btn) return;
  itens.splice(Number(btn.dataset.index), 1);
  render();
});

render();