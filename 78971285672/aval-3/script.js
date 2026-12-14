
function curtir(botao) {
    const post = botao.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = parseInt(
        likes.textContent.replace(/\D/g, "")
    );

    if (botao.textContent === "🤍") {
        botao.textContent = "❤️";
        quantidade++;
    } else {
        botao.textContent = "🤍";
        quantidade--;
    }

    likes.textContent = quantidade.toLocaleString("pt-BR") + " curtidas";
}

function comentar() {
    const campo = document.querySelector(".comment-input");
    if (campo) campo.focus();
}

function enviarComentario(input) {
    const texto = input.value.trim();

    if (texto === "") return;

    const post = input.closest(".post");
    const comentarios = post.querySelector(".comments");

    const novoComentario = document.createElement("p");
    novoComentario.textContent = "Você: " + texto;

    comentarios.appendChild(novoComentario);

    input.value = "";
}

function criarPost() {
    const url = prompt("Digite o endereço da imagem:");

    if (!url) return;

    const post = document.createElement("article");
    post.className = "post";

    const imagem = document.createElement("img");
    imagem.className = "post-image";
    imagem.src = url;
    imagem.alt = "Nova publicação";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";
    cabecalho.textContent = "👤 Você";

    const acoes = document.createElement("div");
    acoes.className = "actions";

    const botao = document.createElement("button");
    botao.textContent = "🤍";
    botao.onclick = function() {
        curtir(botao);
    };

    acoes.appendChild(botao);

    const curtidas = document.createElement("p");
    curtidas.className = "likes";
    curtidas.textContent = "0 curtidas";

    const comentarios = document.createElement("div");
    comentarios.className = "comments";

    const campo = document.createElement("input");
    campo.className = "comment-input";
    campo.placeholder = "Adicione um comentário...";
    campo.onkeydown = function(event) {
        if (event.key === "Enter") {
            enviarComentario(campo);
        }
    };

    post.append(
        cabecalho,
        imagem,
        acoes,
        curtidas,
        comentarios,
        campo
    );

    document.getElementById("feed").prepend(post);
}
