
// ELEMENTOS DO SITE

const cartButton = document.getElementById("cart-button");
const cartCount = document.getElementById("cart-count");

const search = document.getElementById("search");
const category = document.getElementById("category");

// CARRINHO

let cart = JSON.parse(localStorage.getItem("urbanCart")) || [];

// ADICIONAR PRODUTOS

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }

        updateCart();

        alert(name + " adicionado ao carrinho!");

    });

});

// ATUALIZAR CARRINHO

function updateCart() {

    const total = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCount.textContent = total;

    localStorage.setItem(
        "urbanCart",
        JSON.stringify(cart)
    );

}

// EXIBIR CARRINHO

cartButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let message = "🛒 SEU CARRINHO\n\n";

    cart.forEach((item, index) => {

        message += `${index + 1}. ${item.name}\n`;
        message += `Quantidade: ${item.quantity}\n`;
        message += `Subtotal: R$ ${
            (item.price * item.quantity).toFixed(2)
        }\n\n`;

    });

    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    message += `TOTAL: R$ ${total.toFixed(2)}`;

    alert(message);

});

// PESQUISA DE PRODUTOS

search.addEventListener("input", filterProducts);

// FILTRO DE CATEGORIAS

category.addEventListener("change", filterProducts);

// FUNÇÃO DE FILTRAGEM

function filterProducts() {

    const searchValue = search.value.toLowerCase();
    const categoryValue = category.value;

    document.querySelectorAll(".produto").forEach(product => {

        const name = product.querySelector("h3")
            .textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesName = name.includes(searchValue);

        const matchesCategory =
            categoryValue === "todos" ||
            categoryValue === productCategory;

        product.style.display =
            matchesName && matchesCategory
            ? "block"
            : "none";

    });

}

// INICIALIZAR CARRINHO

updateCart();
