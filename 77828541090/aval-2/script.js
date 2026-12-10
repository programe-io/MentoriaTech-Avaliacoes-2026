
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Site Política e Cidadania carregado!");

});

// CURIOSIDADES SOBRE POLÍTICA
const curiosidades = [
    "A democracia permite que os cidadãos participem das decisões políticas.",
    "O Brasil possui três poderes: Executivo, Legislativo e Judiciário.",
    "A Constituição Federal brasileira foi promulgada em 1988.",
    "O voto é uma das principais formas de participação política.",
    "Os cidadãos podem acompanhar e fiscalizar as ações do governo."
];

let indice = 0;

function mostrarCuriosidade() {
    const elemento = document.getElementById("curiosidade");

    elemento.textContent = curiosidades[indice];

    indice++;

    if (indice >= curiosidades.length) {
        indice = 0;
    }
}

// MENU RESPONSIVO
function abrirMenu() {
    const menu = document.querySelector("nav");

    menu.classList.toggle("ativo");
}

// ANIMAÇÃO DOS CARDS
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseenter", function() {
        card.style.transition = "0.3s";
    });
});

// DATA ATUAL NO CONSOLE
const dataAtual = new Date();

console.log("Data atual:", dataAtual.toLocaleDateString("pt-BR"));
