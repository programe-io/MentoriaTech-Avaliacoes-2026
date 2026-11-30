const products = [
  { id: 1, name: "Fone Bluetooth", category: "eletronicos", price: 199.9, oldPrice: 249.9 },
  { id: 2, name: "Mochila Urbana", category: "acessorios", price: 149.0, oldPrice: null },
  { id: 3, name: "Luminária de Mesa", category: "casa", price: 89.5, oldPrice: 110.0 },
  { id: 4, name: "Teclado Mecânico", category: "eletronicos", price: 289.0, oldPrice: 340.0 },
  { id: 5, name: "Garrafa Térmica", category: "casa", price: 74.9, oldPrice: null },
  { id: 6, name: "Carteira Slim", category: "acessorios", price: 59.0, oldPrice: null }
];

const STORAGE_KEY = "loja_virtual_cart_v1";
let cart = loadCart();

const elements = {
  grid: document.getElementById("productGrid"),
  search: document.getElementById("searchInput"),
  category: document.getElementById("categoryFilter"),
  drawer: document.getElementById("cartDrawer"),
  openCart: document.getElementById("openCartBtn"),
  closeCart: document.getElementById("closeCartBtn"),
  items: document.getElementById("cartItems"),
  count: document.getElementById("cartCount"),
  total: document.getElementById("cartTotal"),
  checkout: document.getElementById("checkoutBtn")
};

function formatBRL(amount) {
  return amount.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignora falha de armazenamento indisponível
  }
}

function getFilteredProducts() {
  const query = elements.search ? elements.search.value.trim().toLowerCase() : "";
  const selectedCategory = elements.category ? elements.category.value : "all";

  return products.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });
}

function renderProducts() {
  if (!elements.grid) return;

  const list = getFilteredProducts();
  if (!list.length) {
    elements.grid.innerHTML = `<p class="empty-state">Nenhum produto encontrado.</p>`;
    return;
  }

  elements.grid.innerHTML = list
    .map((product) => {
      const discount =
        product.oldPrice && product.oldPrice > product.price
          ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
          : 0;

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-image-wrap">
            ${discount > 0 ? `<span class="badge-discount">-${discount}%</span>` : ""}
          </div>
          <div class="product-body">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price-box">
              <span class="product-price">${formatBRL(product.price)}</span>${product.oldPrice ? `<span class="product-price-old">${formatBRL(product.oldPrice)}</span>` : ""}
            </div>
            <button type="button" class="btn-add" data-action="add" data-id="${product.id}">
              Adicionar ao carrinho
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
}

function changeQuantity(productId, delta) {
  const index = cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function getCartTotals() {
  return cart.reduce(
    (acc, item) => {
      acc.qty += item.qty;
      acc.subtotal += item.price * item.qty;
      return acc;
    },
    { qty: 0, subtotal: 0 }
  );
}

function renderCart() {
  const totals = getCartTotals();

  if (elements.count) elements.count.textContent = String(totals.qty);
  if (elements.total) elements.total.textContent = formatBRL(totals.subtotal);
  if (!elements.items) return;

  if (!cart.length) {
    elements.items.innerHTML = `<p class="empty-state">Seu carrinho está vazio.</p>`;
    return;
  }

  elements.items.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-info">
          <span class="cart-item-title">${item.name}</span>
          <span class="cart-item-price">${formatBRL(item.price)} un.</span>
        </div>
        <div class="qty-box">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button type="button" class="