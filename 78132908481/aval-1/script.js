
// Função para mostrar mais conteúdo
function lerMais(botao) {

    const texto = botao.nextElementSibling;

    if (texto.style.display === "block") {

        texto.style.display = "none";
        botao.innerText = "Ler mais";

    } else {

        texto.style.display = "block";
        botao.innerText = "Ler menos";

    }
}

// Sistema de pesquisa
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {

    const termo = pesquisa.value.toLowerCase();

    const publicacoes = document.querySelectorAll(".post");

    publicacoes.forEach(function(post) {

        const conteudo = post.innerText.toLowerCase();

        if (conteudo.includes(termo)) {

            post.style.display = "block";

        } else {

            post.style.display = "none";

        }

    });

});
