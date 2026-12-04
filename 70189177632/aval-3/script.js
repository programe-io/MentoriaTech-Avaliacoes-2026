
/* ==================================
   CONFIGURAÇÕES DA DIGITAL CURSOS
================================== */

// IMPORTANTE:
// Substitua pelo número real do WhatsApp.
// Use código do país + DDD + número.
// Exemplo: 5586999999999

const WHATSAPP_NUMBER = "5586999999999";


/* ==================================
   CADASTRO DOS CURSOS
================================== */

const courses = [
    {
        id: 1,
        name: "Tráfego Pago do Zero",
        category: "trafego",
        description: "Aprenda os fundamentos dos anúncios online e como criar suas primeiras campanhas.",
        price: 97.00,
        icon: "📊"
    },
    {
        id: 2,
        name: "Marketing Digital Completo",
        category: "marketing",
        description: "Conheça estratégias de marketing, posicionamento e divulgação na internet.",
        price: 147.00,
        icon: "💻"
    },
    {
        id: 3,
        name: "Facebook e Instagram Ads",
        category: "trafego",
        description: "Aprenda a planejar campanhas e conhecer as ferramentas de anúncios da Meta.",
        price: 127.00,
        icon: "📱"
    },
    {
        id: 4,
        name: "Estratégias de Vendas Online",
        category: "vendas",
        description: "Desenvolva técnicas de atendimento, negociação e conversão de clientes.",
        price: 89.00,
        icon: "💰"
    },
    {
        id: 5,
        name: "Copywriting e Persuasão",
        category: "marketing",
        description: "Aprenda a criar textos persuasivos para anúncios e páginas de vendas.",
        price: 79.00,
        icon: "✍️"
    },
    {
        id: 6,
        name: "Funil de Vendas Digital",
        category: "vendas",
        description: "Entenda como organizar etapas para atrair, conquistar e converter clientes.",
        price: 119.00,
        icon: "🚀"
    }
];


/* ==================================
   ELEMENTOS DO HTML
================================== */

const courseGrid = document.getElementById("courseGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");

let cart = [];


/* ==================================
   FORMATAÇÃO DE PREÇOS
================================== */

function formatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


/* ==================================
   MOSTRAR OS CURSOS
================================== */

function renderCourses() {

    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filteredCourses = courses.filter(course => {

        const matchesSearch =
            course.name.toLowerCase().includes(search) ||
            course.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "todos" ||
            course.category === category;

        return matchesSearch && matchesCategory;
    });

    courseGrid.innerHTML = "";

    if (filteredCourses.length === 0) {
        courseGrid.innerHTML = `
            <p class="empty-message">
                Nenhum curso encontrado.
                Tente outra pesquisa.
            </p>
        `;
        return;
    }

    filteredCourses.forEach(course => {

        const card = document.createElement("article");

        card.className = "course-card";

        card.innerHTML = `
            <div class="course-cover">
                ${course.icon}
            </div>

            <div class="course-content">

                <span class="course-category">
                    ${course.category}
                </span>

                <h3>${course.name}</h3>

                <p>${course.description}</p>

                <div class="course-price">
                    ${formatPrice(course.price)}
                    <small>pagamento único</small>
                </div>

                <button
                    class="btn btn-primary add-cart"
                    data-id="${course.id}">
                    Adicionar ao carrinho
                </button>

            </div>
        `;

        courseGrid.appendChild(card);
    });
}


/* ==================================
   PESQUISAR E FILTRAR
================================== */

searchInput.addEventListener("input", renderCourses);

categoryFilter.addEventListener("change", renderCourses);


/* ==================================
   ADICIONAR AO CARRINHO
================================== */

courseGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const courseId = Number(button.dataset.id);

    const selectedCourse = courses.find(
        course => course.id === courseId
    );

    if (!selectedCourse) return;

    cart.push(selectedCourse);

    updateCart();

    button.textContent = "Adicionado! ✓";

    setTimeout(() => {
        button.textContent = "Adicionar ao carrinho";
    }, 1200);
});


/* ==================================
   ATUALIZAR CARRINHO
================================== */

function updateCart() {

    cartCount.textContent = cart.length;

    const total = cart.reduce(
        (sum, course) => sum + course.price,
        0
    );

    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p>Seu carrinho está vazio.</p>
        `;

        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((course, index) => {

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <strong>${course.name}</strong>
                <small>${formatPrice(course.price)}</small>
            </div>

            <button
                class="remove-item"
                data-index="${index}">
                Remover
            </button>
        `;

        cartItems.appendChild(item);
    });
}


/* ==================================
   REMOVER CURSO DO CARRINHO
================================== */

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest(".remove-item");

    if (!button) return;

    const index = Number(button.dataset.index);

    cart.splice(index, 1);

    updateCart();
});


/* ==================================
   ABRIR E FECHAR CARRINHO
================================== */

cartButton.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", (event) => {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }

});


/* ==================================
   FINALIZAR COMPRA PELO WHATSAPP
================================== */

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Adicione pelo menos um curso ao carrinho!");

        return;
    }

    if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
        alert("Configure o número de WhatsApp no arquivo script.js.");
        return;
    }

    const total = cart.reduce(
        (sum, course) => sum + course.price,
        0
    );

    let message = "Olá! Quero comprar os seguintes cursos da Digital Cursos:\n\n";

    cart.forEach((course, index) => {

        message += `${index + 1}. ${course.name} - ${formatPrice(course.price)}\n`;

    });

    message += `\nTotal: ${formatPrice(total)}`;
    message += "\n\nGostaria de receber as informações para pagamento. Obrigado!";

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});


/* ==================================
   MENU PARA CELULAR
================================== */

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

menu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });

});


/* ==================================
   LINK DO WHATSAPP NO RODAPÉ
================================== */

const footerWhatsapp = document.getElementById("footerWhatsapp");

footerWhatsapp.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de conhecer os cursos da Digital Cursos.")}`;

footerWhatsapp.target = "_blank";


/* ==================================
   INICIALIZAÇÃO DO SITE
================================== */

renderCourses();
updateCart();

console.log("Digital Cursos iniciado com sucesso!");
