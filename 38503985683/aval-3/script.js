
/* =====================================
   BELLALOOK ♡ — JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");
    const resultCount = document.getElementById("resultCount");
    const emptyState = document.getElementById("emptyState");

    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const cartItems = document.getElementById("cartItems");

    const cartOverlay = document.getElementById("cartOverlay");
    const openCart = document.getElementById("openCart");
    const closeCart = document.getElementById("closeCart");
    const checkout = document.getElementById("checkout");

    const toast = document.getElementById("toast");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    const products = [
        ...document.querySelectorAll(".product-card")
    ];

    let selectedCategory = "Todos";
    let cart = [];
    let toastTimeout;

    // =====================================
    // UTILITÁRIOS
    // =====================================

    function formatMoney(value) {
        return value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    // =====================================
    // PESQUISA E FILTROS
    // =====================================

    function filterProducts() {
        const search = searchInput.value
            .trim()
            .toLocaleLowerCase("pt-BR");

        let visibleCount = 0;

        products.forEach(product => {
            const name = product.dataset.name
                .toLocaleLowerCase("pt-BR");

            const category = product.dataset.category;

            const matchesSearch = name.includes(search);

            const matchesCategory =
                selectedCategory === "Todos" ||
                category === selectedCategory;

            const visible = matchesSearch && matchesCategory;

            product.hidden = !visible;

            if (visible) {
                visibleCount++;
            }
        });

        resultCount.textContent =
            `${visibleCount} ${visibleCount === 1
                ? "produto"
                : "produtos"}`;

        emptyState.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", filterProducts);

    document.querySelectorAll(".category-chip").forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;

            document.querySelectorAll(".category-chip")
                .forEach(chip => {
                    chip.classList.toggle(
                        "active",
                        chip === button
                    );
                });

            filterProducts();
        });
    });

    // =====================================
    // FAVORITOS
    // =====================================

    document.querySelectorAll(".favorite").forEach(button => {
        button.addEventListener("click", () => {
            const liked = button.classList.toggle("liked");

            button.textContent = liked ? "♥" : "♡";

            button.setAttribute(
                "aria-pressed",
                String(liked)
            );

            const productName = button
                .closest(".product-card")
                .querySelector("h3")
                .textContent;

            showToast(
                liked
                    ? `${productName} adicionado aos favoritos! ♥`
                    : `${productName} removido dos favoritos.`
            );
        });
    });

    // =====================================
    // CARRINHO
    // =====================================

    function addToCart(name, price) {
        const existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }

        renderCart();

        showToast(`${name} adicionado à sacola! ♡`);
    }

    document.querySelectorAll(".add-button").forEach(button => {
        button.addEventListener("click", () => {
            const name = button.dataset.product;
            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price) || price < 0) {
                showToast("Não foi possível adicionar esse produto.");
                return;
            }

            addToCart(name, price);
        });
    });

    function renderCart() {
        const quantity = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        cartCount.textContent = quantity;
        cartTotal.textContent = formatMoney(total);

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <p class="cart-empty">
                    Sua sacola está vazia por enquanto. 💗
                </p>
            `;

            return;
        }

        cartItems.replaceChildren();

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-item";

            const details = document.createElement("div");

            const name = document.createElement("strong");
            name.textContent = item.name;

            const price = document.createElement("small");
            price.textContent =
                `${item.quantity} × ${formatMoney(item.price)}`;

            details.append(name, document.createElement("br"), price);

            const remove = document.createElement("button");
            remove.className = "remove-item";
            remove.textContent = "Remover";
            remove.setAttribute(
                "aria-label",
                `Remover ${item.name} da sacola`
            );

            remove.addEventListener("click", () => {
                cart = cart.filter(
                    product => product.name !== item.name
                );

                renderCart();
                showToast("Produto removido da sacola.");
            });

            row.append(details, remove);
            cartItems.appendChild(row);
        });
    }

    // =====================================
    // ABRIR E FECHAR CARRINHO
    // =====================================

    function showCart() {
        cartOverlay.hidden = false;
        document.body.style.overflow = "hidden";
        closeCart.focus();
    }

    function hideCart() {
        cartOverlay.hidden = true;
        document.body.style.overflow = "";
        openCart.focus();
    }

    openCart.addEventListener("click", showCart);
    closeCart.addEventListener("click", hideCart);

    cartOverlay.addEventListener("click", event => {
        if (event.target === cartOverlay) {
            hideCart();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !cartOverlay.hidden) {
            hideCart();
        }
    });

    // =====================================
    // FINALIZAÇÃO DEMONSTRATIVA
    // =====================================

    checkout.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Sua sacola está vazia! Adicione um produto. ♡");
            return;
        }

        showToast(
            "Pedido demonstrativo! Configure um sistema de pagamento para vender."
        );
    });

    // =====================================
    // MENU PARA CELULAR
    // =====================================

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
            menuToggle.textContent = "☰";
        });
    });

    // =====================================
    // ANO AUTOMÁTICO NO RODAPÉ
    // =====================================

    document.getElementById("year").textContent =
        new Date().getFullYear();

    // Inicialização
    filterProducts();
    renderCart();
});
