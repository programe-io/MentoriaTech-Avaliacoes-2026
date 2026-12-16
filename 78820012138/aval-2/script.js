
const products = [
    {
        id: 1,
        name: "Camiseta Básica",
        price: 49.90,
        category: "Camisetas",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Camiseta Oversized",
        price: 79.90,
        category: "Camisetas",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500"
    },
    {
        id: 3,
        name: "Calça Jeans",
        price: 129.90,
        category: "Calças",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        id: 4,
        name: "Calça Social",
        price: 119.90,
        category: "Calças",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500"
    },
    {
        id: 5,
        name: "Vestido Elegante",
        price: 159.90,
        category: "Vestidos",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 6,
        name: "Vestido Casual",
        price: 99.90,
        category: "Vestidos",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"
    },
    {
        id: 7,
        name: "Bolsa Feminina",
        price: 139.90,
        category: "Acessórios",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 8,
        name: "Óculos de Sol",
        price: 59.90,
        category: "Acessórios",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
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
                onerror="this.src='https://placehold.co/400x300?text=Produto'">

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
        `${item.name} - ${item.quantity} un.`
    ).join("\n");

    alert(
        "VENDA FINALIZADA!\n\n" +
        "Cliente: " + (customer || "Não informado") + "\n\n" +
        "Produtos:\n" + saleItems + "\n\n" +
        "Total: " + money(total) + "\n" +
        "Pagamento: " + method + "\n" +
        "Troco: " + money(change) + "\n\n" +
        "Obrigado pela preferência!"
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
