
// MENU RESPONSIVO

const botaoMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function() {

    menu.classList.toggle("ativo");

    if (menu.classList.contains("ativo")) {
        botaoMenu.textContent = "✕";
    } else {
        botaoMenu.textContent = "☰";
    }

});

// FECHAR MENU AO CLICAR EM UM LINK

const links = document.querySelectorAll(".menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("ativo");
        botaoMenu.textContent = "☰";

    });

});

// FORMULÁRIO DE PARTICIPAÇÃO

const formulario = document.getElementById("formulario");
const resposta = document.getElementById("resposta");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {

        resposta.textContent = "Preencha todos os campos!";
        resposta.style.color = "red";

        return;

    }

    resposta.textContent =
        "Obrigado, " + nome +
        "! Sua participação foi registrada nesta demonstração. 🌱";

    resposta.style.color = "#239447";

    formulario.reset();

});
