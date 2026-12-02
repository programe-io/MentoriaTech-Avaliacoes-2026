
// MOSTRAR O ANO ATUAL NO RODAPÉ
const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();


// PESQUISAR ARTIGOS
const pesquisa = document.getElementById("pesquisa");

const posts = document.querySelectorAll(".post");

pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase();

    posts.forEach(function(post) {

        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(texto)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });

});
