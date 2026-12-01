
// ==============================
// MENU PARA CELULAR
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Fechar menu depois de clicar em um link

const menuLinks = document.querySelectorAll(".navigation a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// ==============================
// GALERIA DE FOTOGRAFIAS
// ==============================

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");


// Abrir imagem ampliada

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const imagePath = item.getAttribute("data-image");

        lightboxImage.src = imagePath;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// Fechar imagem

function closeLightbox() {

    lightbox.classList.remove("active");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);


// Fechar clicando fora da imagem

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Fechar utilizando a tecla ESC

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// ==============================
// ANO AUTOMÁTICO NO RODAPÉ
// ==============================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ==============================
// ANIMAÇÃO SUAVE AO APARECER
// ==============================

const animatedElements = document.querySelectorAll(
    ".info-card, .formation-card, .project-card, .school-grid"
);

if ("IntersectionObserver" in window) {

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

    animatedElements.forEach(element => {

        element.classList.add("animate");

        observer.observe(element);

    });

}
