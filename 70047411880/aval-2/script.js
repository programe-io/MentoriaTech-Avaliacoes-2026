const STORAGE_KEYS = {
  products: 'estoque_produtos_v1',
  history: 'estoque_historico_v1'
};

const DEMO_PRODUCTS = [
  { id: '1', sku: 'PER-001', name: 'Mouse Sem Fio', category: 'Periféricos', price: 89.9, qty: 18, minQty: 6 },
  { id: '2', sku: 'PER-002', name: 'Teclado Mecânico ABNT2', category: 'Periféricos', price: 259.0, qty: 4, minQty: 5 },
  { id: '3', sku: 'ELE-003', name: 'Monitor Full HD 24"', category: 'Eletrônicos', price: 799.0, qty: 7, minQty: 3 },
  { id: '4', sku: 'CAB-004', name: 'Cabo HDMI 2.0 (2m)', category: 'Cabos', price: 34.5, qty: 0, minQty: 8 },
  { id: '5', sku: 'ESC-005', name: 'Suporte para Notebook', category: 'Escritório', price: 119.0, qty: 12, minQty: 4 }
];

let products = loadFromStorage(STORAGE_KEYS.products, DEMO_PRODUCTS);
let history = loadFromStorage(STORAGE_KEYS.history, []);

const els = {
  body: document.getElementById('stock-body'),
  empty: document.getElementById('empty-state'),
  historyList: document.getElementById('history-list'),
  search: document.getElementById('search-input'),
  category: document.getElementById('category-filter'),
  status: document.getElementById('status-filter'),
  kpiProducts: document.getElementById('kpi-products'),
  kpiUnits: document.getElementById('kpi-units'),
  kpiValue: document.getElementById('kpi-value'),
  kpiAlerts: document.getElementById('kpi-alerts'),
  productModal: document.getElementById('product-modal'),
  productForm: document.getElementById('product-form'),
  productError: document.getElementById('product-error'),
  moveModal: document.getElementById('move-modal'),
  moveForm: document.getElementById('move-form'),
  moveError: document.getElementById('move-error'),
  toast: document.getElementById('toast')
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
}

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function escapeHtml(text) {
  const span = document.createElement('span');
  span.textContent = text;
  return span.innerHTML;
}

function getStatus(item) {
  if (item.qty <= 0) return { code: 'out', label: 'Esgotado', badgeClass: 'badge--out' };
  if (item.qty <= item.minQty) return { code: 'low', label: 'Estoque baixo', badgeClass: 'badge--low' };
  return { code: 'ok', label: 'Normal', badgeClass: 'badge--ok' };
}

function pushHistory(sku, name, action, amount, note = '') {
  history.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    date: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
    sku,
    name,
    action, // 'in' | 'out' | 'create' | 'edit' | 'delete'
    amount,
    note
  });
  if (history.length > 60) history.length = 60;
}

let toastTimeout;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => els.toast.classList.add('hidden'), 2800);
}

function render() {
  renderKpis();
  renderTable();
  renderHistory();
}

function renderKpis() {
  const units = products.reduce((sum, p) => sum + p.qty, 0);
  const totalValue = products.reduce((sum, p) => sum + p.qty * p.price, 0);
  const alerts = products.filter((p) => p.qty <= p.minQty).length;

  els.kpiProducts.textContent = products.length;
  els.kpiUnits.textContent = units;
  els.kpiValue.textContent = formatBRL(totalValue);
  els.kpiAlerts.textContent = alerts;
}

