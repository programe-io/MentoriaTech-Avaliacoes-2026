const products = [
  {
    id: 1,
    name: "Sérum Facial Niacinamida 10%",
    category: "rosto",
    price: 79.9,
    description: "Equilibra a oleosidade, suaviza poros e uniformiza o tom da pele."
  },
  {
    id: 2,
    name: "Gel Hidratante Ácido Hialurônico",
    category: "rosto",
    price: 89.9,
    description: "Hidratação intensa por até 48h com toque gelado e rápida absorção."
  },
  {
    id: 3,
    name: "Manteiga Corporal Karité & Lavanda",
    category: "corpo",
    price: 64.9,
    description: "Nutrição profunda para áreas ressecadas com aroma relaxante."
  },
  {
    id: 4,
    name: "Óleo Capilar Reparador de Pontas",
    category: "cabelos",
    price: 58.0,
    description: "Controla o frizz, devolve o brilho natural e protege do calor."
  },
  {
    id: 5,
    name: "Máscara Capilar Nutri-Botânica",
    category: "cabelos",
    price: 72.5,
    description: "Repõe lipídios e maciez aos fios sem pesar."
  },
  {
    id: 6,
    name: "Esfoliante Corporal Açúcar & Camomila",
    category: "corpo",
    price: 54.9,
    description: "Remove células mortas suavemente deixando a pele macia."
  }
];

let cart = [];

const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function renderProducts(category = "todos") {
  const filtered =
    category === "todos"
      ? products
      : products.filter((item) => item.category === category);

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="card">
        <div>
          <span class="card-tag">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="card-desc">${product.description}</p>
        </div>
        <div class="card-footer">
          <span class="price">${formatBRL(product.price)}</span>
          <button class="btn-add" onclick="addToCart(${product.id})">Adicionar</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
  openCart();
}

function changeQty(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  }

  updateCart();
}

function updateCart() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = formatBRL(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-item-sub">Sua sacola está vazia.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${formatBRL(item.price)} cada</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Diminuir quantidade">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Adicione pelo menos um produto à sacola antes de finalizar.");
    return;
  }
  alert("Pedido simulado com sucesso! Obrigado por comprar na Lumina Botânica.");
  cart = [];
  updateCart();
  closeCart();
});

renderProducts();
updateCart();