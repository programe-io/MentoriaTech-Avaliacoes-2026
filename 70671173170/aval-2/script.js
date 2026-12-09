
const products = [
    {
        id: 1,
        name: "Camisa Premium",
        category: "Roupas",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 2,
        name: "Tênis Esportivo",
        category: "Calçados",
        price: 199.90,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 3,
        name: "Relógio Elegante",
        category: "Acessórios",
        price: 149.90,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 4,
        name: "Jaqueta Moderna",
        category: "Roupas",
        price: 179.90,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 5,
        name: "Óculos de Sol",
        category: "Acessórios",
        price: 79.90,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Tênis Casual",
        category: "Calçados",
        price: 159.90,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    }
];

let cart = [];

const productsContainer = document.getElementById("products");

function money(value) {
    return value.toLocaleString("pt-BR", {
        minimumFractionDigits: 2
    });
}

function renderProducts() {
    const search = document.getElementById("search")
        .value.toLowerCase();

    const category = document.getElementById("category").value;

    const filtered = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(search);
        const matchesCategory =
            category === "Todos" || product.category === category;

        return matchesName && matchesCategory;
    });

    productsContainer.innerHTML = "";

    if (filtered.length === 0) {
        productsContainer.innerHTML =
            "<p>Nenhum produto encontrado.</p>";
        return;
    }

    filtered.forEach(product => {
        productsContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>R$ ${money(product.price)}</p>
                    <button onclick="addToCart(${product.id})">
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const item = cart.find(item => item.id === id);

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

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>${item.quantity} x R$ ${money(item.price)}</p>
                </div>
                <button onclick="removeFromCart(${item.id})">
                    Remover
                </button>
            </div>
        `;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const quantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("total").textContent = money(total);
    document.getElementById("cart-count").textContent = quantity;
}

function toggleCart() {
    document.getElementById("cart-sidebar")
        .classList.toggle("active");

    document.getElementById("cart-overlay")
        .classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Adicione produtos antes de finalizar!");
        return;
    }

    let message = "Olá! Gostaria de fazer este pedido:\n\n";

    cart.forEach(item => {
        message += `${item.name} - ${item.quantity} unidade(s)\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += `\nTotal: R$ ${money(total)}`;

    const whatsappNumber = "5599999999999";

    const url =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

document.getElementById("search")
    .addEventListener("input", renderProducts);

document.getElementById("category")
    .addEventListener("change", renderProducts);

renderProducts();
renderCart();
