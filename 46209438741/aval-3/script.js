const products = [
  { id: 1, name: "Fone Bluetooth Pro", category: "Eletrônicos", price: 249.90 },
  { id: 2, name: "Mochila para Notebook", category: "Acessórios", price: 179.00 },
  { id: 3, name: "Luminária de Mesa LED", category: "Casa", price: 119.50 },
  { id: 4, name: "Teclado Mecânico Compacto", category: "Eletrônicos", price: 329.00 },
  { id: 5, name: "Garrafa Térmica 750ml", category: "Casa", price: 89.90 },
  { id: 6, name: "Carteira Slim em Couro", category: "Acessórios", price: 74.00 }
];

const STORAGE_KEY = "loja_virtual_cart_v1";

let state = {
  category: "Todos",
  search: "",
  cart: loadCart()
};

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
}

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchesCategory =
      state.category === "Todos" || product.category === state.category;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(state.search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const list = getFilteredProducts();
  if (list.length === 0) {
    grid.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  grid.innerHTML = list
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-body">
          <span class="product-tag">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${formatBRL(product.price)}</p>
          <button class="btn btn-dark" data-action="add" data-id="${product.id}">
            Adicionar ao carrinho
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
}

function updateQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }

  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}

function getCartTotals() {
  return state.cart.reduce(
    (acc, item) => {
      acc.count += item.qty;
      acc.subtotal += item.price * item.qty;
      return acc;
    },
    { count: 0, subtotal: 0 }
  );
}

function renderCart() {
  const listEl = document.getElementById("cartItems");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  const { count, subtotal } = getCartTotals();

  if (countEl) countEl.textContent = String(count);
  if (totalEl) totalEl.textContent = formatBRL(subtotal);

  if (!listEl) return;

  if (state.cart.length === 0) {
    listEl.innerHTML = "<p>Seu carrinho está vazio.</p>";
    return;
  }

  listEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div><small>${formatBRL(item.price)} cada</small></div>
        </div>
        <div class="qty-box">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>