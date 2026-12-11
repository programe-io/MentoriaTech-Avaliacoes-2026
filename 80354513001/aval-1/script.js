const dados = [
    {
        titulo: "Um filme que me surpreendeu",
        texto: "Uma história pode surpreender pelo ponto de vista e pelo seu final."
    },
    {
        titulo: "Um personagem marcante",
        texto: "As escolhas dos personagens ajudam a entender os conflitos da história."
    },
    {
        titulo: "A música em uma cena",
        texto: "A trilha sonora pode transformar completamente uma cena."
    }
];

const area = document.getElementById("artigos");

dados.forEach((post, i) => {
    area.innerHTML += `
        <article>
            <img src="imagens/post-${i + 1}.svg"
                alt="${post.titulo}">

            <h2>${post.titulo}</h2>
            <p>${post.texto}</p>

            <p class="mais" hidden>
                Continue acompanhando o blog para descobrir
                mais curiosidades sobre filmes e séries.
            </p>

            <button onclick="lerMais(this)">Ler mais</button>
            <button onclick="curtir(this)">Curtir</button>
        </article>
    `;
});

function curtir(botao) {
    if (botao.textContent == "Curtir") {
        botao.textContent = "❤️ Curtido";
    } else {
        botao.textContent = "Curtir";
    }
}

function lerMais(botao) {
    let artigo = botao.closest("article");
    let texto = artigo.querySelector(".mais");

    texto.hidden = !texto.hidden;

    botao.textContent = texto.hidden
        ? "Ler mais"
        : "Ler menos";
}

function pesquisar() {
    let busca = document.getElementById("busca")
        .value.toLowerCase();

    document.querySelectorAll("article").forEach(artigo => {
        artigo.hidden = !artigo.textContent
            .toLowerCase().includes(busca);
    });
}

function mudarTema() {
    document.body.classList.toggle("escuro");
}