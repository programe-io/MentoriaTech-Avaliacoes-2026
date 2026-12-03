// ===================================
// TECHZONE - JAVASCRIPT
// ===================================

// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", () => {
    console.log("🚀 TechZone carregado com sucesso!");

    console.log("Bem-vindo ao universo TechZone!");
});


// BOTÃO EXPLORAR
function explorar() {
    const servicos = document.querySelector("#servicos");

    if (servicos) {
        servicos.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// BOTÃO DE CONTATO
function contato() {
    alert("📩 Obrigado pelo interesse! Entre em contato conosco em breve.");
}


// ANIMAÇÃO DOS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });

});


// EFEITO NO HEADER
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.style.opacity = "0.9";
    } else {
        header.style.opacity = "1";
    }

});


// ANIMAÇÃO AO APARECER NA TELA
const elementos = document.querySelectorAll(
    ".card, .project-box, .contact"
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});


// ANO AUTOMÁTICO NO RODAPÉ
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} TechZone. Todos os direitos reservados.`;
}


// EFEITO DE CLIQUE NOS BOTÕES
document.querySelectorAll("button").forEach(botao => {

    botao.addEventListener("click", () => {

        botao.style.transform = "scale(0.95)";

        setTimeout(() => {
            botao.style.transform = "";
        }, 150);

    });

});


// ANIMAÇÃO DE ENTRADA
document.body.classList.add("carregado");