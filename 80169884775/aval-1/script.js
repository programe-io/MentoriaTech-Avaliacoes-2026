
// MENU RESPONSIVO

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function() {

    menu.classList.toggle("ativo");

    const aberto = menu.classList.contains("ativo");

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

});


// PESQUISA DE ARTIGOS

const campoPesquisa = document.getElementById("campoPesquisa");

const artigos = document.querySelectorAll(".card-artigo");

const mensagem = document.getElementById("mensagemPesquisa");

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value.toLowerCase();

    let encontrados = 0;

    artigos.forEach(function(artigo) {

        const titulo = artigo.querySelector("h3")
            .textContent.toLowerCase();

        if (titulo.includes(pesquisa)) {

            artigo.style.display = "block";
            encontrados++;

        } else {

            artigo.style.display = "none";

        }

    });

    if (encontrados === 0) {
        mensagem.textContent = "Nenhum artigo encontrado.";
    } else {
        mensagem.textContent = "";
    }

});
