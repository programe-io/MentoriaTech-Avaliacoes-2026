
const modal = document.getElementById("createModal");
const openCreate = document.getElementById("openCreate");
const closeModal = document.getElementById("closeModal");

const photoInput = document.getElementById("photoInput");
const captionInput = document.getElementById("captionInput");
const publishPost = document.getElementById("publishPost");
const posts = document.getElementById("posts");

let selectedImage = "";

// ABRIR MODAL
openCreate.addEventListener("click", () => {
    modal.classList.add("show");
});

// FECHAR MODAL
closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});

// SELECIONAR FOTO
photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Selecione uma imagem válida.");
        return;
    }

    const reader = new FileReader();

    reader.onload = e => {
        selectedImage = e.target.result;
    };

    reader.readAsDataURL(file);
});

// PUBLICAR POST
publishPost.addEventListener("click", () => {

    const caption = captionInput.value.trim();

    if (!selectedImage) {
        alert("Escolha uma foto para publicar.");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    header.innerHTML = `
        <img src="https://i.pravatar.cc/100?img=12">
        <div>
            <strong>joaosilva</strong>
            <small>Agora</small>
        </div>
        <i class="fas fa-ellipsis"></i>
    `;

    const image = document.createElement("img");
    image.className = "post-image";
    image.src = selectedImage;

    const buttons = document.createElement("div");
    buttons.className = "post-buttons";

    buttons.innerHTML = `
        <div>
            <button class="like-btn">
                <i class="far fa-heart"></i>
            </button>
            <button class="comment-btn">
                <i class="far fa-comment"></i>
            </button>
            <button>
                <i class="far fa-paper-plane"></i>
            </button>
        </div>
        <button class="save-btn">
            <i class="far fa-bookmark"></i>
        </button>
    `;

    const info = document.createElement("div");
    info.className = "post-info";

    const likes = document.createElement("strong");
    likes.className = "likes";
    likes.textContent = "0 curtidas";

    const description = document.createElement("p");
    const username = document.createElement("strong");

    username.textContent = "joaosilva";
    description.append(username, document.createTextNode(" " + caption));

    info.append(likes, description);

    post.append(header, image, buttons, info);

    posts.prepend(post);

    selectedImage = "";
    photoInput.value = "";
    captionInput.value = "";
    modal.classList.remove("show");
});

// CURTIR PUBLICAÇÕES
document.addEventListener("click", e => {

    const likeButton = e.target.closest(".like-btn");

    if (likeButton) {

        const icon = likeButton.querySelector("i");
        const post = likeButton.closest(".post");
        const likes = post.querySelector(".likes");

        const liked = likeButton.classList.toggle("liked");

        icon.className = liked
            ? "fas fa-heart"
            : "far fa-heart";

        const current = parseInt(likes.textContent) || 0;

        likes.textContent =
            `${current + (liked ? 1 : -1)} curtidas`;
    }

    // SALVAR
    const saveButton = e.target.closest(".save-btn");

    if (saveButton) {
        const icon = saveButton.querySelector("i");

        icon.classList.toggle("fas");
        icon.classList.toggle("far");

        saveButton.style.color =
            icon.classList.contains("fas") ? "#0095f6" : "";
    }

    // ABRIR COMENTÁRIOS
    const commentButton = e.target.closest(".comment-btn");

    if (commentButton) {
        const post = commentButton.closest(".post");

        let area = post.querySelector(".comment-area");

        if (!area) {
            area = document.createElement("div");
            area.className = "comment-area";
            area.innerHTML = `
                <div class="comment-list"></div>
                <div class="comment-input">
                    <input placeholder="Adicione um comentário...">
                    <button class="send-comment">Publicar</button>
                </div>
            `;
            post.querySelector(".post-info").append(area);
        }

        area.classList.toggle("visible");
    }

    // PUBLICAR COMENTÁRIO
    const sendButton = e.target.closest(".send-comment");

    if (sendButton) {
        const area = sendButton.closest(".comment-area");
        const input = area.querySelector("input");
        const list = area.querySelector(".comment-list");

        if (!input.value.trim()) return;

        const comment = document.createElement("div");
        comment.className = "comment-item";

        const username = document.createElement("strong");
        username.textContent = "joaosilva";

        comment.append(
            username,
            document.createTextNode(" " + input.value.trim())
        );

        list.append(comment);
        input.value = "";
    }

    // VER COMENTÁRIOS
    const viewButton = e.target.closest(".view-comments");

    if (viewButton) {
        const area = viewButton
            .closest(".post")
            .querySelector(".comment-area");

        if (area) {
            area.classList.add("visible");
        }
    }
});

// CURTIR COM DOIS CLIQUES NA FOTO
document.addEventListener("dblclick", e => {

    if (!e.target.classList.contains("post-image")) return;

    const post = e.target.closest(".post");
    const button = post.querySelector(".like-btn");

    if (button && !button.classList.contains("liked")) {
        button.click();
    }
});

// STORIES
document.querySelectorAll(".story").forEach(story => {

    story.addEventListener("click", () => {
        const name = story.querySelector("span").textContent;
        alert("Visualizando story de " + name);
    });

});
