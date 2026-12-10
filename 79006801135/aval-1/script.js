
function buscarNoticia() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const noticias = document.querySelectorAll(".noticia");

    noticias.forEach(function(noticia) {
        const texto = noticia.innerText.toLowerCase();

        if (texto.includes(pesquisa)) {
            noticia.style.display = "block";
        } else {
            noticia.style.display = "none";
        }
    });
}

function lerNoticia(titulo) {
    alert("Você selecionou: " + titulo +
        "\nEm breve, teremos a notícia completa!");
}
