
// Função para pesquisar artigos

function buscarPosts() {

    const busca = document
        .getElementById("busca")
        .value
        .toLowerCase()
        .trim();

    const posts = document.querySelectorAll(".post");

    const semResultados = document.getElementById("semResultados");

    let encontrados = 0;

    posts.forEach(function(post) {

        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(busca)) {

            post.style.display = "block";

            encontrados++;

        } else {

            post.style.display = "none";

        }

    });

    semResultados.hidden = encontrados > 0;
}

// Pesquisar também ao pressionar Enter

document.getElementById("busca").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        buscarPosts();
    }

});

// Função para expandir o artigo

function lerMais(event, link) {

    event.preventDefault();

    const post = link.closest(".post");

    const extra = post.querySelector(".extra");

    if (extra.hidden) {

        extra.hidden = false;

        link.textContent = "Ler menos";

    } else {

        extra.hidden = true;

        link.textContent = "Ler mais";

    }

}
