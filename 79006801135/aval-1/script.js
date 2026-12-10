
function pesquisar() {
    const busca = document
        .getElementById("busca")
        .value.toLowerCase()
        .trim();

    const noticias = document.querySelectorAll(".card");
    let encontradas = 0;

    noticias.forEach(function(noticia) {
        const conteudo = noticia.innerText.toLowerCase();

        if (conteudo.includes(busca)) {
            noticia.style.display = "block";
            encontradas++;
        } else {
            noticia.style.display = "none";
        }
    });

    if (encontradas === 0) {
        alert("Nenhuma notícia encontrada!");
    }
}

function lerNoticia(botao) {
    const card = botao.closest(".card");
    const titulo = card.querySelector("h3").textContent;
    const resumo = card.querySelector("p").textContent;

    alert(
        "PORTAL NEWS 📰\n\n" +
        titulo + "\n\n" + resumo
    );
}

document.getElementById("busca")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            pesquisar();
        }
    });
