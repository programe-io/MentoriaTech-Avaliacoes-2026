
// Selecionando os elementos
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

// Abrir e fechar o menu
menuButton.addEventListener("click", function() {

    menu.classList.toggle("active");

});

// Fechar o menu ao clicar em um link
const links = document.querySelectorAll(".menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("active");

    });

});
