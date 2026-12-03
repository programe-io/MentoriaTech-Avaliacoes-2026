const STORAGE_KEY = 'estoque_app_v1';

const SAMPLE_DATA = [
  { id: crypto.randomUUID(), name: 'Mouse Sem Fio', sku: 'MOU-101', category: 'Periféricos', quantity: 18, minStock: 6, price: 89.9 },
  { id: crypto.randomUUID(), name: 'Cabo HDMI 2.0', sku: 'CAB-204', category: 'Cabos', quantity: 4, minStock: 5, price: 34.5 },
  { id: crypto.randomUUID(), name: 'SSD NVMe 1TB', sku: 'ARM-309', category: 'Armazenamento', quantity: 0, minStock: 3, price: 420.0 }
];

let items = loadItems();

const form = document.getElementById('productForm');
const formTitle = document.getElementById('formTitle');
const editingIdInput = document.getElementById('editingId');
const nameInput = document.getElementById('name');
const skuInput = document.getElementById('sku');
const categoryInput = document.getElementById('category');
const quantityInput = document.getElementById('quantity');
const minStockInput = document.getElementById('minStock');
const priceInput = document.getElementById('price');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const inventoryBody = document.getElementById('inventoryBody');
const emptyState = document.getElementById('emptyState');
const resetDemoBtn = document.getElementById('resetDemoBtn');

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
      return [...SAMPLE_DATA];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SAMPLE_DATA];
  } catch {
    return [...SAMPLE_DATA];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function getStatus(item) {
  if (item.quantity <= 0) {
    return { key: 'out', label: 'Sem estoque', cls: 'badge-out' };
  }
  if (item.quantity <= item.minStock) {
    return { key: 'low', label: 'Estoque baixo', cls: 'badge-low' };
  }
  return { key: 'ok', label: 'Normal', cls: 'badge-ok' };
}

function renderStats() {
  const totalProducts = items.length;
  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalValue = items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const alertCount = items.filter((item) => getStatus(item).key !== 'ok').length;

  document.getElementById('statProducts').textContent = totalProducts;
  document.getElementById('statUnits').textContent = totalUnits;
  document.getElementById('statValue').textContent = formatBRL(totalValue);
  document.getElementById('statAlerts').textContent = alertCount;
}

function renderTable() {
  const term = searchInput.value.trim().toLowerCase();
  const filterStatus = statusFilter.value;

  const filtered = items.filter((item) => {
    const status = getStatus(item).key;
    const matchesStatus = filterStatus === 'all' || status === filterStatus;
    const matchesTerm =
      !term ||
      item.name.toLowerCase().includes(term) ||
      (item.sku || '').toLowerCase().includes(term) ||
      (item.category || '').toLowerCase().includes(term);
    return matchesStatus && matchesTerm;
  });

  inventoryBody.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

  filtered.forEach((item) => {
    const status = getStatus(item);
    const subtotal = item.quantity * item.price;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${escapeHtml(item.name)}</strong></td>
      <td>${escapeHtml(item.sku || '—')}</td>
      <td>${escapeHtml(item.category || 'Geral')}</td>
      <td>
        <div class="qty-box">
          <button class="btn-secondary btn-sm" type="button" data-action="dec" data-id="${item.id}" title="Diminuir 1">−</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="btn-secondary btn-sm" type="button" data-action="inc" data-id="${item.id}" title="Aumentar 1">+</button>
        </div>
      </td>
      <td>${item.minStock}</td>
      <td>${formatBRL(item.price)}</td>
      <td>${formatBRL(subtotal)}</td>
      <td><span class="badge ${status.cls}">${status.label}</span></td>
      <td>
        <div class="actions">
          <button class="btn-secondary btn-sm" type="button" data-action="edit" data-id="${item.id}">Editar</button>
          <button class="btn-danger btn-sm" type="button" data-action="delete" data-id="${item.id}">Excluir</button>
        </div>
      </td>
    `;
    inventoryBody.appendChild(tr);
  });

  renderStats();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resetForm() {
  editingIdInput.value = '';
  formTitle.textContent = 'Novo produto';
  submitBtn.textContent = 'Adicionar';
  cancelEditBtn.style.display = 'none';
  form.reset();
  quantityInput.value = '0';
  minStockInput.value = '5';
  priceInput.value = '0.00';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const sku = skuInput.value.trim();
  const category = categoryInput.value.trim();
  const quantity = Math.max(0, parseInt(quantityInput.value, 10) || 0);
  const minStock = Math.max(0, parseInt(minStockInput.value, 10) || 0);
  const price = Math.max(0, parseFloat(priceInput.value) || 0);

  if (!name) return;

  const editingId = editingIdInput.value;

  if (editingId) {
    items = items.map((item) =>
      item.id === editingId
        ? { ...item, name, sku, category, quantity, minStock, price }
        : item
    );
  } else {
    items.unshift({
      id: crypto.randomUUID(),
      name,
      sku,
      category,
      quantity,
      minStock,
      price
    });
  }

  saveItems();
  renderTable();
  resetForm();
});

cancelEditBtn.addEventListener('click', resetForm);

inventoryBody.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const action = btn.dataset.action;
  const id = btn.dataset.id;
  const item = items.find((i) => i.id === id);
  if (!item) return;

  if (action === 'inc') {
    item.quantity += 1;
    saveItems();
    renderTable();
  } else if (action === 'dec') {
    item.quantity = Math.max(0, item.quantity - 1);
    saveItems();
    renderTable();
  } else if (action === 'edit') {
    editingIdInput.value = item.id;
    formTitle.textContent = 'Editar produto';
    submitBtn.textContent = 'Salvar alterações';
    cancelEditBtn.style.display = 'inline-block';
    nameInput.value = item.name;
    skuInput.value = item.sku || '';
    categoryInput.value = item.category || '';
    quantityInput.value = item.quantity;
    minStockInput.value = item.minStock;
    priceInput.value = item.price;
    nameInput.focus();
  } else if (action === 'delete') {
    items = items.filter((i) => i.id !== id);
    if (editingIdInput.value === id) resetForm();
    saveItems();
    renderTable();
  }
});

searchInput.addEventListener('input', renderTable);
statusFilter.addEventListener('change', renderTable);

resetDemoBtn.addEventListener('click', () => {
  items = [...SAMPLE_DATA];
  saveItems();
  renderTable();
  resetForm();
});

renderTable();