
const form = document.getElementById("post-form");
const postText = document.getElementById("post-text");
const feed = document.getElementById("feed");

// Criar uma nova publicação
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const texto = postText.value.trim();

    if (texto === "") {
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <div class="avatar">L</div>

            <div>
                <strong>Lucas</strong>
                <span>Agora</span>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button class="like-button">
                ❤️ Curtir <span>0</span>
            </button>

            <button class="comment-button">
                💬 Comentar
            </button>
        </div>

        <div class="comments" hidden></div>
    `;

    post.querySelector(".post-text").textContent = texto;

    feed.prepend(post);

    form.reset();
});

// Curtir e comentar
feed.addEventListener("click", function(event) {

    // Botão Curtir
    const likeButton = event.target.closest(".like-button");

    if (likeButton) {
        const contador = likeButton.querySelector("span");

        let quantidade = Number(contador.textContent);

        const curtiu = likeButton.classList.toggle("liked");

        contador.textContent = curtiu
            ? quantidade + 1
            : Math.max(0, quantidade - 1);
    }

    // Botão Comentar
    const commentButton = event.target.closest(".comment-button");

    if (commentButton) {
        const post = commentButton.closest(".post");
        const comments = post.querySelector(".comments");

        comments.hidden = !comments.hidden;

        if (!comments.querySelector("form")) {

            const commentForm = document.createElement("form");
            commentForm.className = "comment-form";

            commentForm.innerHTML = `
                <input
                    type="text"
                    placeholder="Escreva um comentário..."
                    required>

                <button type="submit">Enviar</button>
            `;

            comments.appendChild(commentForm);
        }

        if (!comments.hidden) {
            comments.querySelector("input").focus();
        }
    }
});

// Enviar comentários
feed.addEventListener("submit", function(event) {

    if (!event.target.matches(".comment-form")) {
        return;
    }

    event.preventDefault();

    const input = event.target.querySelector("input");
    const texto = input.value.trim();

    if (texto === "") {
        return;
    }

    const comentario = document.createElement("p");
    comentario.className = "comment-item";

    const nome = document.createElement("strong");
    nome.textContent = "Você: ";

    comentario.append(nome, document.createTextNode(texto));

    event.target.before(comentario);

    input.value = "";
});
