
// BOTÃO SEGUIR

function seguir() {

    const botao = document.querySelector(".follow-btn");

    if (botao.textContent === "Seguir") {

        botao.textContent = "Seguindo";
        botao.style.background = "#16803b";

        alert("Você começou a seguir @futebol.zone! ⚽");

    } else {

        botao.textContent = "Seguir";
        botao.style.background = "#0095f6";

        alert("Você deixou de seguir @futebol.zone.");

    }

}


// INTERAÇÃO COM AS PUBLICAÇÕES

const publicacoes = document.querySelectorAll(".posts img");

publicacoes.forEach(function (imagem, index) {

    imagem.addEventListener("click", function () {

        alert(
            "⚽ Publicação " + (index + 1) +
            "\nVocê está visualizando uma publicação do Futebol Zone!"
        );

    });

});


// INTERAÇÃO COM OS DESTAQUES

const destaques = document.querySelectorAll(".highlight");

destaques.forEach(function (destaque) {

    destaque.addEventListener("click", function () {

        const nome = destaque.querySelector("p").textContent;

        alert("Você abriu o destaque: " + nome + " ⚽");

    });

    destaque.style.cursor = "pointer";

});


// MENSAGEM DE BOAS-VINDAS

window.addEventListener("load", function () {

    console.log("⚽ Bem-vindo ao FUTEBOL ZONE!");

});


// EFEITO NO MENU

const links = document.querySelectorAll(".menu a");

links.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Você selecionou: " + link.textContent.trim());

    });

});
