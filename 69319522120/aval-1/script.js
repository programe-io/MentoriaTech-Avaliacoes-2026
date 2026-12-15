const STORAGE_KEY = 'estoque_app_v1';
let products = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const form = document.getElementById('productForm');
const inventoryBody = document.getElementById('inventoryBody');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const editIdInput = document.getElementById('editId');

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function updateStats() {
  const totalProducts = products.length;
  const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0);
  const lowStockCount = products.filter(p => p.quantity <= p.minStock).length;

  document.getElementById('totalProducts').textContent = totalProducts;
  document.getElementById('totalItems').textContent = totalItems;
  document.getElementById('totalValue').textContent = formatCurrency(totalValue);
  document.getElementById('lowStockCount').textContent = lowStockCount;
}

function getStatusBadge(quantity, minStock) {
  if (quantity === 0) {
    return '<span class="badge badge-out">Sem Estoque</span>';
  }
  if (quantity <= minStock) {
    return '<span class="badge badge-low">Estoque Baixo</span>';
  }
  return '<span class="badge badge-ok">Normal</span>';
}

function renderTable() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.sku.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );

  inventoryBody.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    filtered.forEach(product => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${product.sku}</strong></td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>
          <div class="qty-controls">
            <button type="button" class="btn-qty" onclick="changeQty('${product.id}', -1)">-</button>
            <span>${product.quantity}</span>
            <button type="button" class="btn-qty" onclick="changeQty('${product.id}', 1)">+</button>
          </div>
        </td>
        <td>${formatCurrency(product.price)}</td>
        <td>${formatCurrency(product.quantity * product.price)}</td>
        <td>${getStatusBadge(product.quantity, product.minStock)}</td>
        <td>
          <div class="actions">
            <button type="button" class="btn-primary btn-sm" onclick="editProduct('${product.id}')">Editar</button>
            <button type="button" class="btn-danger btn-sm" onclick="deleteProduct('${product.id}')">Excluir</button>
          </div>
        </td>
      `;
      inventoryBody.appendChild(tr);
    });
  }

  updateStats();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const sku = document.getElementById('sku').value.trim();
  const name = document.getElementById('name').value.trim();
  const category = document.getElementById('category').value.trim();
  const quantity = parseInt(document.getElementById('quantity').value, 10);
  const minStock = parseInt(document.getElementById('minStock').value, 10);
  const price = parseFloat(document.getElementById('price').value);
  const editId = editIdInput.value;

  if (editId) {
    const index = products.findIndex(p => p.id === editId);
    if (index !== -1) {
      products[index] = { id: editId, sku, name, category, quantity, minStock, price };
    }
    editIdInput.value = '';
    formTitle.textContent = 'Adicionar Novo Produto';
    submitBtn.textContent = 'Salvar Produto';
  } else {
    products.push({
      id: Date.now().toString(),
      sku,
      name,
      category,
      quantity,
      minStock,
      price
    });
  }

  form.reset();
  document.getElementById('quantity').value = 1;
  document.getElementById('minStock').value = 5;
  saveToStorage();
  renderTable();
});

window.changeQty = function(id, delta) {
  const product = products.find(p => p.id === id);
  if (product) {
    product.quantity = Math.max(0, product.quantity + delta);
    saveToStorage();
    renderTable();
  }
};

window.editProduct = function(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  editIdInput.value = product.id;
  document.getElementById('sku').value = product.sku;
  document.getElementById('name').value = product.name;
  document.getElementById('category').value = product.category;
  document.getElementById('quantity').value = product.quantity;
  document.getElementById('minStock').value = product.minStock;
  document.getElementById('price').value = product.price;

  formTitle.textContent = 'Editar Produto';
  submitBtn.textContent = 'Atualizar Produto';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.deleteProduct = function(id) {
  if (confirm('Deseja realmente excluir este produto?')) {
    products = products.filter(p => p.id !== id);
    saveToStorage();
    renderTable();
  }
};

searchInput.addEventListener('input', renderTable);

renderTable();