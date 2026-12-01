
function jogar(nome) {
    alert("Você selecionou o jogo: " + nome);
}

function filtrar(categoria) {
    const jogos = document.querySelectorAll(".jogo");

    jogos.forEach(jogo => {
        const tipo = jogo.dataset.categoria;

        if (categoria === "todos" || tipo === categoria) {
            jogo.classList.remove("escondido");
        } else {
            jogo.classList.add("escondido");
        }
    });
}

// Sistema de pesquisa
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {
    const texto = pesquisa.value.toLowerCase();
    const jogos = document.querySelectorAll(".jogo");

    jogos.forEach(jogo => {
        const nome = jogo.querySelector("h3")
            .textContent.toLowerCase();

        if (nome.includes(texto)) {
            jogo.classList.remove("escondido");
        } else {
            jogo.classList.add("escondido");
        }
    });
});
