
// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", function () {

    // Seleciona os elementos
    const publishButton = document.getElementById("publishButton");
    const postInput = document.getElementById("postInput");
    const feed = document.getElementById("feed");

    // Criar uma nova publicação
    publishButton.addEventListener("click", function () {

        const texto = postInput.value.trim();

        if (texto === "") {
            alert("Digite alguma coisa antes de publicar!");
            return;
        }

        // Criar artigo
        const novoPost = document.createElement("article");
        novoPost.classList.add("post");

        // Cabeçalho da publicação
        const cabecalho = document.createElement("div");
        cabecalho.classList.add("post-header");

        const avatar = document.createElement("div");
        avatar.classList.add("avatar");
        avatar.textContent = "W";

        const usuario = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = "Wallas Gabriel";

        const tempo = document.createElement("span");
        tempo.textContent = "Agora";

        usuario.appendChild(nome);
        usuario.appendChild(tempo);

        cabecalho.appendChild(avatar);
        cabecalho.appendChild(usuario);

        // Texto da publicação
        const textoPost = document.createElement("div");
        textoPost.classList.add("post-text");
        textoPost.textContent = texto;

        // Área de ações
        const acoes = document.createElement("div");
        acoes.classList.add("post-actions");

        const curtir = document.createElement("button");
        curtir.classList.add("like-button");
        curtir.textContent = "Curtir";

        const comentar = document.createElement("button");
        comentar.classList.add("comment-button");
        comentar.textContent = "Comentar";

        acoes.appendChild(curtir);
        acoes.appendChild(comentar);

        // Área de comentários
        const comentarios = document.createElement("div");
        comentarios.classList.add("comments");

        // Montagem do artigo
        novoPost.appendChild(cabecalho);
        novoPost.appendChild(textoPost);
        novoPost.appendChild(acoes);
        novoPost.appendChild(comentarios);

        // Adiciona no início do feed
        feed.prepend(novoPost);

        // Limpa o campo
        postInput.value = "";

    });

    // Curtir e comentar usando delegação de eventos
    feed.addEventListener("click", function (event) {

        const botao = event.target;

        // Curtir publicação
        if (botao.classList.contains("like-button")) {

            if (botao.classList.contains("curtido")) {
                botao.classList.remove("curtido");
                botao.textContent = "Curtir";
            } else {
                botao.classList.add("curtido");
                botao.textContent = "Curtido ❤️";
            }

        }

        // Comentar publicação
        if (botao.classList.contains("comment-button")) {

            const comentario = prompt("Digite seu comentário:");

            if (comentario && comentario.trim() !== "") {

                const artigo = botao.closest(".post");
                const areaComentarios = artigo.querySelector(".comments");

                const novoComentario = document.createElement("div");
                novoComentario.classList.add("comment-item");

                novoComentario.textContent =
                    "Wallas Gabriel: " + comentario.trim();

                areaComentarios.appendChild(novoComentario);

            }

        }

    });

    console.log("Mini Feed carregado com sucesso!");

});
