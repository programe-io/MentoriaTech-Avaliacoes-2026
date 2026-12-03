
// Mensagem de boas-vindas no console
console.log("Bem-vindo ao Meu Blog!");

// Seleciona todos os links dos artigos
const linksArtigos = document.querySelectorAll("article a");

// Adiciona um evento de clique em cada link
linksArtigos.forEach(function(link) {

    link.addEventListener("click", function(event) {

        // Impede o comportamento padrão do link
        event.preventDefault();

        // Exibe uma mensagem
        alert("Em breve você poderá acessar este artigo!");

    });

});
