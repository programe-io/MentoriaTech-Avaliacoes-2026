
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vindo à Escola do Futuro!");
});

// BOTÃO SAIBA MAIS
function saibaMais() {
    alert("Seja bem-vindo à Escola do Futuro! 📚");
}

// MENSAGEM AO CLICAR NAS MATÉRIAS
const materias = document.querySelectorAll(".card");

materias.forEach(function(card) {
    card.addEventListener("click", function() {
        const titulo = card.querySelector("h3").textContent;

        alert("Você selecionou: " + titulo);
    });
});

// MENU DE NAVEGAÇÃO
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você acessou: " + link.textContent);
    });
});

// EFEITO DE BOAS-VINDAS NO SITE
const titulo = document.querySelector(".banner h2");

titulo.addEventListener("mouseenter", function() {
    titulo.style.transform = "scale(1.05)";
});

titulo.addEventListener("mouseleave", function() {
    titulo.style.transform = "scale(1)";
});

// ANO AUTOMÁTICO NO RODAPÉ
const rodape = document.querySelector("footer p");

rodape.textContent = "© " + new Date().getFullYear() +
    " Escola do Futuro - Todos os direitos reservados.";

