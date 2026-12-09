
const products = [
  {
    id: 1,
    name: "Tênis Casual",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 2,
    name: "Fone Bluetooth",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 3,
    name: "Relógio Moderno",
    price: 199.90,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 4,
    name: "Mochila Premium",
    price: 119.90,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",");
}

function renderProducts(list = products) {
  productList.innerHTML = "";

  if (list.length === 0) {
    productList.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  list.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">
          R$ ${formatPrice(product.price)}
        </p>
        <button onclick="addToCart(${product.id})">
          Adicionar ao carrinho
        </button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(product => product.id !== id);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  cart.forEach(product => {
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>
          ${product.name} (${product.quantity}x)
        </span>
        <span>
          R$ ${formatPrice(product.price * product.quantity)}
        </span>
        <button onclick="removeFromCart(${product.id})">
          Remover
        </button>
      </div>
    `;
  });

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  document.getElementById("total").textContent =
    formatPrice(total);

  document.getElementById("cartCount").textContent =
    cart.reduce((sum, product) => sum + product.quantity, 0);
}

document.getElementById("search").addEventListener("input", event => {
  const term = event.target.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(term)
  );

  renderProducts(filtered);
});

document.getElementById("cartButton").addEventListener("click", () => {
  document.querySelector(".cart").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  alert("Compra demonstrativa! Integre um sistema de pagamento para receber pedidos.");
});

renderProducts();
renderCart();
