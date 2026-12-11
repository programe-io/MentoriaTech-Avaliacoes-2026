const dados = [
    {
        titulo: "Minha leitura da semana",
        texto: "Separei um momento para ler. Qual foi sua última leitura?"
    },
    {
        titulo: "Personagem em destaque",
        texto: "Vamos conversar sobre nossos personagens favoritos."
    },
    {
        titulo: "Próxima leitura",
        texto: "Qual livro você recomenda para nosso clube de leitura?"
    }
];

const feed = document.getElementById("publicacoes");

function criarPost(titulo, texto, imagem) {

    let post = document.createElement("article");

    post.className = "card";

    post.innerHTML = `
        <strong>📚 José Kaun</strong>

        <img src="${imagem}" alt="Publicação sobre leitura">

        <h2></h2>
        <p class="texto"></p>

        <div class="acoes">
            <button onclick="curtir(this)">Curtir</button>
            <button onclick="salvar(this)">Salvar</button>
            <button onclick="focarComentario(this)">Comentar</button>
        </div>

        <div class="comentarios"></div>

        <div class="comentar">
            <input placeholder="Escreva um comentário">
            <button onclick="comentar(this)">Enviar</button>
        </div>
    `;

    post.querySelector("h2").textContent = titulo;
    post.querySelector(".texto").textContent = texto;

    return post;
}

// Publicações iniciais

dados.forEach((item, i) => {

    let post = criarPost(
        item.titulo,
        item.texto,
        `imagens/post-${i + 1}.svg`
    );

    feed.appendChild(post);
});

// Criar publicação

function publicar() {

    let campo = document.getElementById("texto");

    if (campo.value.trim() == "") {
        alert("Escreva uma publicação!");
        return;
    }

    let post = criarPost(
        "Nova publicação",
        campo.value,
        "imagens/post-1.svg"
    );

    feed.prepend(post);

    campo.value = "";

    document.getElementById("busca").value = "";

    pesquisar();
}

// Curtir publicação

function curtir(botao) {
    botao.textContent = botao.textContent == "Curtir"
        ? "❤️ Curtido"
        : "Curtir";
}

// Salvar publicação

function salvar(botao) {
    botao.textContent = botao.textContent == "Salvar"
        ? "Salvo"
        : "Salvar";
}

// Seguir perfil

function seguir(botao) {
    botao.textContent = botao.textContent == "Seguir"
        ? "Seguindo"
        : "Seguir";
}

// Selecionar campo de comentário

function focarComentario(botao) {
    botao.closest("article").querySelector("input").focus();
}

// Adicionar comentário

function comentar(botao) {

    let post = botao.closest("article");
    let campo = post.querySelector("input");

    if (campo.value.trim() == "") return;

    let comentario = document.createElement("p");

    comentario.textContent = "José Kaun: " + campo.value;

    post.querySelector(".comentarios")
        .appendChild(comentario);

    campo.value = "";
}

// Pesquisar publicações

function pesquisar() {

    let busca = document.getElementById("busca")
        .value.toLowerCase();

    document.querySelectorAll("#publicacoes article")
        .forEach(post => {

            post.hidden = !post.textContent
                .toLowerCase().includes(busca);

        });
}