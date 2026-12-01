
function addPost() {
    const input = document.getElementById("postInput");
    const feed = document.getElementById("feed");

    if (input.value.trim() === "") {
        alert("Digite algo para publicar!");
        return;
    }

    const post = document.createElement("div");
    post.className = "card";

    post.innerHTML = `
        <div class="post-header">
            <div class="avatar">👤</div>
            <div>
                <strong>Usuário</strong><br>
                <small>Agora</small>
            </div>
        </div>

        <p class="post-text"></p>

        <button class="like-btn" onclick="likePost(this)">
            ❤️ Curtir <span>0</span>
        </button>

        <div class="comment-area">
            <input type="text" placeholder="Comentar...">
            <button onclick="addComment(this)">Enviar</button>
            <div class="comments"></div>
        </div>
    `;

    post.querySelector(".post-text").textContent = input.value;

    feed.prepend(post);
    input.value = "";
}

function likePost(button) {
    const span = button.querySelector("span");
    span.textContent = Number(span.textContent) + 1;
}

function addComment(button) {
    const area = button.parentElement;
    const input = area.querySelector("input");
    const comments = area.querySelector(".comments");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const p = document.createElement("p");
    p.textContent = "💬 " + input.value;

    comments.appendChild(p);
    input.value = "";
}
