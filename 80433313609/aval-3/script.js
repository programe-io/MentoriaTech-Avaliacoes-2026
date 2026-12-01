const products = [
  {id: 1, name: "Smartphone Pro", price: 1899.90, emoji: "📱"\},
  {id: 2, name: "Notebook Gamer", price: 4299.90, emoji: "💻"\},
  {id: 3, name: "Fone Bluetooth", price: 199.90, emoji: "🎧"\},
  {id: 4, name: "Smartwatch", price: 349.90, emoji: "⌚"\},
  {id: 5, name: "Console Gamer", price: 2799.90, emoji: "🎮"\},
  {id: 6, name: "Câmera Digital", price: 899.90, emoji: "📷"\}
];

let cart = [];

const productsArea = document.getElementById("products");
const cartArea = document.getElementById("cart");

function renderProducts(list = products) {
  productsArea.innerHTML = list.map(product => `
    <article class="product">
      <div class="emoji">\${product.emoji\}</div>
      <h3>\${product.name\}</h3>
      <p class="price">
        R\$ \${product.price.toFixed(2)\}
      </p>
      <button onclick="addToCart(\${product.id\})">
        Adicionar ao carrinho
      </button>
    </article>
  `).join("");
\}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  \} else {
    cart.push({...product, quantity: 1\});
  \}

  renderCart();
\}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  renderCart();
\}

function renderCart() {
  cartArea.innerHTML = cart.map(product => `
    <div class="cart-item">
      <span>
        \${product.emoji\} \${product.name\}
        (x\${product.quantity\})
      </span>
      <button onclick="removeFromCart(\${product.id\})">
        Remover
      </button>
    </div>
  `).join("");

  const count = cart.reduce(
    (sum, p) => sum + p.quantity, 0
  );

  const total = cart.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
  );

  document.getElementById("count").textContent = count;
  document.getElementById("total").textContent =
    total.toFixed(2);
\}

function checkout() {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  \}

  alert("Compra demonstrativa realizada com sucesso!");
  cart = [];
  renderCart();
\}

document.getElementById("search").addEventListener(
  "input", event => {
    const term = event.target.value.toLowerCase();

    renderProducts(
      products.filter(p =>
        p.name.toLowerCase().includes(term)
      )
    );
  \}
);

renderProducts();
renderCart();$0