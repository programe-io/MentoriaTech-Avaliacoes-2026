const STORAGE_PRODUCTS = 'stockflow_products_v1';
const STORAGE_HISTORY = 'stockflow_history_v1';

const INITIAL_PRODUCTS = [
  { id: '1', sku: 'PER-001', name: 'Mouse Sem Fio Ergonômico', category: 'Periféricos', price: 149.90, qty: 24, minQty: 8 },
  { id: '2', sku: 'PER-002', name: 'Teclado Mecânico Switch Brown', category: 'Periféricos', price: 329.00, qty: 4, minQty: 5 },
  { id: '3', sku: 'ELE-010', name: 'Monitor IPS 27" 144Hz', category: 'Eletrônicos', price: 1450.00, qty: 9, minQty: 3 },
  { id: '4', sku: 'CAB-004', name: 'Cabo USB-C Trançado 2m', category: 'Cabos e Acessórios', price: 45.00, qty: 0, minQty: 10 },
  { id: '5', sku: 'ESC-007', name: 'Suporte Articulado para Notebook', category: 'Escritório', price: 189.50, qty: 15, minQty: 5 }
];

let products = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS)) || [...INITIAL_PRODUCTS];
let history = JSON.parse(localStorage.getItem(STORAGE_HISTORY)) || [];

// Formatadores
const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function saveState() {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
  localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function addHistory(sku, productName, type, amount, note = '') {
  const entry = {
    id: Date.now(),
    date: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
    sku,
    productName,
    type, // 'in', 'out', 'create', 'edit', 'delete'
    amount,
    note
  };
  history.unshift(entry);
  if (history.length > 50) history.pop();
}

function getStockStatus(item) {
  if (item.qty === 0) return { code: 'out', label: 'Esgotado', class: 'badge-out' };
  if (item.qty <= item.minQty) return { code: 'low', label: 'Estoque Baixo', class: 'badge-low' };
  return { code: 'ok', label: 'Normal', class: 'badge-ok' };
}

// Renderização Principal
function render() {
  const search = document.getElementById('search-input').value.toLowerCase().trim();
  const catFilter = document.getElementById('filter-category').value;
  const statusFilter = document.getElementById('filter-status').value;

  // KPIs
  const totalSkus = products.length;
  const totalUnits = products.reduce((sum, p) => sum + p.qty, 0);
  const totalValue = products.reduce((sum, p) => sum + (p.qty * p.price), 0);
  const alertsCount = products.filter(p => p.qty <= p.minQty).length;

  document.getElementById('kpi-skus').textContent = totalSkus;
  document.getElementById('kpi-units').textContent = totalUnits;
  document.getElementById('kpi-total-value').textContent = formatBRL(totalValue);
  document.getElementById('kpi-alerts').textContent = alertsCount;

  // Filtragem
  const filtered = products.filter(p => {
    const matchesText = p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
    const matchesCat = catFilter === 'all' || p.category === catFilter;
    const status = getStockStatus(p).code;
    const matchesStatus = statusFilter === 'all' || status === statusFilter;
    return matchesText && matchesCat && matchesStatus;
  });

  const tbody = document.getElementById('product-table-body');
  const emptyState = document.getElementById('empty-state');
  tbody.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    filtered.forEach(item => {
      const status = getStockStatus(item);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span class="sku-tag">${item.sku}</span></td>
        <td><strong>${item.name}</strong></td>
        <td>${item.category}</td>
        <td>${formatBRL(item.price)}</td>
        <td>
          <div class="qty-controls">
            <button class="qty-btn" onclick="quickAdjust('${item.id}', -1)" title="Remover 1">-</button>
            <strong>${item.qty}</strong>
            <button class="qty-btn" onclick="quickAdjust('${item.id}', 1)" title="Adicionar 1">+</button>
          </div>
        </td>
        <td><span class="badge ${status.class}">${status.label}</span></td>
        <td class="text-right">
          <button class="btn btn-outline btn-sm" onclick="openMoveModal('${item.id}')">Movimentar</button>
          <button class="btn btn-outline btn-sm" onclick="openEditModal('${item.id}')">Editar</button>
          <button class="btn btn-danger-ghost btn-sm" onclick="deleteProduct('${item.id}')">Excluir</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('history-list');
  list.innerHTML = '';

  if (history.length === 0) {
    list.innerHTML = '<li class="history-item"><span class="history-time">Nenhuma movimentação registrada ainda.</span></li>';
    return;
  }

  history.forEach(h => {
    const li = document.createElement('li');
    li.className = 'history-item';

    let actionText = '';
    if (h.type === 'in') actionText = `<span style="color:#166534;font-weight:600">+${h.amount} un.</span> em <strong>${h.productName}</strong>`;
    else if (h.type === 'out') actionText = `<span style="color:#991b1b;font-weight:600">-${h.amount} un.</span> em <strong>${h.productName}</strong>`;
    else if (h.type === 'create') actionText = `Produto cadastrado: <strong>${h.productName}</strong> (${h.amount} un.)`;
    else if (h.type === 'edit') actionText = `Produto editado: <strong>${h.productName}</strong>`;
    else if (h.type === 'delete') actionText = `Produto removido: <strong>${h.productName}</strong>`;

    const noteHtml = h.note ? ` — <em>"${h.note}"</em>` : '';
    li.innerHTML = `
      <div>[${h.sku}] ${actionText}${noteHtml}</div>
      <span class="history-time">${h.date}</span>
    `;
    list.appendChild(li);
  });
}

// Ajuste Rápido (+1 / -1)
window.quickAdjust = function(id, delta) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  if (item.qty + delta < 0) {
    showToast('Estoque não pode ficar negativo.');
    return;
  }
  item.qty += delta;
  addHistory(item.sku, item.name, delta > 0 ? 'in' : 'out', Math.abs(delta), 'Ajuste rápido');
  saveState();
  render();
};

// Modais
function toggleModal(modalId, show) {
  const modal = document.getElementById(modalId);
  modal.classList.toggle('hidden', !show);
}

document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', () => toggleModal(el.dataset.close, false));
});

