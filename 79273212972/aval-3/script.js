
// Mensagem de boas-vindas
console.log("Bem-vindo ao Blog do Luindembergue!");

// Selecionar os links do menu
const links = document.querySelectorAll("nav a");

// Mostrar no console quando clicar
links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Você acessou: " + link.textContent);

    });

});

// Atualizar o ano automaticamente
const rodape = document.querySelector("footer span");

if (rodape) {

    rodape.textContent =
        "© " + new Date().getFullYear() +
        " Blog do Luindembergue. Feito com personalidade.";

}

// Efeito nas postagens
const postagens = document.querySelectorAll("article");

postagens.forEach(function(postagem) {

    postagem.addEventListener("mouseenter", function() {

        postagem.style.transition = "0.3s";
        postagem.style.transform = "translateY(-3px)";

    });

    postagem.addEventListener("mouseleave", function() {

        postagem.style.transform = "translateY(0)";

    });

});
