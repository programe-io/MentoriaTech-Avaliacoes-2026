
const jogos = document.querySelectorAll(".jogo");

const campoPesquisa = document.getElementById("campoPesquisa");

const mensagemVazia = document.getElementById("mensagemVazia");

// ABRIR JOGO

function abrirJogo(nome) {
    alert("Você selecionou o jogo: " + nome);
}

// ENTRAR NA PLATAFORMA

function entrar() {
    alert("Bem-vindo ao PlayHub!");
}

// PESQUISAR JOGOS

function pesquisarJogos() {

    const pesquisa = campoPesquisa.value
        .toLowerCase()
        .trim();

    let encontrados = 0;

    jogos.forEach(jogo => {

        const nome = jogo.dataset.nome.toLowerCase();

        if (nome.includes(pesquisa)) {
            jogo.style.display = "block";
            encontrados++;
        } else {
            jogo.style.display = "none";
        }

    });

    mensagemVazia.hidden = encontrados > 0;
}

// FILTRAR CATEGORIAS

function filtrarCategoria(categoria) {

    let encontrados = 0;

    jogos.forEach(jogo => {

        const tipo = jogo.dataset.categoria;

        if (categoria === "todos" || tipo === categoria) {
            jogo.style.display = "block";
            encontrados++;
        } else {
            jogo.style.display = "none";
        }

    });

    campoPesquisa.value = "";

    mensagemVazia.hidden = encontrados > 0;
}

// PESQUISA AUTOMÁTICA

campoPesquisa.addEventListener("input", pesquisarJogos);
