
// TELA DE CARREGAMENTO
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 700);
});

// MENU MOBILE
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});

// FILTRO DOS CARROS
const filters = document.querySelectorAll(".filter");
const cars = document.querySelectorAll(".car-card");

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        cars.forEach(car => {
            const matches =
                category === "todos" ||
                car.dataset.category === category;

            car.classList.toggle("hide", !matches);
        });
    });
});

// MODAL COM FICHA TÉCNICA
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const modalName = document.getElementById("modalName");
const modalEngine = document.getElementById("modalEngine");
const modalPower = document.getElementById("modalPower");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        modalName.textContent = button.dataset.name;
        modalEngine.textContent = button.dataset.engine;
        modalPower.textContent = button.dataset.power;
        modalDescription.textContent = button.dataset.description;

        modal.classList.add("open");
    });
});

function fecharModal() {
    modal.classList.remove("open");
}

closeModal.addEventListener("click", fecharModal);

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

// ANIMAÇÃO AO ROLAR A PÁGINA
const elementos = document.querySelectorAll(
    ".car-card, .category-box, .about, .stats"
);

elementos.forEach(elemento => {
    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(25px)";
    elemento.style.transition = "opacity .7s ease, transform .7s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach(elemento => observer.observe(elemento));
