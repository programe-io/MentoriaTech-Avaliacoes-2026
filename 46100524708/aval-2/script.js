
// CARRINHO DE COMPRAS

let cart = [];

// ELEMENTOS HTML

const cartCount = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");

// ADICIONAR PRODUTOS

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        alert(name + " adicionado ao carrinho!");

    });

});

// ATUALIZAR CARRINHO

function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    cartCount.textContent = totalItems;

}

// VISUALIZAR CARRINHO

cartButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let message = "SEU CARRINHO:\n\n";

    cart.forEach(item => {

        message += `${item.name}\n`;
        message += `Quantidade: ${item.quantity}\n`;
        message += `Subtotal: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `TOTAL: R$ ${total.toFixed(2)}`;

    alert(message);

});

// PESQUISA DE PRODUTOS

const search = document.getElementById("search");

search.addEventListener("input", filterProducts);

// FILTRO DE CATEGORIAS

const category = document.getElementById("category");

category.addEventListener("change", filterProducts);

// FUNÇÃO DE FILTRAGEM

function filterProducts() {

    const searchValue = search.value.toLowerCase();
    const categoryValue = category.value;

    document.querySelectorAll(".produto").forEach(product => {

        const name = product.querySelector("h3")
            .textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            categoryValue === "todos" ||
            categoryValue === productCategory;

        product.style.display =
            matchesSearch && matchesCategory ? "block" : "none";

    });

}
