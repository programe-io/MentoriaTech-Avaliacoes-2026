
const pesquisa = document.getElementById("pesquisa");
const jogos = document.querySelectorAll(".game");
const filtros = document.querySelectorAll(".filtros button");

let categoria = "todos";
let favoritos = [];

// Pesquisa e filtros
function filtrar() {
    const texto = pesquisa.value.toLowerCase();
    let quantidade = 0;

    jogos.forEach(jogo => {
        const nome = jogo.dataset.nome;
        const tipo = jogo.dataset.tipo;

        const nomeCorreto = nome.includes(texto);
        const tipoCorreto =
            categoria === "todos" || tipo === categoria;

        const mostrar = nomeCorreto && tipoCorreto;

        jogo.style.display = mostrar ? "block" : "none";

        if (mostrar) quantidade++;
    });

    document.getElementById("contador").textContent =
        quantidade + (quantidade === 1 ? " jogo" : " jogos");
}

pesquisa.addEventListener("input", filtrar);

// Categorias
filtros.forEach(botao => {
    botao.addEventListener("click", () => {
        filtros.forEach(item => item.classList.remove("ativo"));

        botao.classList.add("ativo");
        categoria = botao.dataset.filtro;

        filtrar();
    });
});

// Favoritos
function favoritar(nome, botao) {
    if (favoritos.includes(nome)) {
        favoritos = favoritos.filter(item => item !== nome);
        botao.textContent = "♡";
    } else {
        favoritos.push(nome);
        botao.textContent = "♥";
    }

    atualizarFavoritos();
}

function atualizarFavoritos() {
    const lista = document.getElementById("listaFavoritos");

    if (favoritos.length === 0) {
        lista.innerHTML = "<p>Nenhum jogo salvo ainda.</p>";
        return;
    }

    lista.innerHTML = favoritos.map(nome =>
        `<div class="favorito-item">♥ ${nome}</div>`
    ).join("");
}

// Detalhes
function detalhes(nome) {
    document.getElementById("tituloModal").textContent = nome;

    document.getElementById("textoModal").textContent =
        "Você selecionou " + nome +
        ". Descubra mais sobre esse jogo no Nexus Games.";

    document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

document.getElementById("modal").addEventListener("click", event => {
    if (event.target.id === "modal") {
        fecharModal();
    }
});
