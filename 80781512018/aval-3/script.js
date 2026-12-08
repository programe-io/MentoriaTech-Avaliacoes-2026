
// Mensagem de boas-vindas
console.log("Bem-vindo ao Geek Zone!");

// Exibe uma mensagem ao clicar nos títulos dos artigos
const artigos = document.querySelectorAll("article");

artigos.forEach(function(artigo) {
    artigo.addEventListener("click", function() {
            alert("Você selecionou: " + artigo.querySelector("h3").textContent);
                });
                });
                