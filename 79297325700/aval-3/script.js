
// Mensagem de boas-vindas no console
console.log("Bem-vindo ao Blog do Yuri!");

// Mostrar mensagem ao clicar nos links do menu
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Você acessou: " + link.textContent);
    });
});

// Atualizar automaticamente o ano do rodapé
const rodape = document.querySelector("footer span");

if (rodape) {
    rodape.textContent = "© " + new Date().getFullYear() + " Blog do Yuri.";
}

// Efeito de abertura das postagens
const postagens = document.querySelectorAll("article");

postagens.forEach(function(postagem) {
    postagem.addEventListener("mouseenter", function() {
        postagem.style.transition = "0.3s";
    });
});
