
// SELECIONANDO OS ELEMENTOS

const postInput = document.getElementById("postInput");
const publishButton = document.getElementById("publishButton");
const feed = document.querySelector(".feed");

// FUNÇÃO PARA PUBLICAR

publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    // CRIANDO UMA NOVA POSTAGEM

    const novaPostagem = document.createElement("article");

    novaPostagem.classList.add("post");

    novaPostagem.innerHTML = `
        <div class="post-header">

            <div class="avatar">M</div>

            <div class="user-info">
                <strong>Maria</strong>
                <span>Agora mesmo</span>
            </div>

        </div>

        <p class="post-text"></p>

        <div class="post-actions">

            <button class="like-button">
                ♡ Curtir
            </button>

            <button class="comment-button">
                Comentar
            </button>

        </div>

        <div class="comments"></div>
    `;

    novaPostagem.querySelector(".post-text").textContent = texto;

    feed.insertBefore(novaPostagem, feed.children[1]);

    postInput.value = "";

});

// CURTIR E COMENTAR

feed.addEventListener("click", function(event) {

    // CURTIR PUBLICAÇÃO

    if (event.target.classList.contains("like-button")) {

        const botao = event.target;

        if (botao.classList.contains("liked")) {

            botao.classList.remove("liked");
            botao.textContent = "♡ Curtir";

        } else {

            botao.classList.add("liked");
            botao.textContent = "♥ Curtido";

        }

    }

    // COMENTAR PUBLICAÇÃO

    if (event.target.classList.contains("comment-button")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const areaComentarios = event.target
                .closest(".post")
                .querySelector(".comments");

            const novoComentario = document.createElement("div");

            novoComentario.classList.add("comment");

            novoComentario.textContent = "Você: " + comentario.trim();

            areaComentarios.appendChild(novoComentario);

        }

    }

});
