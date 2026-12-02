const STORAGE_KEY = "estoque_app_v1";

const seedData = {
  produtos: [
    { id: "1", sku: "PRD-001", nome: "Mouse Sem Fio", saldo: 14, minimo: 5 },
    { id: "2", sku: "PRD-002", nome: "Cabo USB-C 2m", saldo: 3, minimo: 6 },
    { id: "3", sku: "PRD-003", nome: "Suporte de Notebook", saldo: 8, minimo: 4 }
  ],
  movimentos: [
    {
      id: "m1",
      produtoId: "2",
      sku: "PRD-002",
      nome: "Cabo USB-C 2m",
      tipo: "SAIDA",
      qtd: 5,
      motivo: "Venda balcão #102",
      data: "2026-12-02 09:15"
    }
  ]
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(seedData);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(seedData);
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function nowFormatted() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function setFeedback(msg, tipo = "") {
  const el = document.getElementById("feedback");
  el.textContent = msg;
  el.className = `feedback ${tipo}`;
}

function render() {
  const selectProd = document.getElementById("mov-produto");
  selectProd.innerHTML = state.produtos
    .map((p) => `<option value="${p.id}">${p.sku} — ${p.nome} (Saldo: ${p.saldo})</option>`)
    .join("");

  const tbodyProd = document.getElementById("tabela-produtos");
  tbodyProd.innerHTML = state.produtos
    .map((p) => {
      const baixo = p.saldo <= p.minimo;
      return `
        <tr>
          <td>${p.sku}</td>
          <td>${p.nome}</td>
          <td><strong>${p.saldo}</strong></td>
          <td>${p.minimo}</td>
          <td><span class="badge ${baixo ? "baixo" : "ok"}">${baixo ? "Abaixo do mínimo" : "Normal"}</span></td>
        </tr>
      `;
    })
    .join("");

  const tbodyMov = document.getElementById("tabela-movimentos");
  tbodyMov.innerHTML = state.movimentos.length
    ? state.movimentos
        .map(
          (m) => `
        <tr>
          <td>${m.data}</td>
          <td>${m.sku}</td>
          <td>${m.nome}</td>
          <td><span class="badge ${m.tipo === "ENTRADA" ? "entrada" : "saida"}">${m.tipo}</span></td>
          <td>${m.qtd}</td>
          <td>${m.motivo}</td>
        </tr>
      `
        )
        .join("")
    : `<tr><td colspan="6">Nenhuma movimentação registrada.</td></tr>`;

  document.getElementById("total-skus").textContent = state.produtos.length;
  document.getElementById("total-unidades").textContent = state.produtos.reduce((acc, p) => acc + p.saldo, 0);
  document.getElementById("total-alertas").textContent = state.produtos.filter((p) => p.saldo <= p.minimo).length;
}

document.getElementById("form-produto").addEventListener("submit", (e) => {
  e.preventDefault();
  const sku = document.getElementById("sku").value.trim().toUpperCase();
  const nome = document.getElementById("nome-produto").value.trim();
  const minimo = Number(document.getElementById("estoque-minimo").value);
  const saldoInicial = Number(document.getElementById("saldo-inicial").value);

  if (state.produtos.some((p) => p.sku === sku)) {
    setFeedback("Já existe um produto com esse SKU.", "erro");
    return;
  }

  const novo = {
    id: crypto.randomUUID(),
    sku,
    nome,
    minimo,
    saldo: saldoInicial
  };

  state.produtos.push(novo);
  if (saldoInicial > 0) {
    state.movimentos.unshift({
      id: crypto.randomUUID(),
      produtoId: novo.id,
      sku: novo.sku,
      nome: novo.nome,
      tipo: "ENTRADA",
      qtd: saldoInicial,
      motivo: "Saldo inicial no cadastro",
      data: nowFormatted()
    });
  }

  saveState();
  render();
  e.target.reset();
  document.getElementById("estoque-minimo").value = "5";
  document.getElementById("saldo-inicial").value = "0";
  setFeedback("Produto cadastrado com sucesso.", "ok");
});

document.getElementById("form-movimento").addEventListener("submit", (e) => {
  e.preventDefault();
  const produtoId = document.getElementById("mov-produto").value;
  const tipo = document.getElementById("mov-tipo").value;
  const qtd = Number(document.getElementById("mov-qtd").value);
  const motivo = document.getElementById("mov-motivo").value.trim();

  const produto = state.produtos.find((p) => p.id === produtoId);
  if (!produto || qtd <= 0) return;

  if (tipo === "SAIDA" && produto.saldo < qtd) {
    setFeedback(`Saldo insuficiente (${produto.saldo} disponível).`, "erro");
    return;
  }

  produto.saldo = tipo === "ENTRADA" ? produto.saldo + qtd : produto.saldo - qtd;

  state.movimentos.unshift({
    id: crypto.randomUUID(),
    produtoId: produto.id,
    sku: produto.sku,
    nome: produto.nome,
    tipo,
    qtd,
    motivo,
    data: nowFormatted()
  });

  saveState();
  render();
  document.getElementById("mov-qtd").value = "1";
  document.getElementById("mov-motivo").value = "";
  setFeedback("Movimentação registrada.", "ok");
});

document.getElementById("btn-reset").addEventListener("click", () => {
  state = structuredClone(seedData);
  saveState();
  render();
  setFeedback("Dados de exemplo restaurados.", "ok");
});

render();