// SELECIONAR ELEMENTOS

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// ABRIR E FECHAR MENU

menuBtn.addEventListener("click", function() {

    menu.classList.toggle("ativo");

});

// FECHAR MENU AO CLICAR EM UM LINK

const links = menu.querySelectorAll("a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("ativo");

    });

});

// ATUALIZAR ANO AUTOMATICAMENTE

document.getElementById("ano").textContent =
    new Date().getFullYear();