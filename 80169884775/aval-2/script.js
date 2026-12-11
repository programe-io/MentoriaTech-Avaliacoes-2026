
// ELEMENTOS

const textoPublicacao = document.getElementById("textoPublicacao");

const botaoPublicar = document.getElementById("botaoPublicar");

const feed = document.getElementById("feed");


// CRIAR PUBLICAÇÃO

botaoPublicar.addEventListener("click", function() {

    const texto = textoPublicacao.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const postagem = document.createElement("article");

    postagem.className = "post";

    postagem.innerHTML = `
        <div class="post-header">

            <div class="avatar">A</div>

            <div class="user-info">
                <strong>Aluno</strong>
                <span>Agora mesmo</span>
            </div>

        </div>

        <p class="post-text"></p>

        <div class="post-actions">

            <button class="like-button">
                ❤️ Curtir <span class="like-count">0</span>
            </button>

            <button class="comment-button">
                💬 Comentar
            </button>

        </div>

        <div class="comments">

            <div class="comment-list"></div>

            <div class="comment-input">

                <input
                    type="text"
                    placeholder="Escreva um comentário..."
                >

                <button class="send-comment">Enviar</button>

            </div>

        </div>
    `;

    postagem.querySelector(".post-text").textContent = texto;

    feed.insertBefore(postagem, feed.children[1]);

    textoPublicacao.value = "";

});


// CURTIR PUBLICAÇÃO

feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".like-button");

    if (!botao) return;

    const contador = botao.querySelector(".like-count");

    let quantidade = Number(contador.textContent);

    if (botao.classList.contains("liked")) {

        quantidade--;

        botao.classList.remove("liked");

    } else {

        quantidade++;

        botao.classList.add("liked");

    }

    contador.textContent = quantidade;

});


// ADICIONAR COMENTÁRIO

feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".send-comment");

    if (!botao) return;

    const postagem = botao.closest(".post");

    const campo = postagem.querySelector(
        ".comment-input input"
    );

    const lista = postagem.querySelector(".comment-list");

    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite um comentário!");
        return;
    }

    const comentario = document.createElement("div");

    comentario.className = "comment";

    comentario.textContent = "Você: " + texto;

    lista.appendChild(comentario);

    campo.value = "";

});


// FOCAR NO CAMPO DE COMENTÁRIO

feed.addEventListener("click", function(event) {

    const botao = event.target.closest(".comment-button");

    if (!botao) return;

    const postagem = botao.closest(".post");

    postagem.querySelector(".comment-input input").focus();

});
