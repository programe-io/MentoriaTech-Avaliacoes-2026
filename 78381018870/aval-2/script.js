
const feed = document.getElementById("feed");

function createPost() {
    const text = document.getElementById("postText").value.trim();

    if (text === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("div");
    post.className = "card";

    post.innerHTML = `
        <div class="post-header">
            <img class="avatar"
            src="https://i.pravatar.cc/150?img=12">

            <div>
                <strong>Você</strong>
                <small>Agora</small>
            </div>
        </div>

        <div class="post-content"></div>

        <div class="actions">
            <button onclick="likePost(this)">♡ Curtir</button>
            <button onclick="focusComment(this)">💬 Comentar</button>
        </div>

        <div class="comment-area">
            <input placeholder="Escreva um comentário...">
            <button onclick="addComment(this)">Enviar</button>
        </div>

        <div class="comments"></div>
    `;

    post.querySelector(".post-content").textContent = text;

    feed.prepend(post);
    document.getElementById("postText").value = "";
}

function likePost(button) {
    if (button.classList.contains("liked")) {
        button.classList.remove("liked");
        button.innerHTML = "♡ Curtir";
    } else {
        button.classList.add("liked");
        button.innerHTML = "♥ Curtido";
    }
}

function focusComment(button) {
    button.closest(".card")
        .querySelector(".comment-area input").focus();
}

function addComment(button) {
    const card = button.closest(".card");
    const input = card.querySelector(".comment-area input");
    const text = input.value.trim();

    if (text === "") return;

    const comment = document.createElement("div");
    comment.className = "comment";
    comment.textContent = "Você: " + text;

    card.querySelector(".comments").appendChild(comment);
    input.value = "";
}
