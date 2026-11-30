const storeItems = [
  { id: 1, title: "Fone Bluetooth", category: "eletronicos", price: 199.9, oldPrice: 249.9 },
  { id: 2, title: "Mochila Urbana", category: "acessorios", price: 149.0, oldPrice: null },
  { id: 3, title: "Luminária de Mesa", category: "casa", price: 89.5, oldPrice: 110.0 },
  { id: 4, title: "Teclado Mecânico", category: "eletronicos", price: 289.0, oldPrice: 340.0 },
  { id: 5, title: "Garrafa Térmica", category: "casa", price: 74.9, oldPrice: null },
  { id: 6, title: "Carteira Slim", category: "acessorios", price: 59.0, oldPrice: null }
];

const CART_KEY = "loja_virtual_cart_v3";
let bag = loadBag();

const ui = {
  grid: document.getElementById("productGrid"),
  search: document.getElementById("searchInput"),
  category: document.getElementById("categoryFilter"),
  backdrop: document.getElementById("cartDrawer"),
  open: document.getElementById("openCartBtn"),
  close: document.getElementById("closeCartBtn"),
  list: document.getElementById("cartItems"),
  count: document.getElementById("cartCount"),
  total: document.getElementById("cartTotal"),
  checkout: document.getElementById("checkoutBtn")
};

function toBRL(amount) {
  return amount.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function loadBag() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(bag));
  } catch {
    // Armazenamento indisponível
  }
}

function getDiscountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function filterItems() {
  const term = ui.search ? ui.search.value.trim().toLowerCase() : "";
  const cat = ui.category ? ui.category.value : "all";

  return storeItems.filter((item) => {
    const okTitle = item.title.toLowerCase().includes(term);
    const okCat = cat === "all" || item.category === cat;
    return okTitle && okCat;
  });
}

function drawCatalog() {
  if (!ui.grid) return;

  const list = filterItems();
  if (!list.length) {
    ui.grid.innerHTML = `<p class="empty-msg">Nenhum produto encontrado.</p>`;
    return;
  }

  ui.grid.innerHTML = list
    .map((item) => {
      const discount = getDiscountPercent(item.price, item.oldPrice);
      return `
        <article class="card" data-id="${item.id}">
          <div class="card-media">
            ${discount > 0 ? `<span class="card-tag">-${discount}%</span>` : ""}
          </div>
          <div class="card-content">
            <span class="card-category">${item.category}</span>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-pricing">
              <span class="price-current">${toBRL(item.price)}</span>
              ${item.oldPrice ? `<span class="price-previous">${toBRL(item.oldPrice)}</span>` : ""}
            </div>
            <button type="button" class="add-to-cart" data-action="add" data-id="${item.id}">
              Adicionar ao carrinho
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToBag(id) {
  const product = storeItems.find((p) => p.id === id);
  if (!product) return;

  const found = bag.find((entry) => entry.id === id);
  if (found) {
    found.qty += 1;
  } else {
    bag.push({
      id: product.id,
      title: product.title,
      price: product.price,
      qty: 1
    });
  }

  saveBag();
  drawBag();
}

function changeQty(id, delta) {
  const idx = bag.findIndex((entry) => entry.id === id);
  if (idx === -1) return;

  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) {
    bag.splice(idx, 1);
  }

  saveBag();
  drawBag();
}

function removeFromBag(id) {
  bag = bag.filter((entry) => entry.id !== id);
  saveBag();
  drawBag();
}

function computeTotals() {
  return bag.reduce(
    (acc, entry) => {
      acc.qty += entry.qty;
      acc.total += entry.price * entry.qty;
      return acc;
    },
    { qty: 0, total: 0 }
  );
}

function drawBag() {
  const totals = computeTotals();

  if (ui.count) ui.count.textContent = String(totals.qty);
  if (ui.total) ui.total.textContent = toBRL(totals.total);
  if (!ui.list) return;

  if (!bag.length) {
    ui.list.innerHTML = `<p class="empty-msg">Seu carrinho está vazio.</p>`;
    return;
  }

  ui.list.innerHTML = bag
    .map(
      (entry) => `
      <div class="cart-row" data-id="${entry.id}">
        <div>
          <div class="cart-row-name">${entry.title}</div>
          <div class="cart-row-sub">${toBRL(entry.price)} cada</div>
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

function toggleBag(visible) {
  if (!ui.backdrop) return;
  ui.backdrop.classList.toggle("open", Boolean(visible));
  ui.backdrop.setAttribute("aria-hidden", String(!visible));
}

function finishOrder() {
  if (!bag.length) return;
  bag = [];
  saveBag();
  drawBag();
  toggleBag(false);
}

function attachEvents() {
  ui.grid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='add']");
    if (!btn) return;
    addToBag(Number(btn.dataset.id));
  });

  ui.list?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "inc") changeQty(id, 1);
    if (action === "dec") changeQty(id, -1);
    if (action === "remove") removeFromBag(id);
  });

  ui.search?.addEventListener("input", drawCatalog);
  ui.category?.addEventListener("change", drawCatalog);
  ui.open?.addEventListener("click", () => toggleBag(true));
  ui.close?.addEventListener("click", () => toggleBag(false));
  ui.checkout?.addEventListener("click", finishOrder);

  ui.backdrop?.addEventListener("click", (e) => {
    if (e.target === ui.backdrop) {
      toggleBag(false);
    }
  });
}

attachEvents();
drawCatalog();
drawBag();