const products = [
  { id: 1, name: "Fone Wireless", category: "Eletrônicos", price: 249.9, img: "https://via.placeholder.com/400x300?text=Fone+Wireless" },
  { id: 2, name: "Teclado Mecânico", category: "Eletrônicos", price: 389.0, img: "https://via.placeholder.com/400x300?text=Teclado+Mecanico" },
  { id: 3, name: "Mochila Urbana", category: "Acessórios", price: 179.5, img: "https://via.placeholder.com/400x300?text=Mochila+Urbana" },
  { id: 4, name: "Garrafa Térmica", category: "Casa", price: 89.9, img: "https://via.placeholder.com/400x300?text=Garrafa+Termica" },
  { id: 5, name: "Luminária LED", category: "Casa", price: 129.0, img: "https://via.placeholder.com/400x300?text=Luminaria+LED" },
  { id: 6, name: "Carteira Slim", category: "Acessórios", price: 69.9, img: "https://via.placeholder.com/400x300?text=Carteira+Slim" }
];

const CART_STORAGE_KEY = "loja_virtual_carrinho";
let cart = readCart();

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

function formatCurrency(amount) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function readCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function writeCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {}
}

function filterProducts() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const category = categorySelect ? categorySelect.value : "all";

  return products.filter((item) => {
    const matchesText = item.name.toLowerCase().includes(query);
    const matchesCategory = category === "all" || item.category === category;
    return matchesText && matchesCategory;
  });
}

function renderProducts() {
  if (!productGrid) return;
  const items = filterProducts();

  if (!items.length) {
    productGrid.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  productGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card" data-id="${item.id}">
        <img class="product-image" src="${item.img}" alt="${item.name}" />
        <div class="product-body">
          <span class="product-category">${item.category}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-price">${formatCurrency(item.price)}</p>
          <button class="btn btn-primary add-btn" type="button" data-add="${item.id}">Adicionar</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addItem(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  writeCart();
  renderCart();
}

function changeItemQty(productId, delta) {
  const target = cart.find((c) => c.id === productId);
  if (!target) return;

  target.qty += delta;
  if (target.qty <= 0) {
    cart = cart.filter((c) => c.id !== productId);
  }

  writeCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) cartCountEl.textContent = String(totalCount);
  if (cartTotalEl) cartTotalEl.textContent = formatCurrency(totalAmount);

  if (!cartItemsEl) return;

  if (!cart.length) {
    cartItemsEl.innerHTML = "<p>Seu carrinho está vazio.</p>";
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item" data-id="${item.id}">
        <div>
          <div><strong>${item.name}</strong></div>
          <div>${formatCurrency(item.price)}</div>
        </div>
        <div class="cart-qty">
          <button class="cart-qty-btn" type="button" data-dec="${item.id}">-</button>
          <span>${item.qty}</span>
          <button class="cart-qty-btn" type="button" data-inc="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleDrawer(open) {
  if (!cartDrawer) return;
  cartDrawer.classList.toggle("is-open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
}

function handleCheckout() {
  if (!cart.length) return;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  alert(`Compra finalizada! Total: ${formatCurrency(total)}`);
  cart = [];
  writeCart();
  renderCart();
  toggleDrawer(false);
}

if (productGrid) {
  productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addItem(Number(btn.dataset.add));
  });
}

if (cartItemsEl) {
  cartItemsEl.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-dec]");
    const inc = e.target.closest("[data-inc]");
    if (dec) changeItemQty(Number(dec.dataset.dec), -1);
    if (inc) changeItemQty(Number(inc.dataset.inc), 1);
  });
}

if (searchInput) searchInput.addEventListener("input", renderProducts);
if (categorySelect) categorySelect.addEventListener("change", renderProducts);
if (openCartBtn) openCartBtn.addEventListener("click", () => toggleDrawer(true));
if (closeCartBtn) closeCartBtn.addEventListener("click", () => toggleDrawer(false));
if (checkoutBtn) checkoutBtn.addEventListener("click", handleCheckout);

if (cartDrawer) {
  cartDrawer.addEventListener("click", (e) => {
    if (e.target === cartDrawer) toggleDrawer(false);
  });
}

renderProducts();
renderCart();