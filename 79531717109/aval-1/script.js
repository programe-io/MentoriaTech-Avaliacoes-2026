
// Pesquisa de artigos
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {
    const termo = pesquisa.value.toLowerCase();

    const artigos = document.querySelectorAll(".post");

    artigos.forEach(function(artigo) {
        const conteudo = artigo.textContent.toLowerCase();

        if (conteudo.includes(termo)) {
            artigo.style.display = "block";
        } else {
            artigo.style.display = "none";
        }
    });
});

// Botão de leitura
function lerMais(botao) {
    const artigo = botao.parentElement;
    const titulo = artigo.querySelector("h3").textContent;

    alert("Você selecionou o artigo: " + titulo);
}
