
// SISTEMA DE CURTIDAS

function likePost(button) {
    let count = button.querySelector("span");

    let liked = button.dataset.liked === "true";

    let total = Number(count.textContent);

    count.textContent = liked ? total - 1 : total + 1;

    button.dataset.liked = !liked;

    button.style.color = liked ? "#555" : "#e0245e";
}


// MOSTRAR COMENTÁRIOS

function toggleComments(button) {
    let comments = button.closest(".post")
        .querySelector(".comments");

    comments.style.display =
        comments.style.display === "block"
        ? "none"
        : "block";
}


// ADICIONAR COMENTÁRIOS

function addComment(event, input) {
    if (event.key === "Enter" && input.value.trim()) {

        let list = input.nextElementSibling;

        let comment = document.createElement("p");

        comment.textContent = "💬 " + input.value;

        list.appendChild(comment);

        input.value = "";
    }
}


// CRIAR PUBLICAÇÃO

function createPost() {

    let text = document.getElementById("postText");

    let content = text.value.trim();

    if (!content) {
        alert("Escreva algo antes de publicar!");
        return;
    }

    let post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/150?img=12">

            <div>
                <strong>João Silva</strong><br>
                <small>Agora</small>
            </div>
        </div>

        <p></p>

        <div class="actions">

            <button onclick="likePost(this)">
                ❤️ Curtir <span>0</span>
            </button>

            <button onclick="toggleComments(this)">
                💬 Comentar
            </button>

            <button onclick="sharePost()">
                ↗ Compartilhar
            </button>

        </div>

        <div class="comments">

            <input
                placeholder="Escreva um comentário..."
                onkeydown="addComment(event, this)"
            >

            <div class="comment-list"></div>

        </div>
    `;

    post.querySelector("p").textContent = content;

    document.getElementById("posts").prepend(post);

    text.value = "";
}


// COMPARTILHAR PUBLICAÇÃO

function sharePost() {

    if (navigator.share) {

        navigator.share({
            title: "SocialFeed",
            text: "Confira esta publicação!"
        });

    } else {

        alert("Compartilhamento não disponível neste navegador.");

    }
}
