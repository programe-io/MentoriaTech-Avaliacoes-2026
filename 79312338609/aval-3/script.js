
// ABRIR MODAL
function openModal() {
    document.getElementById("modal").style.display = "flex";
}

// FECHAR MODAL
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// CRIAR PUBLICAÇÃO
function createPost() {
    const caption = document.getElementById("caption").value.trim();
    const imageURL = document.getElementById("imageURL").value.trim();

    if (!caption && !imageURL) {
        alert("Escreva uma legenda ou adicione uma imagem!");
        return;
    }

    if (imageURL && !/^https?:\/\//i.test(imageURL)) {
        alert("Informe uma URL válida para a imagem.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/100?img=15">
            <div>
                <strong>seu_perfil</strong>
                <small>Agora mesmo</small>
            </div>
            <span class="more">•••</span>
        </div>

        <p></p>

        <div class="post-actions">
            <div>
                <button onclick="likePost(this)">♡</button>
                <button onclick="focusComment(this)">♧</button>
                <button onclick="sharePost()">➤</button>
            </div>
            <button onclick="savePost(this)">♧</button>
        </div>

        <p class="likes">0 curtidas</p>

        <div class="comments"></div>

        <div class="comment-input">
            <input placeholder="Adicione um comentário...">
            <button onclick="addComment(this)">Publicar</button>
        </div>
    `;

    post.querySelector("p").textContent = caption;

    if (imageURL) {
        const img = document.createElement("img");
        img.src = imageURL;
        img.alt = "Imagem da publicação";
        img.className = "post-image";
        post.insertBefore(img, post.querySelector(".post-actions"));
    }

    document.getElementById("feed").prepend(post);

    document.getElementById("caption").value = "";
    document.getElementById("imageURL").value = "";

    closeModal();
}

// CURTIR
function likePost(button) {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");

    let count = Number(likes.dataset.count || 128);
    const liked = button.dataset.liked === "true";

    count = liked ? count - 1 : count + 1;

    button.dataset.liked = String(!liked);
    button.classList.toggle("liked", !liked);
    button.textContent = liked ? "♡" : "♥";

    likes.dataset.count = count;
    likes.textContent = count + " curtidas";
}

// ABRIR COMENTÁRIO
function focusComment(button) {
    const input = button.closest(".post")
        .querySelector(".comment-input input");

    input.focus();
}

// ADICIONAR COMENTÁRIO
function addComment(button) {
    const post = button.closest(".post");
    const input = post.querySelector(".comment-input input");
    const comments = post.querySelector(".comments");

    const text = input.value.trim();

    if (!text) return;

    const comment = document.createElement("p");
    comment.className = "comment";

    comment.innerHTML = "<strong>seu_perfil</strong> ";
    comment.appendChild(document.createTextNode(text));

    comments.appendChild(comment);

    input.value = "";
}

// COMPARTILHAR
async function sharePost() {
    if (navigator.share) {
        try {
            await navigator.share({
                title: "InstaWorld",
                text: "Confira esta publicação!"
            });
        } catch (error) {
            // Compartilhamento cancelado.
        }
    } else {
        alert("Compartilhamento não disponível neste navegador.");
    }
}

// SALVAR PUBLICAÇÃO
function savePost(button) {
    button.classList.toggle("liked");
    button.textContent =
        button.classList.contains("liked") ? "🔖" : "♧";
}

// FECHAR MODAL CLICANDO FORA
document.getElementById("modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});
