
// Selecionar o botão do menu
const menuBtn = document.getElementById("menuBtn");

// Selecionar o menu de navegação
const menu = document.getElementById("menu");

// Abrir e fechar o menu
menuBtn.addEventListener("click", function() {

    menu.classList.toggle("ativo");

});

// Fechar o menu ao clicar em um link
const links = document.querySelectorAll("#menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {
        menu.classList.remove("ativo");
    });

});

// Atualizar o ano automaticamente
const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();
