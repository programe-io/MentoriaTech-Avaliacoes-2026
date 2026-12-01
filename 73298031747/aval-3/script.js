const form = document.getElementById("form-compra");
const itemInput = document.getElementById("item");
const precoInput = document.getElementById("preco");
const lista = document.getElementById("lista-compras");
const totalEl = document.getElementById("total");

let compras = [];

function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function render() {
  lista.innerHTML = "";
  let soma = 0;

  compras.forEach((compra, index) => {
    soma += compra.preco;

    const li = document.createElement("li");
    li.innerHTML = `
      <span class="item-nome ${compra.comprado ? "comprado" : ""}" data-index="${index}">${compra.item}</span>
      <span>${moeda(compra.preco)}</span>
      <button class="btn-remover" data-index="${index}">X</button>
    `;
    lista.appendChild(li);
  });

  totalEl.textContent = moeda(soma);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const item = itemInput.value.trim();
  const preco = Number(precoInput.value);
  if (!item || preco < 0) return;

  compras.push({ item, preco, comprado: false });
  render();
  form.reset();
  itemInput.focus();
});

lista.addEventListener("click", (e) => {
  const nome = e.target.closest(".item-nome");
  if (nome) {
    const idx = Number(nome.dataset.index);
    compras[idx].comprado = !compras[idx].comprado;
    render();
    return;
  }

  const btn = e.target.closest(".btn-remover");
  if (btn) {
    const idx = Number(btn.dataset.index);
    compras.splice(idx, 1);
    render();
  }
});

render();