
// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", function () {

    // Mensagem no console
    console.log("Meu Blog foi carregado com sucesso!");

    // Seleciona os artigos
    const artigos = document.querySelectorAll(".post");

    // Adiciona efeito nos artigos
    artigos.forEach(function (artigo) {

        artigo.addEventListener("mouseenter", function () {
            artigo.style.transform = "scale(1.02)";
            artigo.style.transition = "0.3s";
        });

        artigo.addEventListener("mouseleave", function () {
            artigo.style.transform = "scale(1)";
        });

    });

    // Seleciona os links do menu
    const linksMenu = document.querySelectorAll("nav a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {
            console.log("Você clicou em: " + link.textContent);
        });

    });

    // Mensagem de boas-vindas
    console.log("Bem-vindo ao Meu Blog!");

    // Botões Leia Mais
    const botoes = document.querySelectorAll(".ler-mais");

    botoes.forEach(function (botao) {

        botao.addEventListener("click", function () {
            console.log("Você selecionou um artigo!");
        });

    });

});
