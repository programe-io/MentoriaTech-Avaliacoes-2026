
function irParaArtigos() {
    document.getElementById("artigos").scrollIntoView({
        behavior: "smooth"
    });
}

// Pesquisa de artigos
const campoPesquisa = document.getElementById("pesquisa");

campoPesquisa.addEventListener("input", function() {

    const pesquisa = campoPesquisa.value.toLowerCase();

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const texto = post.innerText.toLowerCase();

        post.style.display = texto.includes(pesquisa)
            ? "block"
            : "none";

    });

});

// Abrir artigo
function lerArtigo(titulo) {
    alert("Você selecionou o artigo: " + titulo);
}
