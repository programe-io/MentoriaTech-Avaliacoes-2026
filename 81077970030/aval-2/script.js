
// SELECIONAR ELEMENTOS
const formulario = document.getElementById("post-form");
const campoTexto = document.getElementById("post-text");
const feed = document.getElementById("feed");

// FUNÇÃO PARA CRIAR UMA PUBLICAÇÃO
function criarPost(texto) {

    const post = document.createElement("article");
    post.classList.add("post");

    // CABEÇALHO DO POST
    const cabecalho = document.createElement("div");
    cabecalho.classList.add("post-header");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = "D";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Débora";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora";

    usuario.append(nome, tempo);
    cabecalho.append(avatar, usuario);

    // TEXTO DA PUBLICAÇÃO
    const conteudo = document.createElement("p");
    conteudo.classList.add("post-text");
    conteudo.textContent = texto;

    // BOTÕES DE AÇÃO
    const acoes = document.createElement("div");
    acoes.classList.add("post-actions");

    const curtir = document.createElement("button");
    curtir.classList.add("like-btn");
    curtir.textContent = "Curtir (0)";

    const comentar = document.createElement("button");
    comentar.classList.add("comment-btn");
    comentar.textContent = "Comentar";

    acoes.append(curtir, comentar);

    // ÁREA DE COMENTÁRIOS
    const comentarios = document.createElement("div");
    comentarios.classList.add("comments");

    // MONTAR PUBLICAÇÃO
    post.append(
        cabecalho,
        conteudo,
        acoes,
        comentarios
    );

    return post;
}

// PUBLICAR NOVO POST
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novoPost = criarPost(texto);

    feed.prepend(novoPost);

    formulario.reset();

    alert("Publicação realizada com sucesso!");

});

// CURTIR E COMENTAR
feed.addEventListener("click", function(event) {

    // BOTÃO CURTIR
    if (event.target.classList.contains("like-btn")) {

        const botao = event.target;

        const curtidas = Number(
            botao.textContent.match(/\d+/)[0]
        );

        if (botao.classList.contains("liked")) {

            botao.textContent = `Curtir (${curtidas - 1})`;
            botao.classList.remove("liked");

        } else {

            botao.textContent = `Curtir (${curtidas + 1})`;
            botao.classList.add("liked");

        }
    }

    // BOTÃO COMENTAR
    if (event.target.classList.contains("comment-btn")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const post = event.target.closest(".post");

            const areaComentarios =
                post.querySelector(".comments");

            const novoComentario =
                document.createElement("p");

            novoComentario.classList.add("comment");
            novoComentario.textContent =
                "Débora: " + comentario.trim();

            areaComentarios.appendChild(novoComentario);

        }
    }

});
