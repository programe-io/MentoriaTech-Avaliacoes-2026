const STORAGE_KEY = "estoque_app_v1";

const DEMO_ITEMS = [
  { id: crypto.randomUUID(), nome: "Mouse Sem Fio", categoria: "Eletrônicos", quantidade: 18, minimo: 5, preco: 89.9 },
  { id: crypto.randomUUID(), nome: "Resma Papel A4", categoria: "Escritório", quantidade: 4, minimo: 10, preco: 26.5 },
  { id: crypto.randomUUID(), nome: "Cabo HDMI 2m", categoria: "Eletrônicos", quantidade: 0, minimo: 3, preco: 34.0 },
  { id: crypto.randomUUID(), nome: "Etiqueta Térmica", categoria: "Insumos", quantidade: 25, minimo: 8, preco: 19.9 }
];

let items = loadItems();

// Elementos DOM
const productForm = document.getElementById("productForm");
const productIdInput = document.getElementById("productId");
const nomeInput = document.getElementById("nome");
const categoriaInput = document.getElementById("categoria");
const quantidadeInput = document.getElementById("quantidade");
const minimoInput = document.getElementById("minimo");
const precoInput = document.getElementById("preco");
const formTitle = document.getElementById("formTitle");
const btnSubmit = document.getElementById("btnSubmit");
const btnCancel = document.getElementById("btnCancel");
const btnResetDemo = document.getElementById("btnResetDemo");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");

const inventoryBody = document.getElementById("inventoryBody");
const emptyState = document.getElementById("emptyState");

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_ITEMS));
      return [...DEMO_ITEMS];
    }
    return JSON.parse(raw);
  } catch {
    return [...DEMO_ITEMS];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function formatBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getStatus(item) {
  if (item.quantidade <= 0) return { code: "OUT", label: "Zerado", cls: "badge-out" };
  if (item.quantidade <= item.minimo) return { code: "LOW", label: "Estoque baixo", cls: "badge-low" };
  return { code: "OK", label: "Normal", cls: "badge-ok" };
}

function updateSummary() {
  const totalProdutos = items.length;
  const totalUnidades = items.reduce((acc, item) => acc + Number(item.quantidade), 0);
  const valorTotal = items.reduce((acc, item) => acc + Number(item.quantidade) * Number(item.preco), 0);
  const alertaEstoque = items.filter((item) => getStatus(item).code !== "OK").length;

  document.getElementById("totalProdutos").textContent = totalProdutos;
  document.getElementById("totalUnidades").textContent = totalUnidades;
  document.getElementById("valorTotal").textContent = formatBRL(valorTotal);
  document.getElementById("alertaEstoque").textContent = alertaEstoque;
}

function getFilteredItems() {
  const term = searchInput.value.trim().toLowerCase();
  const cat = filterCategory.value;
  const st = filterStatus.value;

  return items.filter((item) => {
    const matchesName = item.nome.toLowerCase().includes(term);
    const matchesCat = cat === "ALL" || item.categoria === cat;
    const matchesStatus = st === "ALL" || getStatus(item).code === st;
    return matchesName && matchesCat && matchesStatus;
  });
}

function render() {
  updateSummary();
  const filtered = getFilteredItems();
  inventoryBody.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  for (const item of filtered) {
    const status = getStatus(item);
    const subtotal = item.quantidade * item.preco;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${escapeHtml(item.nome)}</strong><br><small style="color:#64748b">Mín.: ${item.minimo}</small></td>
      <td>${escapeHtml(item.categoria)}</td>
      <td>
        <div class="qty-controls">
          <button type="button" class="btn btn-secondary btn-sm" onclick="adjustQty('${item.id}', -1)" title="Diminuir">-</button>
          <span class="qty-val">${item.quantidade}</span>
          <button type="button" class="btn btn-secondary btn-sm" onclick="adjustQty('${item.id}', 1)" title="Aumentar">+</button>
        </div>
      </td>
      <td>${formatBRL(item.preco)}</td>
      <td><strong>${formatBRL(subtotal)}</strong></td>
      <td><span class="badge ${status.cls}">${status.label}</span></td>
      <td>
        <div class="actions-cell">
          <button type="button" class="btn btn-secondary btn-sm" onclick="editItem('${item.id}')">Editar</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteItem('${item.id}')">Excluir</button>
        </div>
      </td>
    `;
    inventoryBody.appendChild(tr);
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function resetForm() {
  productIdInput.value = "";
  productForm.reset();
  quantidadeInput.value = 0;
  minimoInput.value = 5;
  formTitle.textContent = "Novo Produto";
  btnSubmit.textContent = "Salvar";
  btnCancel.style.display = "none";
}

window.adjustQty = function (id, delta) {
  const item = items.find((i) => i.id === id);
  if (!item) return;
  item.quantidade = Math.max(0, Number(item.quantidade) + delta);
  saveItems();
  render();
};

window.editItem = function (id) {
  const item = items.find((i) => i.id === id);
  if (!item) return;

  productIdInput.value = item.id;
  nomeInput.value = item.nome;
  categoriaInput.value = item.categoria;
  quantidadeInput.value = item.quantidade;
  minimoInput.value = item.minimo;
  precoInput.value = item.preco;

  formTitle.textContent = "Editar Produto";
  btnSubmit.textContent = "Atualizar";
  btnCancel.style.display = "inline-flex";
  nomeInput.focus();
};

window.deleteItem = function (id) {
  const item = items.find((i) => i.id === id);
  if (!item) return;
  if (!confirm(`Remover "${item.nome}" do estoque?`)) return;

  items = items.filter((i) => i.id !== id);
  if (productIdInput.value === id) resetForm();
  saveItems();
  render();
};

productForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const payload = {
    nome: nomeInput.value.trim(),
    categoria: categoriaInput.value,
    quantidade: Math.max(0, parseInt(quantidadeInput.value, 10) || 0),
    minimo: Math.max(0, parseInt(minimoInput.value, 10) || 0),
    preco: Math.max(0, parseFloat(precoInput.value) || 0)
  };

  if (!payload.nome) return;

  const existingId = productIdInput.value;
  if (existingId) {
    items = items.map((item) => (item.id === existingId ? { ...item, ...payload } : item));
  } else {
    items.unshift({ id: crypto.randomUUID(), ...payload });
  }

  saveItems();
  resetForm();
  render();
});

btnCancel.addEventListener("click", resetForm);

btnResetDemo.addEventListener("click", () => {
  if (!confirm("Substituir os dados atuais pelos itens de exemplo?")) return;
  items = DEMO_ITEMS.map((d) => ({ ...d, id: crypto.randomUUID() }));
  saveItems();
  resetForm();
  render();
});

searchInput.addEventListener("input", render);
filterCategory.addEventListener("change", render);
filterStatus.addEventListener("change", render);

render();