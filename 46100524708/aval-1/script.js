
// BANCO DE PRODUTOS
const products = [
    {
        id: 1,
        name: "Golden Luxury",
        category: "feminino",
        price: 289.90,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",
        description: "Fragrância elegante"
    },
    {
        id: 2,
        name: "Black Intense",
        category: "masculino",
        price: 349.90,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",
        description: "Fragrância marcante"
    },
    {
        id: 3,
        name: "Rose Essence",
        category: "feminino",
        price: 219.90,
        image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=600",
        description: "Fragrância floral"
    },
    {
        id: 4,
        name: "Oud Prestige",
        category: "unissex",
        price: 399.90,
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600",
        description: "Fragrância sofisticada"
    },
    {
        id: 5,
        name: "Blue Ocean",
        category: "masculino",
        price: 259.90,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600",
        description: "Fragrância refrescante"
    },
    {
        id: 6,
        name: "Sweet Vanilla",
        category: "unissex",
        price: 189.90,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
        description: "Fragrância adocicada"
    }
];

// ELEMENTOS HTML
const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search");
const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");

let cart = JSON.parse(localStorage.getItem("essence-cart")) || [];

let currentCategory = "todos";

// FORMATAR PREÇOS
function formatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function renderProducts(list = products) {

    productsGrid.innerHTML = "";

    if (list.length === 0) {
        productsGrid.innerHTML =
            "<p>Nenhum perfume encontrado.</p>";
        return;
    }

    list.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        imageContainer.appendChild(img);

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("small");
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-button";
        button.textContent = "Adicionar ao carrinho";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        info.append(category, name, description, price, button);

        card.append(imageContainer, info);

        productsGrid.appendChild(card);

    });
}

// FILTRAR PRODUTOS
function filterProducts() {

    const search = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {

        const matchesCategory =
            currentCategory === "todos" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;

    });

    renderProducts(filtered);
}

// BOTÕES DE CATEGORIA
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        currentCategory = button.dataset.category;

        filterProducts();

    });

});

// PESQUISA
searchInput.addEventListener("input", filterProducts);

// ADICIONAR AO CARRINHO
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveCart();

    updateCart();

}

// SALVAR CARRINHO
function saveCart() {
    localStorage.setItem(
        "essence-cart",
        JSON.stringify(cart)
    );
}

// ATUALIZAR CARRINHO
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        quantityTotal += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent =
            `${formatPrice(product.price)} x ${item.quantity}`;

        const remove = document.createElement("button");
        remove.textContent = "Remover";

        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        details.append(name, price, remove);
        div.appendChild(details);

        cartItems.appendChild(div);

    });

    document.getElementById("cart-total").textContent =
        formatPrice(total);

    document.getElementById("cart-count").textContent =
        quantityTotal;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    saveCart();

}

// REMOVER PRODUTO
function removeFromCart(id) {

    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    updateCart();

}

// ABRIR E FECHAR CARRINHO
document.getElementById("cart-button")
    .addEventListener("click", () => {
        cartOverlay.classList.add("open");
    });

document.getElementById("close-cart")
    .addEventListener("click", () => {
        cartOverlay.classList.remove("open");
    });

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("open");
    }
});

// MENU MOBILE
document.getElementById("menu-button")
    .addEventListener("click", () => {
        document.getElementById("menu").classList.toggle("open");
    });

document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("menu").classList.remove("open");
    });
});

// FINALIZAR COMPRA
document.getElementById("checkout")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        alert(
            "Carrinho pronto! Integre um sistema de pagamento para concluir a compra."
        );

    });

// INICIALIZAÇÃO
renderProducts();
updateCart();
