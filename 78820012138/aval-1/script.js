
const products = [
    {id:1, name:"Pão francês", price:0.75, category:"Pães", emoji:"🥖"},
    {id:2, name:"Pão de forma", price:9.50, category:"Pães", emoji:"🍞"},
    {id:3, name:"Pão de queijo", price:3.50, category:"Pães", emoji:"🧀"},
    {id:4, name:"Bolo de chocolate", price:12.00, category:"Bolos", emoji:"🍫"},
    {id:5, name:"Bolo de cenoura", price:10.00, category:"Bolos", emoji:"🍰"},
    {id:6, name:"Fatia de torta", price:8.00, category:"Bolos", emoji:"🥧"},
    {id:7, name:"Coxinha", price:6.00, category:"Salgados", emoji:"🍗"},
    {id:8, name:"Pastel", price:7.00, category:"Salgados", emoji:"🥟"},
    {id:9, name:"Empada", price:5.50, category:"Salgados", emoji:"🥧"},
    {id:10, name:"Café", price:3.00, category:"Bebidas", emoji:"☕"},
    {id:11, name:"Suco natural", price:7.00, category:"Bebidas", emoji:"🧃"},
    {id:12, name:"Refrigerante", price:6.00, category:"Bebidas", emoji:"🥤"}
];

let cart = [];

function money(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function renderProducts(category = "Todos") {
    const area = document.getElementById("products");

    const filtered = category === "Todos"
        ? products
        : products.filter(p => p.category === category);

    area.innerHTML = filtered.map(p => `
        <div class="product">
            <div class="emoji">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${money(p.price)}</p>
            <button onclick="addToCart(${p.id})">
                Adicionar +
            </button>
        </div>
    `).join("");
}

function filterProducts(category, button) {
    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    renderProducts(category);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    renderCart();
}

function renderCart() {
    const area = document.getElementById("cartItems");

    if (cart.length === 0) {
        area.innerHTML = '<p class="empty">Nenhum produto adicionado.</p>';
    } else {
        area.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <small>${item.quantity} x ${money(item.price)}</small>
                </div>

                <div>
                    <strong>${money(item.price * item.quantity)}</strong>
                    <button class="remove"
                        onclick="removeItem(${item.id})">✕</button>
                </div>
            </div>
        `).join("");
    }

    updateTotal();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function updateTotal() {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("subtotal").textContent = money(total);
    document.getElementById("total").textContent = money(total);

    updateChange();
}

function updateChange() {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const received = Number(document.getElementById("received").value) || 0;
    const change = received - total;

    document.getElementById("change").textContent =
        "Troco: " + money(Math.max(0, change));
}

function clearCart() {
    cart = [];
    document.getElementById("received").value = "";
    renderCart();
}

function finishSale() {
    if (cart.length === 0) {
        alert("Adicione produtos ao carrinho!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const method = document.getElementById("method").value;
    const received = Number(document.getElementById("received").value) || 0;

    if (method === "Dinheiro" && received < total) {
        alert("O valor recebido é insuficiente!");
        return;
    }

    const change = method === "Dinheiro" ? received - total : 0;

    alert(
        "VENDA FINALIZADA!\n\n" +
        "Total: " + money(total) + "\n" +
        "Pagamento: " + method + "\n" +
        "Troco: " + money(change) + "\n\n" +
        "Obrigado pela preferência!"
    );

    clearCart();
}

function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleString("pt-BR");
}

setInterval(updateClock, 1000);
updateClock();
renderProducts();
renderCart();
