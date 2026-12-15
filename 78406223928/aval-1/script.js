
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
});

// Interação com os links dos artigos
const links = document.querySelectorAll("article a");

links.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        alert("Obrigado pelo interesse em nosso artigo! Em breve teremos mais conteúdos.");
    });
});