// Novo Produto
document.getElementById('btn-new-product').addEventListener('click', () => {
  document.getElementById('product-form').reset();
  document.getElementById('prod-id').value = '';
  document.getElementById('modal-product-title').textContent = 'Novo Produto';
  document.getElementById('form-error').classList.add('hidden');
  toggleModal('product-modal', true);
});

// Editar Produto
window.openEditModal = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;

  document.getElementById('prod-id').value = item.id;
  document.getElementById('prod-sku').value = item.sku;
  document.getElementById('prod-name').value = item.name;
  document.getElementById('prod-category').value = item.category;
  document.getElementById('prod-price').value = item.price;
  document.getElementById('prod-qty').value = item.qty;
  document.getElementById('prod-min').value = item.minQty;

  document.getElementById('modal-product-title').textContent = 'Editar Produto';
  document.getElementById('form-error').classList.add('hidden');
  toggleModal('product-modal', true);
};

// Salvar Produto
document.getElementById('product-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('prod-id').value;
  const sku = document.getElementById('prod-sku').value.trim().toUpperCase();
  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-category').value;
  const price = parseFloat(document.getElementById('prod-price').value);
  const qty = parseInt(document.getElementById('prod-qty').value, 10);
  const minQty = parseInt(document.getElementById('prod-min').value, 10);
  const errorEl = document.getElementById('form-error');

  // Validar SKU único
  const duplicate = products.find(p => p.sku === sku && p.id !== id);
  if (duplicate) {
    errorEl.textContent = `O código SKU "${sku}" já está em uso.`;
    errorEl.classList.remove('hidden');
    return;
  }

  if (id) {
    const index = products.findIndex(p => p.id === id);
    products[index] = { id, sku, name, category, price, qty, minQty };
    addHistory(sku, name, 'edit', qty);
    showToast('Produto atualizado com sucesso!');
  } else {
    const newId = Date.now().toString();
    products.unshift({ id: newId, sku, name, category, price, qty, minQty });
    addHistory(sku, name, 'create', qty);
    showToast('Produto cadastrado com sucesso!');
  }

  saveState();
  render();
  toggleModal('product-modal', false);
});

// Excluir Produto
window.deleteProduct = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  if (!confirm(`Deseja realmente excluir "${item.name}" (${item.sku})?`)) return;

  products = products.filter(p => p.id !== id);
  addHistory(item.sku, item.name, 'delete', 0);
  saveState();
  render();
  showToast('Produto removido.');
};

// Movimentação em Lote
window.openMoveModal = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;

  document.getElementById('move-form').reset();
  document.getElementById('move-prod-id').value = item.id;
  document.getElementById('move-prod-label').textContent = `${item.sku} — ${item.name} (Atual: ${item.qty} un.)`;
  document.getElementById('move-error').classList.add('hidden');
  toggleModal('move-modal', true);
};

document.getElementById('move-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('move-prod-id').value;
  const type = document.getElementById('move-type').value;
  const amount = parseInt(document.getElementById('move-qty').value, 10);
  const note = document.getElementById('move-note').value.trim();
  const errorEl = document.getElementById('move-error');

  const item = products.find(p => p.id === id);
  if (!item) return;

  if (type === 'out' && amount > item.qty) {
    errorEl.textContent = `Saída maior que o estoque disponível (${item.qty} un.).`;
    errorEl.classList.remove('hidden');
    return;
  }

  item.qty = type === 'in' ? item.qty + amount : item.qty - amount;
  addHistory(item.sku, item.name, type, amount, note);
  saveState();
  render();
  toggleModal('move-modal', false);
  showToast('Movimentação registrada!');
});

// Filtros e Ações Extras
['search-input', 'filter-category', 'filter-status'].forEach(id => {
  document.getElementById(id).addEventListener('input', render);
});

document.getElementById('btn-clear-filters').addEventListener('click', () => {
  document.getElementById('search-input').value = '';
  document.getElementById('filter-category').value = 'all';
  document.getElementById('filter-status').value = 'all';
  render();
});

document.getElementById('kpi-alert-card').addEventListener('click', () => {
  document.getElementById('filter-status').value = 'low';
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (!confirm('Restaurar os 5 produtos iniciais e limpar o histórico?')) return;
  products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
  history = [];
  saveState();
  render();
  showToast('Dados de demonstração restaurados.');
});

// Exportar CSV
document.getElementById('btn-export').addEventListener('click', () => {
  const headers = ['SKU', 'Produto', 'Categoria', 'Preco Unitario', 'Quantidade', 'Estoque Minimo', 'Valor Total'];
  const rows = products.map(p => [
    p.sku,
    `"${p.name.replace(/"/g, '""')}"`,
    `"${p.category}"`,
    p.price.toFixed(2).replace('.', ','),
    p.qty,
    p.minQty,
    (p.price * p.qty).toFixed(2).replace('.', ',')
  ]);

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `estoque_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
});

// Inicializar
render();