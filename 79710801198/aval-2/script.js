
// BOTÃO PUBLICAR
const postInput = document.getElementById("postInput");
const publishButton = document.getElementById("publishButton");
const feed = document.getElementById("feed");

publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const novaPostagem = document.createElement("article");

    novaPostagem.className = "post card";

    novaPostagem.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar">M</div>

                <div>
                    <strong>Maria</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>
        </div>

        <p class="post-text">${texto
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")}</p>

        <div class="post-actions">
            <button class="like-button">
                ♡ Curtir <span>0</span>
            </button>

            <button class="comment-button">Comentar</button>
        </div>

        <div class="comments">
            <div class="comment-list"></div>

            <div class="comment-form">
                <input type="text"
                    placeholder="Escreva um comentário...">

                <button class="send-comment">Enviar</button>
            </div>
        </div>
    `;

    feed.prepend(novaPostagem);

    postInput.value = "";

    alert("Publicação realizada com sucesso!");

});


// CURTIR E COMENTAR
feed.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    // CURTIR
    if (botao.classList.contains("like-button")) {

        const contador = botao.querySelector("span");

        let curtidas = Number(contador.textContent);

        if (botao.classList.contains("liked")) {

            curtidas--;

            botao.classList.remove("liked");
            botao.firstChild.textContent = "♡ Curtir ";

        } else {

            curtidas++;

            botao.classList.add("liked");
            botao.firstChild.textContent = "♥ Curtido ";

        }

        contador.textContent = curtidas;
    }


    // ABRIR COMENTÁRIOS
    if (botao.classList.contains("comment-button")) {

        const postagem = botao.closest(".post");

        const comentarios = postagem.querySelector(".comments");

        comentarios.classList.toggle("active");

    }


    // ENVIAR COMENTÁRIO
    if (botao.classList.contains("send-comment")) {

        const postagem = botao.closest(".post");

        const campo = postagem.querySelector(".comment-form input");

        const lista = postagem.querySelector(".comment-list");

        const texto = campo.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const novoComentario = document.createElement("div");

        novoComentario.className = "comment";

        const nome = document.createElement("strong");
        nome.textContent = "Maria: ";

        const mensagem = document.createElement("span");
        mensagem.textContent = texto;

        novoComentario.append(nome, mensagem);

        lista.appendChild(novoComentario);

        campo.value = "";

    }

});
