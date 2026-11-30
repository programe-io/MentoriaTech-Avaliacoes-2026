const catalog = [
  { id: 1, name: "Fone Bluetooth", category: "eletronicos", price: 199.9, oldPrice: 249.9 },
  { id: 2, name: "Mochila Urbana", category: "acessorios", price: 149.0, oldPrice: null },
  { id: 3, name: "Luminária de Mesa", category: "casa", price: 89.5, oldPrice: 110.0 },
  { id: 4, name: "Teclado Mecânico", category: "eletronicos", price: 289.0, oldPrice: 340.0 },
  { id: 5, name: "Garrafa Térmica", category: "casa", price: 74.9, oldPrice: null },
  { id: 6, name: "Carteira Slim", category: "acessorios", price: 59.0, oldPrice: null }
];

const CART_STORAGE_KEY = "loja_virtual_cart_v2";
let cartState = readCart();

const dom = {
  grid: document.getElementById("productGrid"),
  search: document.getElementById("searchInput"),
  category: document.getElementById("categoryFilter"),
  overlay: document.getElementById("cartDrawer"),
  openBtn: document.getElementById("openCartBtn"),
  closeBtn: document.getElementById("closeCartBtn"),
  itemsList: document.getElementById("cartItems"),
  badgeCount: document.getElementById("cartCount"),
  totalPrice: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn")
};

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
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
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  } catch {
    // Sem acesso ao localStorage
  }
}

function filterCatalog() {
  const term = dom.search ? dom.search.value.trim().toLowerCase() : "";
  const category = dom.category ? dom.category.value : "all";

  return catalog.filter((item) => {
    const nameMatch = item.name.toLowerCase().includes(term);
    const categoryMatch = category === "all" || item.category === category;
    return nameMatch && categoryMatch;
  });
}

function calcDiscount(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function renderCatalog() {
  if (!dom.grid) return;

  const items = filterCatalog();
  if (!items.length) {
    dom.grid.innerHTML = `<p class="empty-msg">Nenhum produto encontrado.</p>`;
    return;
  }

  dom.grid.innerHTML = items
    .map((product) => {
      const discount = calcDiscount(product.price, product.oldPrice);
      return `
        <article class="card" data-product-id="${product.id}">
          <div class="card-media">
            ${discount > 0 ? `<span class="card-tag">-${discount}%</span>` : ""}
          </div>
          <div class="card-content">
            <span class="card-category">${product.category}</span>
            <h3 class="card-title">${product.name}</h3>
            <div class="card-pricing">
              <span class="price-current">${formatPrice(product.price)}</span>
              ${product.oldPrice ? `<span class="price-previous">${formatPrice(product.oldPrice)}</span>` : ""}
            </div>
            <button type="button" class="add-to-cart" data-action="add" data-id="${product.id}">
              Adicionar ao carrinho
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addItem(id) {
  const product = catalog.find((p) => p.id === id);
  if (!product) return;

  const current = cartState.find((entry) => entry.id === id);
  if (current) {
    current.qty += 1;
  } else {
    cartState.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  writeCart();
  renderCart();
}

function updateItemQty(id, delta) {
  const index = cartState.findIndex((entry) => entry.id === id);
  if (index === -1) return;

  cartState[index].qty += delta;
  if (cartState[index].qty <= 0) {
    cartState.splice(index, 1);
  }

  writeCart();
  renderCart();
}

function deleteItem(id) {
  cartState = cartState.filter((entry) => entry.id !== id);
  writeCart();
  renderCart();
}

function getSummary() {
  return cartState.reduce(
    (acc, entry) => {
      acc.count += entry.qty;
      acc.total += entry.price * entry.qty;
      return acc;
    },
    { count: 0, total: 0 }
  );
}

function renderCart() {
  const summary = getSummary();

  if (dom.badgeCount) dom.badgeCount.textContent = String(summary.count);
  if (dom.totalPrice) dom.totalPrice.textContent = formatPrice(summary.total);
  if (!dom.itemsList) return;

  if (!cartState.length) {
    dom.itemsList.innerHTML = `<p class="empty-msg">Seu carrinho está vazio.</p>`;
    return;
  }

  dom.itemsList.innerHTML = cartState
    .map(
      (entry) => `
      <div class="cart-row" data-product-id="${entry.id}">
        <div>
          <div class="cart-row-name">${entry.name}</div>
          <div class="cart-row-sub">${formatPrice(entry.price)} cada</div>
        </div>
        <div class="stepper">
          <button type="button" class="stepper-btn" data-action="dec" data-id="${entry.id}">-</button>
          <span>${entry.qty}</span>
          <button type="button" class="stepper-btn" data-action="inc" data-id="${entry.id}">+</button>
          <button type="button" class="remove-item" data-action="remove" data-id="${entry.id}">Remover</button>
        </div>
      </div>
    `
    )
    .join("");
}

function setDrawerState(isOpen) {
  if (!dom.overlay) return;
  dom.overlay.classList.toggle("open", Boolean(isOpen));
  dom.overlay.setAttribute("aria-hidden", String(!isOpen));
}

function checkout() {
  if (!cartState.length) return;
  cartState = [];
  writeCart();
  renderCart();
  setDrawerState(false);
}

function registerListeners() {
  dom.grid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='add']");
    if (!btn) return;
    addItem(Number(btn.dataset.id));
  });

  dom.itemsList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "inc") updateItemQty(id, 1);
    if (action === "dec") updateItemQty(id, -1);
    if (action === "remove") deleteItem(id);
  });

  dom.search?.addEventListener("input", renderCatalog);
  dom.category?.addEventListener("change", renderCatalog);
  dom.openBtn?.addEventListener("click", () => setDrawerState(true));
  dom.closeBtn?.addEventListener("click", () => setDrawerState(false));
  dom.checkoutBtn?.addEventListener("click", checkout);

  dom.overlay?.addEventListener("click", (e) => {
    if (e.target === dom.overlay) {
      setDrawerState(false);
    }
  });
}

registerListeners();
renderCatalog();
renderCart();