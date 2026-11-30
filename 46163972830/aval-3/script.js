const products = [
  { id: 1, name: "Fone Wireless", category: "Eletrônicos", price: 249.9, img: "https://via.placeholder.com/400x300?text=Fone+Wireless" },
  { id: 2, name: "Teclado Mecânico", category: "Eletrônicos", price: 389.0, img: "https://via.placeholder.com/400x300?text=Teclado+Mecanico" },
  { id: 3, name: "Mochila Urbana", category: "Acessórios", price: 179.5, img: "https://via.placeholder.com/400x300?text=Mochila+Urbana" },
  { id: 4, name: "Garrafa Térmica", category: "Casa", price: 89.9, img: "https://via.placeholder.com/400x300?text=Garrafa+Termica" },
  { id: 5, name: "Luminária LED", category: "Casa", price: 129.0, img: "https://via.placeholder.com/400x300?text=Luminaria+LED" },
  { id: 6, name: "Carteira Slim", category: "Acessórios", price: 69.9, img: "https://via.placeholder.com/400x300?text=Carteira+Slim" }
];

const STORAGE_KEY = "loja_virtual_cart_v1";

let cart = loadCart();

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

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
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
    // Ignora erros de armazenamento indisponível
  }
}

function getFilteredProducts() {
  const term = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const category = categorySelect ? categorySelect.value : "all";

  return products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(term);
    const matchesCategory = category === "all" || product.category === category;
    return matchesName && matchesCategory;
  });
}

function renderProducts() {
  if (!productGrid) return;
  const list = getFilteredProducts();

  if (list.length === 0) {
    productGrid.innerHTML = `<p>Nenhum produto encontrado.</p>`;
    return;
  }

  productGrid.innerHTML = list
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <img class="product-image" src="${product.img}" alt="${product.name}" />
        <div class="product-body">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-price">${formatBRL(product.price)}</p>
          <button class="btn btn-dark add-btn" type="button" data-add-id="${product.id}">Adicionar</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  renderCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) cartCountEl.