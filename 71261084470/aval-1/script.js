
// ========================================
// CONFIGURAÇÕES E ELEMENTOS
// ========================================

const productForm = document.getElementById("productForm");
const editForm = document.getElementById("editForm");
const productTable = document.getElementById("productTable");
const searchInput = document.getElementById("searchInput");
const filterStock = document.getElementById("filterStock");
const editModal = document.getElementById("editModal");
const toast = document.getElementById("toast");

let products = [];

try {
    products = JSON.parse(localStorage.getItem("stockProProducts")) || [];

    if (!Array.isArray(products)) {
        products = [];
    }
} catch {
    products = [];
}

// ========================================
// DATA ATUAL
// ========================================

const currentDate = document.getElementById("currentDate");

currentDate.textContent = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
});

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

function formatMoney(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function saveProducts() {
    localStorage.setItem("stockProProducts", JSON.stringify(products));
}

function generateCode() {
    const highestId = products.reduce(
        (max, product) => Math.max(max, Number(product.id) || 0),
        0
    );

    return highestId + 1;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// ========================================
// SITUAÇÃO DO ESTOQUE
// ========================================

function getStockStatus(quantity) {
    if (quantity === 0) {
        return {
            text: "Sem estoque",
            class: "stock-empty"
        };
    }

    if (quantity <= 5) {
        return {
            text: "Estoque baixo",
            class: "stock-low"
        };
    }

    return {
        text: "Disponível",
        class: "stock-ok"
    };
}

// ========================================
// CADASTRAR PRODUTO
// ========================================

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);

    if (!description) {
        showToast("Informe o nome do produto!");
        return;
    }

    if (
        !Number.isSafeInteger(quantity) ||
        quantity < 0 ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        showToast("Confira a quantidade e o preço informado!");
        return;
    }

    const newProduct = {
        id: generateCode(),
        description: description,
        quantity: quantity,
        price: price
    };

    products.push(newProduct);

    saveProducts();
    renderProducts();

    productForm.reset();

    showToast("Produto cadastrado com sucesso!");

});

// ========================================
// EXIBIR PRODUTOS
// ========================================

function renderProducts() {

    productTable.innerHTML = "";

    const search = searchInput.value
        .trim()
        .toLowerCase();

    const filter = filterStock.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            String(product.description)
                .toLowerCase()
                .includes(search) ||
            String(product.id).includes(search);

        let matchesFilter = true;

        if (filter === "available") {
            matchesFilter = product.quantity > 5;
        }

        if (filter === "low") {
            matchesFilter =
                product.quantity > 0 &&
                product.quantity <= 5;
        }

        if (filter === "empty") {
            matchesFilter = product.quantity === 0;
        }

        return matchesSearch && matchesFilter;

    });

    filteredProducts.forEach(product => {

        const status = getStockStatus(product.quantity);

        const total = product.quantity * product.price;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="product-code">
                    #${String(product.id).padStart(4, "0")}
                </span>
            </td>

            <td>
                <span class="product-name">
                    ${escapeHTML(product.description)}
                </span>
            </td>

            <td>${product.quantity} un.</td>

            <td>${formatMoney(product.price)}</td>

            <td>
                <span class="product-total">
                    ${formatMoney(total)}
                </span>
            </td>

            <td>
                <span class="stock-badge ${status.class}">
                    ${status.text}
                </span>
            </td>

            <td>
                <div class="actions">

                    <button
                        class="action-button edit-button"
                        onclick="editProduct(${product.id})"
                        title="Editar produto"
                        aria-label="Editar produto"
                    >✎</button>

                    <button
                        class="action-button delete-button"
                        onclick="deleteProduct(${product.id})"
                        title="Excluir produto"
                        aria-label="Excluir produto"
                    >✕</button>

                </div>
            </td>
        `;

        productTable.appendChild(row);

    });

    // Estado vazio

    const emptyState = document.getElementById("emptyState");

    if (filteredProducts.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    // Informações da tabela

    document.getElementById("tableInfo").textContent =
        `Exibindo ${filteredProducts.length} de ${products.length} produtos`;

    document.getElementById("productCounter").textContent =
        `${products.length} ${products.length === 1 ? "produto" : "produtos"}`;

    updateDashboard();
}

// ========================================
// ATUALIZAR PAINEL
// ========================================

function updateDashboard() {

    const totalProducts = products.length;

    const totalUnits = products.reduce(
        (total, product) => total + product.quantity,
        0
    );

    const totalValue = products.reduce(
        (total, product) => total + product.quantity * product.price,
        0
    );

    const lowStock = products.filter(
        product => product.quantity > 0 && product.quantity <= 5
    ).length;

    const emptyStock = products.filter(
        product => product.quantity === 0
    ).length;

    document.getElementById("totalProducts").textContent =
        totalProducts;

    document.getElementById("totalUnits").textContent =
        totalUnits.toLocaleString("pt-BR");

    document.getElementById("totalValue").textContent =
        formatMoney(totalValue);

    document.getElementById("lowStock").textContent =
        lowStock + emptyStock;

}

// ========================================
// EDITAR PRODUTO
// ========================================

function editProduct(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        showToast("Produto não encontrado!");
        return;
    }

    document.getElementById("editId").value =
        product.id;

    document.getElementById("editDescription").value =
        product.description;

    document.getElementById("editQuantity").value =
        product.quantity;

    document.getElementById("editPrice").value =
        product.price;

    editModal.classList.add("show");

}

editForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = Number(document.getElementById("editId").value);

    const description = document.getElementById("editDescription").value.trim();

    const quantity = Number(document.getElementById("editQuantity").value);

    const price = Number(document.getElementById("editPrice").value);

    if (
        !description ||
        !Number.isSafeInteger(quantity) ||
        quantity < 0 ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        showToast("Confira os dados do produto!");
        return;
    }

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        showToast("Produto não encontrado!");
        return;
    }

    product.description = description;
    product.quantity = quantity;
    product.price = price;

    saveProducts();

    renderProducts();

    closeModal();

    showToast("Produto atualizado com sucesso!");

});

// ========================================
// FECHAR MODAL
// ========================================

function closeModal() {
    editModal.classList.remove("show");
}

editModal.addEventListener("click", function(event) {
    if (event.target === editModal) {
        closeModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

// ========================================
// EXCLUIR PRODUTO
// ========================================

function deleteProduct(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        showToast("Produto não encontrado!");
        return;
    }

    const confirmation = confirm(
        `Deseja realmente excluir "${product.description}"?`
    );

    if (!confirmation) {
        return;
    }

    products = products.filter(
        product => product.id !== id
    );

    saveProducts();

    renderProducts();

    showToast("Produto excluído com sucesso!");

}

// ========================================
// PESQUISAR E FILTRAR
// ========================================

searchInput.addEventListener("input", renderProducts);

filterStock.addEventListener("change", renderProducts);

// ========================================
// NAVEGAÇÃO
// ========================================

function scrollToForm() {

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setTimeout(() => {
        document.getElementById("description").focus();
    }, 500);

}

// ========================================
// INICIALIZAÇÃO
// ========================================

renderProducts();
