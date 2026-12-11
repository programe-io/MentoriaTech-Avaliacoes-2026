const dados = [
    {
        titulo: "Estudo de cores",
        texto: "Testei uma nova combinação de cores neste desenho.",
        imagem: "imagens/post-1.svg"
    },
    {
        titulo: "Do rascunho à arte",
        texto: "Cada etapa do desenho trouxe uma nova descoberta.",
        imagem: "imagens/post-2.svg"
    },
    {
        titulo: "Caderno aberto",
        texto: "Um caderno aberto é um convite para criar.",
        imagem: "imagens/post-3.svg"
    }
];

const feed = document.getElementById("feed");

// Criar estrutura da publicação

function criarPost(titulo, texto, imagem) {

    let post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="usuario">

            <img src="imagens/post-3.svg" alt="Perfil">

            <div>
                <strong>josecaua</strong>
                <small>Agora</small>
            </div>

        </div>

        <img class="foto" alt="Obra de arte">

        <div class="conteudo">

            <div class="acoes">

                <button onclick="curtir(this)"
                    aria-label="Curtir">🤍</button>

                <button onclick="focarComentario(this)"
                    aria-label="Comentar">💬</button>

                <button onclick="salvar(this)"
                    aria-label="Salvar">🔖</button>

            </div>

            <p class="curtidas">0 curtidas</p>

            <h3></h3>

            <p class="legenda"></p>

            <div class="comentarios"></div>

            <div class="comentar">

                <input placeholder="Adicione um comentário...">

                <button onclick="comentar(this)">
                    Publicar
                </button>

            </div>

        </div>
    `;

    post.querySelector(".foto").src = imagem;

    post.querySelector("h3").textContent = titulo;

    post.querySelector(".legenda").textContent =
        "josecaua: " + texto;

    return post;
}

// Carregar publicações iniciais

dados.forEach(item => {

    let post = criarPost(
        item.titulo,
        item.texto,
        item.imagem
    );

    feed.appendChild(post);
});

// Criar uma nova publicação

function publicar() {

    let campo = document.getElementById("texto");
    let arquivo = document.getElementById("foto");

    if (campo.value.trim() == "") {
        alert("Escreva uma legenda!");
        return;
    }

    let imagem = "imagens/post-1.svg";

    if (arquivo.files.length > 0) {
        imagem = URL.createObjectURL(arquivo.files[0]);
    }

    let post = criarPost(
        "Nova publicação",
        campo.value,
        imagem
    );

    feed.prepend(post);

    campo.value = "";
    arquivo.value = "";

    document.getElementById("busca").value = "";

    pesquisar();
    atualizarQuantidade();
}

// Curtir publicação

function curtir(botao) {

    let post = botao.closest(".post");

    let curtidas = post.querySelector(".curtidas");

    if (botao.textContent == "🤍") {

        botao.textContent = "❤️";
        curtidas.textContent = "1 curtida";

    } else {

        botao.textContent = "🤍";
        curtidas.textContent = "0 curtidas";

    }
}

// Salvar publicação

function salvar(botao) {

    if (botao.textContent == "🔖") {

        botao.textContent = "✅";

    } else {

        botao.textContent = "🔖";

    }
}

// Selecionar campo de comentário

function focarComentario(botao) {

    let post = botao.closest(".post");

    post.querySelector("input").focus();
}

// Adicionar comentário

function comentar(botao) {

    let post = botao.closest(".post");
    let campo = post.querySelector("input");

    if (campo.value.trim() == "") return;

    let comentario = document.createElement("p");

    comentario.textContent = "josecaua: " + campo.value;

    post.querySelector(".comentarios")
        .appendChild(comentario);

    campo.value = "";
}

// Seguir perfil

function seguir(botao) {

    if (botao.textContent.trim() == "Seguir") {

        botao.textContent = "Seguindo";

    } else {

        botao.textContent = "Seguir";

    }
}

// Abrir story

function abrirStory(imagem) {

    document.getElementById("imagemStory").src = imagem;

    document.getElementById("story").showModal();
}

// Fechar story

function fecharStory() {

    document.getElementById("story").close();
}

// Pesquisar publicações

function pesquisar() {

    let busca = document.getElementById("busca")
        .value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {

        post.hidden = !post.textContent
            .toLowerCase().includes(busca);

    });
}

// Atualizar quantidade de publicações

function atualizarQuantidade() {

    let quantidade = document.querySelectorAll(".post").length;

    document.getElementById("quantidade").textContent =
        quantidade;
}