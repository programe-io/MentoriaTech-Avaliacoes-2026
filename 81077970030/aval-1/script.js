
// ADICIONAR NOVAS PUBLICAÇÕES
const formulario = document.getElementById("formPost");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const texto = document.getElementById("texto").value;

    const novoPost = document.createElement("article");

    novoPost.classList.add("post");

    novoPost.innerHTML = `
        <h3>${titulo}</h3>
        <p class="data">Publicado agora</p>
        <p>${texto}</p>
        <button class="curtir">Curtir (0)</button>
    `;

    document.getElementById("posts").prepend(novoPost);

    formulario.reset();
});

// CURTIR PUBLICAÇÕES
document.getElementById("posts").addEventListener("click", function(event) {
    if (event.target.classList.contains("curtir")) {

        let quantidade = Number(
            event.target.textContent.match(/\d+/)[0]
        );

        quantidade++;

        event.target.textContent = `Curtir (${quantidade})`;
    }
});

// PESQUISAR PUBLICAÇÕES
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {

    const termo = pesquisa.value.toLowerCase();

    const publicacoes = document.querySelectorAll(".post");

    publicacoes.forEach(function(post) {

        const conteudo = post.textContent.toLowerCase();

        if (conteudo.includes(termo)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });
});
