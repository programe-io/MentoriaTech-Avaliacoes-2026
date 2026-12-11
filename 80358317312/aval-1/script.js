const dados = [
    {
        titulo: "Uma receita da minha família",
        texto: "As receitas de família guardam memórias e tradições.",
        mais: "O cuscuz é um exemplo de alimento presente na mesa de muitas famílias nordestinas."
    },
    {
        titulo: "Ingredientes regionais",
        texto: "Milho, mandioca e coco estão presentes em diversos pratos.",
        mais: "Esses ingredientes são utilizados no preparo de tapiocas, bolos e outras receitas."
    },
    {
        titulo: "Uma sobremesa fácil",
        texto: "Frutas da estação podem ser utilizadas em deliciosas sobremesas.",
        mais: "Uma salada de frutas é uma opção simples e saborosa."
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
                ${post.mais}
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