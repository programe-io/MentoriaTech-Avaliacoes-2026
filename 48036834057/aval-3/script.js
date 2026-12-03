
// ===================================
// 1. MODO ESCURO E CLARO
// ===================================

const tema = document.getElementById("tema");

tema.addEventListener("click", () => {

    document.body.classList.toggle("tema-claro");

    const modoClaro = document.body.classList.contains("tema-claro");

    tema.textContent = modoClaro ? "☀️ Tema" : "🌙 Tema";

    localStorage.setItem("tema", modoClaro ? "claro" : "escuro");

});

// Recuperar tema salvo
if (localStorage.getItem("tema") === "claro") {
    document.body.classList.add("tema-claro");
    tema.textContent = "☀️ Tema";
}


// ===================================
// 2. FORMULÁRIO DE CONTATO
// ===================================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const resultado = document.getElementById("resultado");

    resultado.textContent =
        "Obrigado, " + nome + "! Sua mensagem foi preenchida com sucesso.";

    formulario.reset();

    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Mensagem:", mensagem);

});


// ===================================
// 3. ANIMAÇÃO AO ROLAR A PÁGINA
// ===================================

const elementos = document.querySelectorAll(
    ".card, .projeto, .numero, .sobre h2"
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";

            observador.unobserve(entrada.target);
        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(30px)";
    elemento.style.transition = "all 0.7s ease";

    observador.observe(elemento);

});


// ===================================
// 4. EFEITO NOS CARTÕES
// ===================================

const cartoes = document.querySelectorAll(".card, .projeto");

cartoes.forEach((cartao) => {

    cartao.addEventListener("mouseenter", () => {
        cartao.style.cursor = "pointer";
    });

    cartao.addEventListener("mouseleave", () => {
        cartao.style.cursor = "default";
    });

});


// ===================================
// 5. MENU DE NAVEGAÇÃO
// ===================================

const links = document.querySelectorAll("nav a");

links.forEach((link) => {

    link.addEventListener("click", () => {

        links.forEach((item) => {
            item.style.color = "";
        });

        link.style.color = "#38bdf8";

    });

});


// ===================================
// 6. EFEITO DE DIGITAÇÃO
// ===================================

const titulo = document.querySelector(".inicio-texto h1");

const textoOriginal = titulo.innerHTML;

titulo.style.opacity = "0";

window.addEventListener("load", () => {

    titulo.style.opacity = "1";
    titulo.style.transition = "opacity 1s ease";

});


// ===================================
// 7. ANO AUTOMÁTICO NO RODAPÉ
// ===================================

const direitos = document.querySelector(".direitos");

if (direitos) {

    direitos.textContent =
        "© " + new Date().getFullYear() +
        " TechZone - Todos os direitos reservados.";

}


// ===================================
// 8. MENSAGEM NO CONSOLE
// ===================================

console.log("🚀 TechZone iniciado com sucesso!");

console.log("HTML carregado.");
console.log("CSS conectado.");
console.log("JavaScript funcionando.");
