
// Mensagem de boas-vindas
alert("Bem-vindo ao Meu Blog!");

// Selecionar o título do blog
const titulo = document.querySelector("header h1");

// Mudar a cor do título ao clicar
titulo.addEventListener("click", function() {
    titulo.style.color = "#ffcc00";
});

// Mensagem no console
console.log("Meu Blog está funcionando!");

// Interação com os artigos
const artigos = document.querySelectorAll("article");

artigos.forEach(function(artigo) {
    artigo.addEventListener("click", function() {
        alert("Você clicou em uma postagem do Meu Blog!");
    });
});