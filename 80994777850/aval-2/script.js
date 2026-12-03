
const postInput = document.getElementById("postInput");
const publishBtn = document.getElementById("publishBtn");
const posts = document.getElementById("posts");
const imageInput = document.getElementById("imageInput");

let selectedImage = "";

// Selecionar imagem
imageInput.addEventListener("change", function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Selecione uma imagem válida.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        selectedImage = e.target.result;
    };

    reader.readAsDataURL(file);
});

// Criar publicação
publishBtn.addEventListener("click", function() {
    const text = postInput.value.trim();

    if (!text && !selectedImage) {
        alert("Escreva algo ou selecione uma imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";
    header.innerHTML = `
        <img src="https://i.pravatar.cc/100?img=12" alt="">
        <div>
            <h4>João Silva</h4>
            <small>Agora</small>
        </div>
        <i class="fas fa-ellipsis"></i>
    `;

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    post.appendChild(header);

    if (text) post.appendChild(paragraph);

    if (selectedImage) {
        const img = document.createElement("img");
        img.className = "post-image";
        img.src = selectedImage;
        img.alt = "Imagem da publicação";
        post.appendChild(img);
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    actions.innerHTML = `
        <button class="like-btn">
            <i class="far fa-heart"></i> <span>0</span>
        </button>
        <button class="comment-toggle">
            <i class="far fa-comment"></i> Comentar
        </button>
        <button>
            <i class="fas fa-share"></i> Compartilhar
        </button>
    `;

    const comments = document.createElement("div");
    comments.className = "comments";

    comments.innerHTML = `
        <input type="text" placeholder="Escreva um comentário...">
        <button class="send-comment">Enviar</button>
        <div class="comment-list"></div>
    `;

    post.appendChild(actions);
    post.appendChild(comments);

    posts.prepend(post);

    postInput.value = "";
    imageInput.value = "";
    selectedImage = "";
});

// Curtidas, comentários e compartilhamento
document.addEventListener("click", function(e) {

    const like = e.target.closest(".like-btn");

    if (like) {
        const icon = like.querySelector("i");
        const count = like.querySelector("span");

        const liked = like.classList.toggle("liked");

        icon.className = liked ? "fas fa-heart" : "far fa-heart";

        count.textContent = Number(count.textContent) + (liked ? 1 : -1);
    }

    const commentToggle = e.target.closest(".comment-toggle");

    if (commentToggle) {
        const post = commentToggle.closest(".post");
        const comments = post.querySelector(".comments");

        comments.style.display =
            comments.style.display === "block" ? "none" : "block";
    }

    const sendComment = e.target.closest(".send-comment");

    if (sendComment) {
        const post = sendComment.closest(".post");
        const input = post.querySelector(".comments input");
        const list = post.querySelector(".comment-list");

        const text = input.value.trim();

        if (!text) return;

        const comment = document.createElement("div");
        comment.className = "comment-item";
        comment.textContent = "João Silva: " + text;

        list.appendChild(comment);
        input.value = "";
    }

    const share = e.target.closest(".post-actions button:last-child");

    if (share) {
        const post = share.closest(".post");
        const text = post.querySelector("p")?.textContent || "Confira esta publicação!";

        if (navigator.share) {
            navigator.share({
                title: "SocialFeed",
                text: text
            }).catch(() => {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(text)
                .then(() => alert("Texto copiado!"))
                .catch(() => alert("Não foi possível copiar."));
        }
    }
});

// Modo escuro
document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");

    const active = document.body.classList.contains("dark");

    this.innerHTML = active
        ? '<i class="fas fa-sun"></i> Modo claro'
        : '<i class="fas fa-moon"></i> Modo escuro';
});
