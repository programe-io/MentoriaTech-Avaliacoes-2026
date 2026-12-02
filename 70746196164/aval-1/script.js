
const STORAGE_KEY = 'controleEstoqueProdutos';

let products = JSON.parse(
  localStorage.getItem(STORAGE_KEY) || '[]'
);

const form = document.getElementById('productForm');
const list = document.getElementById('productList');
const search = document.getElementById('search');

function money(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function save() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(products)
  );

  render();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function render() {
  const term = search.value.trim().toLowerCase();

  const filtered = products.filter(product =>
    (product.name + ' ' + product.category)
      .toLowerCase()
      .includes(term)
  );

  list.innerHTML = '';

  filtered.forEach(product => {
    const row = document.createElement('tr');

    const status = product.quantity <= 5
      ? '<span class="tag">Estoque baixo</span>'
      : '<span class="tag ok">Disponível</span>';

    row.innerHTML = `
      <td>
        <strong>${escapeHTML(product.name)}</strong><br>
        ${status}
      </td>

      <td>${escapeHTML(product.category || '—')}</td>

      <td>${product.quantity}</td>

      <td>${money(product.price)}</td>

      <td>
        <strong>
          ${money(product.quantity * product.price)}
        </strong>
      </td>

      <td>
        <div class="actions">
          <button class="small edit" data-edit="${product.id}">
            Editar
          </button>

          <button class="small delete" data-delete="${product.id}">
            Excluir
          </button>
        </div>
      </td>
    `;

    list.appendChild(row);
  });

  document.getElementById('emptyState').hidden =
    filtered.length > 0;

  document.getElementById('totalProducts').textContent =
    products.length;

  document.getElementById('totalUnits').textContent =
    products.reduce((sum, p) => sum + p.quantity, 0);

  document.getElementById('lowStock').textContent =
    products.filter(p => p.quantity <= 5).length;
}

// Cadastrar produto
form.addEventListener('submit', event => {
  event.preventDefault();

  const product = {
    id: crypto.randomUUID(),

    name: document.getElementById('productName')
      .value.trim(),

    category: document.getElementById('productCategory')
      .value.trim(),

    quantity: Number(
      document.getElementById('productQuantity').value
    ),

    price: Number(
      document.getElementById('productPrice').value
    )
  };

  if (!product.name || product.quantity < 0 || product.price < 0) {
    alert('Confira os dados informados.');
    return;
  }

  products.push(product);

  form.reset();

  save();
});

// Editar e excluir produtos
list.addEventListener('click', event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const product = products.find(p => p.id === editId);

    const name = prompt('Nome do produto:', product.name);
    if (name === null) return;

    const quantity = prompt('Quantidade:', product.quantity);
    if (quantity === null) return;

    const price = prompt('Preço unitário:', product.price);
    if (price === null) return;

    if (
      !name.trim() ||
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) < 0 ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      alert('Confira os dados informados.');
      return;
    }

    Object.assign(product, {
      name: name.trim(),
      quantity: Number(quantity),
      price: Number(price)
    });

    save();
  }

  if (deleteId && confirm('Deseja excluir este produto?')) {
    products = products.filter(p => p.id !== deleteId);
    save();
  }
});

// Pesquisar produtos
search.addEventListener('input', render);

// Carregar os produtos ao abrir a página
render();