function renderTable() {
  const term = els.search.value.trim().toLowerCase();
  const cat = els.category.value;
  const st = els.status.value;

  const filtered = products.filter((p) => {
    const matchText = !term || p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term);
    const matchCat = cat === 'all' || p.category === cat;
    const matchStatus = st === 'all' || getStatus(p).code === st;
    return matchText && matchCat && matchStatus;
  });

  els.body.innerHTML = '';
  els.empty.classList.toggle('hidden', filtered.length > 0);

  for (const item of filtered) {
    const status = getStatus(item);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="sku">${escapeHtml(item.sku)}</span></td>
      <td><strong>${escapeHtml(item.name)}</strong></td>
      <td>${escapeHtml(item.category)}</td>
      <td>${formatBRL(item.price)}</td>
      <td>
        <div class="stepper">
          <button type="button" data-step="${item.id}" data-delta="-1" title="Diminuir 1">-</button>
          <span><strong>${item.qty}</strong></span>
          <button type="button" data-step="${item.id}" data-delta="1" title="Aumentar 1">+</button>
        </div>
      </td>
      <td>${item.minQty}</td>
      <td><span class="badge ${status.badgeClass}">${status.label}</span></td>
      <td class="col-actions">
        <div class="row-actions">
          <button type="button" class="btn btn-outline btn-sm" data-move="${item.id}">Movimentar</button>
          <button type="button" class="btn btn-outline btn-sm" data-edit="${item.id}">Editar</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete="${item.id}">Excluir</button>
        </div>
      </td>
    `;
    els.body.appendChild(tr);
  }
}

function renderHistory() {
  els.historyList.innerHTML = '';

  if (history.length === 0) {
    const li = document.createElement('li');
    li.innerHTML = '<span class="history-date">Nenhuma movimentação registrada.</span>';
    els.historyList.appendChild(li);
    return;
  }

  for (const h of history) {
    const li = document.createElement('li');
    let text = '';

    if (h.action === 'in') {
      text = `<span class="delta-in">+${h.amount}</span> em <strong>${escapeHtml(h.name)}</strong>`;
    } else if (h.action === 'out') {
      text = `<span class="delta-out">-${h.amount}</span> em <strong>${escapeHtml(h.name)}</strong>`;
    } else if (h.action === 'create') {
      text = `Cadastro de <strong>${escapeHtml(h.name)}</strong> (${h.amount} un.)`;
    } else if (h.action === 'edit') {
      text = `Edição de <strong>${escapeHtml(h.name)}</strong>`;
    } else if (h.action === 'delete') {
      text = `Exclusão de <strong>${escapeHtml(h.name)}</strong>`;
    }

    const note = h.note ? ` — <em>${escapeHtml(h.note)}</em>` : '';
    li.innerHTML = `
      <div><span class="sku">${escapeHtml(h.sku)}</span> ${text}${note}</div>
      <span class="history-date">${escapeHtml(h.date)}</span>
    `;
    els.historyList.appendChild(li);
  }
}

// Modais
function openModal(modal) {
  modal.classList.remove('hidden');
}

function closeModal(modal) {
  modal.classList.add('hidden');
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.close);
    if (target) closeModal(target);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(els.productModal);
    closeModal(els.moveModal);
  }
});

// Novo / Editar Produto
document.getElementById('btn-new').addEventListener('click', () => {
  els.productForm.reset();
  document.getElementById('prod-id').value = '';
  document.getElementById('prod-min').value = '5';
  document.getElementById('product-modal-title').textContent = 'Novo Produto';
  els.productError.classList.add('hidden');
  openModal(els.productModal);
  document.getElementById('prod-sku').focus();
});

function startEdit(id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  document.getElementById('prod-id').value = item.id;
  document.getElementById('prod-sku').value = item.sku;
  document.getElementById('prod-name').value = item.name;
  document.getElementById('prod-category').value = item.category;
  document.getElementById('prod-price').value = item.price;
  document.getElementById('prod-qty').value = item.qty;
  document.getElementById('prod-min').value = item.minQty;
  document.getElementById('product-modal-title').textContent = 'Editar Produto';
  els.productError.classList.add('hidden');
  openModal(els.productModal);
}

els.productForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = document.getElementById('prod-id').value;
  const sku = document.getElementById('prod-sku').value.trim().toUpperCase();
  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-category').value;
  const price = Number(document.getElementById('prod-price').value);
  const qty = Number(document.getElementById('prod-qty').value);
  const minQty = Number(document.getElementById('prod-min').value);

  if (
    !sku ||
    !name ||
    Number.isNaN(price) ||
    price < 0 ||
    !Number.isInteger(qty) ||
    qty < 0 ||
    !Number.isInteger(minQty) ||
    minQty < 0
  ) {
    els.productError.textContent = 'Preencha todos os campos com valores válidos.';
    els.productError.classList.remove('hidden');
    return;
  }

  const duplicateSku = products.some((p) => p.sku === sku && p.id !== id);
  if (duplicateSku) {
    els.productError.textContent = `O SKU "${sku}" já está em uso por outro produto.`;
    els.productError.classList.remove('hidden');
    return;
  }

  if (id) {
    const idx = products.findIndex((p) => p.id === id);
    products[idx] = { id, sku, name, category, price, qty, minQty };
    pushHistory(sku, name, 'edit', qty);
    showToast('Produto atualizado.');
  } else {
    const newItem = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      sku,
      name,
      category,
      price,
      qty,
      minQty
    };
    products.unshift(newItem);
    pushHistory(sku, name, 'create', qty);
    showToast('Produto cadastrado.');
  }

  saveState();
  render();
  closeModal(els.productModal);
});

// Movimentação em Modal
function startMove(id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  els.moveForm.reset();
  document.getElementById('move-id').value = item.id;
  document.getElementById('move-qty').value = '1';
  document.getElementById('move-info').textContent =
    `${item.sku} — ${item.name} (Atual: ${item.qty} un.)`;
  els.moveError.classList.add('hidden');
  openModal(els.moveModal);
  document.getElementById('move-qty').focus();
}

els.moveForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const id = document.getElementById('move-id').value;
  const type = document.getElementById('move-type').value;
  const amount = Number(document.getElementById('move-qty').value);
  const note = document.getElementById('move-note').value.trim();

  const item = products.find((p) => p.id === id);
  if (!item) return;

  if (!Number.isInteger(amount) || amount <= 0) {
    els.moveError.textContent = 'Informe uma quantidade inteira maior que zero.';
    els.moveError.classList.remove('hidden');
    return;
  }

  if (type === 'out' && amount > item.qty) {
    els.moveError.textContent = `Saída maior que o saldo disponível (${item.qty} un.).`;
    els.moveError.classList.remove('hidden');
    return;
  }

  item.qty = type === 'in' ? item.qty + amount : item.qty - amount;
  pushHistory(item.sku, item.name, type, amount, note);
  saveState();
  render();
  closeModal(els.moveModal);
  showToast('Movimentação registrada.');
});

// Ações na tabela
els.body.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.step) {
    const item = products.find((p) => p.id === btn.dataset.step);
    const delta = Number(btn.dataset.delta);
    if (!item) return;

    if (item.qty + delta < 0) {
      showToast('A quantidade não pode ser negativa.');
      return;
    }

    item.qty += delta;
    pushHistory(item.sku, item.name, delta > 0 ? 'in' : 'out', 1, 'Ajuste rápido');
    saveState();
    render();
  } else if (btn.dataset.move) {
    startMove(btn.dataset.move);
  } else if (btn.dataset.edit) {
    startEdit(btn.dataset.edit);
  } else if (btn.dataset.delete) {
    const item = products.find((p) => p.id === btn.dataset.delete);
    if (!item) return;
    if (!confirm(`Excluir "${item.name}" (${item.sku})?`)) return;

    products = products.filter((p) => p.id !== item.id);
    pushHistory(item.sku, item.name, 'delete', 0);
    saveState();
    render();
    showToast('Produto excluído.');
  }
});

// Filtros e utilitários
els.search.addEventListener('input', renderTable);
els.category.addEventListener('change', renderTable);
els.status.addEventListener('change', renderTable);

document.getElementById('btn-clear-filters').addEventListener('click', () => {
  els.search.value = '';
  els.category.value = 'all';
  els.status.value = 'all';
  renderTable();
});

document.getElementById('kpi-alert-card').addEventListener('click', () => {
  els.status.value = 'low';
  renderTable();
});

document.getElementById('btn-clear-history').addEventListener('click', () => {
  history = [];
  saveState();
  renderHistory();
  showToast('Histórico limpo.');
});

document.getElementById('btn-demo').addEventListener('click', () => {
  if (!confirm('Restaurar os itens iniciais e limpar alterações atuais?')) return;
  products = structuredClone(DEMO_PRODUCTS);
  history = [];
  saveState();
  render();
  showToast('Dados de demonstração restaurados.');
});

document.getElementById('btn-export').addEventListener('click', () => {
  const headers = ['SKU', 'Produto', 'Categoria', 'Preco Unitario', 'Quantidade', 'Estoque Minimo', 'Valor Total'];
  const rows = products.map((p) => [
    p.sku,
    `"${p.name.replace(/"/g, '""')}"`,
    `"${p.category.replace(/"/g, '""')}"`,
    p.price.toFixed(2).replace('.', ','),
    p.qty,
    p.minQty,
    (p.price * p.qty).toFixed(2).replace('.', ',')
  ]);

  const csv = '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `estoque_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV exportado.');
});

render();