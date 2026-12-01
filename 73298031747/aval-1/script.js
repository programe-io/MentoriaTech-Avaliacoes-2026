const form = document.getElementById("form-gasto");
const descricaoInput = document.getElementById("descricao");
const valorInput = document.getElementById("valor");
const grid = document.getElementById("grid");
const somaEl = document.getElementById("soma");

const gastos = [];

function moeda(n) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function atualizar() {
  grid.innerHTML = "";
  let total = 0;

  gastos.forEach((gasto, i) => {
    total += gasto.valor;

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-topo">
        <span>${gasto.descricao}</span>
        <button class="btn-del" data-i="${i}">X</button>
      </div>
      <strong>${moeda(gasto.valor)}</strong>
    `;
    grid.appendChild(card);
  });

  somaEl.textContent = moeda(total);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const descricao = descricaoInput.value.trim();
  const valor = Number(valorInput.value);
  if (!descricao || valor <= 0) return;

  gastos.push({ descricao, valor });
  atualizar();
  form.reset();
  descricaoInput.focus();
});

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-del");
  if (!btn) return;
  gastos.splice(Number(btn.dataset.i), 1);
  atualizar();
});

atualizar();