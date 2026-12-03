
/* MENU RESPONSIVO */

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
    menu.classList.toggle("ativo");

    if (menu.classList.contains("ativo")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

/* FECHAR MENU AO CLICAR EM UM LINK */

const links = document.querySelectorAll("#menu a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("ativo");
        menuBtn.textContent = "☰";
    });
});

/* MENSAGEM NO CONSOLE */

console.log("Bem-vindo ao projeto Meu Blog!");

/* ANIMAÇÃO DOS CAPÍTULOS */

const capitulos = document.querySelectorAll(".capitulo");

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
        }
    });
}, {
    threshold: 0.1
});

capitulos.forEach(function (capitulo) {
    observador.observe(capitulo);
});
