
// SELECIONAR O BOTÃO E O MENU

const botao = document.getElementById("botaoMenu");
const menu = document.getElementById("menu");

// ABRIR E FECHAR O MENU

botao.addEventListener("click", function() {

    menu.classList.toggle("ativo");

    if (menu.classList.contains("ativo")) {
        botao.textContent = "✕";
        botao.setAttribute("aria-label", "Fechar menu");
    } else {
        botao.textContent = "☰";
        botao.setAttribute("aria-label", "Abrir menu");
    }

});

// FECHAR O MENU AO CLICAR EM UM LINK

const links = document.querySelectorAll("#menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("ativo");

        botao.textContent = "☰";
        botao.setAttribute("aria-label", "Abrir menu");

    });

});
