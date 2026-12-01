
// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// NAVBAR COM EFEITO AO ROLAR
const navbar = document.getElementById("navbar");
const progress = document.getElementById("progress");

function atualizarScroll() {
    const scrollTop = window.scrollY;
    const altura = document.documentElement.scrollHeight - window.innerHeight;
    const porcentagem = altura > 0 ? (scrollTop / altura) * 100 : 0;

    progress.style.width = porcentagem + "%";
    navbar.classList.toggle("scrolled", scrollTop > 30);
}

window.addEventListener("scroll", atualizarScroll);
atualizarScroll();

// FILTROS
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".car-card");

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        cards.forEach(card => {
            const mostrar =
                category === "all" ||
                card.dataset.category === category;

            card.classList.toggle("hidden", !mostrar);
        });
    });
});

// ANIMAÇÕES DE ENTRADA
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// MODAL DE DETALHES
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");

const modalName = document.getElementById("modalName");
const modalType = document.getElementById("modalType");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".details").forEach(button => {
    button.addEventListener("click", () => {
        modalName.textContent = button.dataset.name;
        modalType.textContent = button.dataset.type;
        modalDescription.textContent = button.dataset.description;

        modal.classList.add("open");
    });
});

function fecharModal() {
    modal.classList.remove("open");
}

modalClose.addEventListener("click", fecharModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        fecharModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        fecharModal();
    }
});
