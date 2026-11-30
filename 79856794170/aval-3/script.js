
// CURTIR PUBLICAÇÕES
document.querySelectorAll(".like").forEach(button => {
    button.addEventListener("click", () => {
        const post = button.closest(".post");
        const count = post.querySelector(".likes-count");

        let likes = Number(count.dataset.likes || 1245);

        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.textContent = "♡";
            likes--;
        } else {
            button.classList.add("liked");
            button.textContent = "♥";
            likes++;
        }

        count.dataset.likes = likes;
        count.textContent = likes.toLocaleString("pt-BR") + " curtidas";
    });
});

// ABRIR COMENTÁRIOS
document.querySelectorAll(".comment-focus").forEach(button => {
    button.addEventListener("click", () => {
        const post = button.closest(".post");
        post.querySelector(".comment-box input").focus();
    });
});

// PUBLICAR COMENTÁRIOS
document.querySelectorAll(".send-comment").forEach(button => {
    button.addEventListener("click", () => {
        const post = button.closest(".post");
        const input = post.querySelector(".comment-box input");
        const list = post.querySelector(".comments-list");

        const text = input.value.trim();

        if (text === "") {
            return;
        }

        const comment = document.createElement("p");
        const username = document.createElement("strong");

        username.textContent = "maria.clara ";
        comment.appendChild(username);
        comment.appendChild(document.createTextNode(text));

        list.appendChild(comment);
        input.value = "";
    });
});

// SEGUIR PERFIS
document.querySelectorAll(".suggestion .follow").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent === "Seguir") {
            button.textContent = "Seguindo";
            button.style.color = "#888";
        } else {
            button.textContent = "Seguir";
            button.style.color = "#0095f6";
        }
    });
});

// CRIAR NOVA PUBLICAÇÃO
const publishButton = document.querySelector("#publish");

publishButton.addEventListener("click", () => {
    const input = document.querySelector("#newPost");
    const text = input.value.trim();

    if (text === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/100?img=12">
            <div>
                <strong>maria.clara</strong>
                <span>Agora</span>
            </div>
            <button class="options">•••</button>
        </div>

        <div class="post-info">
            <p class="new-post-text"></p>
        </div>

        <div class="post-actions">
            <button class="like">♡</button>
            <button class="comment-focus">♧</button>
            <button>➤</button>
            <button class="save">♧</button>
        </div>

        <div class="post-info">
            <strong class="likes-count" data-likes="0">0 curtidas</strong>
            <div class="comments-list"></div>
            <div class="comment-box">
                <input type="text" placeholder="Adicione um comentário...">
                <button class="send-comment">Publicar</button>
            </div>
        </div>
    `;

    post.querySelector(".new-post-text").textContent = text;

    const feed = document.querySelector("#feed");
    feed.prepend(post);

    input.value = "";

    // Ativar funções do novo post
    post.querySelector(".like").addEventListener("click", function() {
        const count = post.querySelector(".likes-count");
        let likes = Number(count.dataset.likes);

        this.classList.toggle("liked");

        if (this.classList.contains("liked")) {
            this.textContent = "♥";
            likes++;
        } else {
            this.textContent = "♡";
            likes--;
        }

        count.dataset.likes = likes;
        count.textContent = likes + " curtidas";
    });

    post.querySelector(".comment-focus").addEventListener("click", () => {
        post.querySelector(".comment-box input").focus();
    });

    post.querySelector(".send-comment").addEventListener("click", () => {
        const commentInput = post.querySelector(".comment-box input");
        const commentText = commentInput.value.trim();

        if (commentText === "") return;

        const comment = document.createElement("p");
        comment.textContent = "maria.clara: " + commentText;

        post.querySelector(".comments-list").appendChild(comment);
        commentInput.value = "";
    });
});
