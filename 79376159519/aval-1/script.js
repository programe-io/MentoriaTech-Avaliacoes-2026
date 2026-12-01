
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    alert("Bem-vindo ao Meu Blog!");
});

// Menu de navegação
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você clicou em: " + link.textContent);
    });
});

// Mensagem ao clicar nos artigos
const artigos = document.querySelectorAll(".post");

artigos.forEach(function(artigo) {
    artigo.addEventListener("click", function() {
        console.log("Você selecionou um artigo!");
    });
});
