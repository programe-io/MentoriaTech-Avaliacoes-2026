
const products = [
    {
        id: 1,
        name: "Batom Matte",
        price: 29.90,
        category: "Batons",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"
    },
    {
        id: 2,
        name: "Batom Nude",
        price: 34.90,
        category: "Batons",
        image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?w=500"
    },
    {
        id: 3,
        name: "Base Líquida",
        price: 59.90,
        category: "Bases",
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500"
    },
    {
        id: 4,
        name: "Base Matte",
        price: 69.90,
        category: "Bases",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500"
    },
    {
        id: 5,
        name: "Paleta de Sombras",
        price: 79.90,
        category: "Sombras",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500"
    },
    {
        id: 6,
        name: "Paleta Colorida",
        price: 89.90,
        category: "Sombras",
        image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=500"
    },
    {
        id: 7,
        name: "Máscara de Cílios",
        price: 39.90,
        category: "Máscaras",
        image: "https://images.unsplash.com/photo-1631214503851-5b1b1c5a7b36?w=500"
    },
    {
        id: 8,
        name: "Máscara Alongadora",
        price: 44.90,
        category: "Máscaras",
        image: "https://images.unsplash.com/photo-1512207846876-bb54ef5056fe?w=500"
    },
    {
        id: 9,
        name: "Pincéis de Maquiagem",
        price: 49.90,
        category: "Acessórios",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
        id: 10,
        name: "Esponja de Maquiagem",
        price: 19.90,
        category: "Acessórios",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    }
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
            <img src="${p.image}" alt="${p.name}"
                onerror="this.src='https://placehold.co/400x300?text=Maquiagem'">

            <div class="product-info">
                <p class="category">${p.category}</p>
                <h3>${p.name}</h3>
                <p class="price">${money(p.price)}</p>

                <button onclick="addToCart(${p.id})">
                    Adicionar ao carrinho
                </button>
            </div>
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
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    renderCart();
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    renderCart();
}

function renderCart() {
    const area = document.getElementById("cartItems");

    if (cart.length === 0) {
        area.innerHTML = '<p class="empty">Seu carrinho está vazio.</p>';
    } else {
        area.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <small>${money(item.price)} cada</small>

                    <div class="item-controls">
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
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

function getTotal() {
    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );
}

function updateTotal() {
    const total = getTotal();

    document.getElementById("subtotal").textContent = money(total);
    document.getElementById("total").textContent = money(total);

    updateChange();
}

function updateChange() {
    const total = getTotal();
    const received = Number(document.getElementById("received").value) || 0;

    const change = Math.max(0, received - total);

    document.getElementById("change").textContent =
        "Troco: " + money(change);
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

    const total = getTotal();
    const method = document.getElementById("method").value;
    const received = Number(document.getElementById("received").value) || 0;
    const customer = document.getElementById("customer").value.trim();

    if (method === "Dinheiro" && received < total) {
        alert("O valor recebido é insuficiente!");
        return;
    }

    const change = method === "Dinheiro" ? received - total : 0;

    const saleItems = cart.map(item =>
        `${item.name} - ${item.quantity} unidade(s)`
    ).join("\n");

    alert(
        "VENDA FINALIZADA!\n\n" +
        "Cliente: " + (customer || "Não informado") + "\n\n" +
        "Produtos:\n" + saleItems + "\n\n" +
        "Total: " + money(total) + "\n" +
        "Pagamento: " + method + "\n" +
        "Troco: " + money(change) + "\n\n" +
        "Obrigada pela preferência!"
    );

    document.getElementById("customer").value = "";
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
