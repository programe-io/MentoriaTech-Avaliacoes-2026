
const postsContainer = document.getElementById("postsContainer");

const publishBtn = document.getElementById("publishBtn");

const createPost = document.getElementById("createPost");

const newPostLink = document.getElementById("newPostLink");

// Recuperar publicações
let posts = JSON.parse(localStorage.getItem("instagramPosts")) || [];

// Salvar publicações
function savePosts() {
    localStorage.setItem(
        "instagramPosts",
        JSON.stringify(posts)
    );
}

// Criar publicação
publishBtn.addEventListener("click", () => {

    const username = document
        .getElementById("username").value.trim();

    const imageUrl = document
        .getElementById("imageUrl").value.trim();

    const caption = document
        .getElementById("caption").value.trim();

    if (!username || !imageUrl || !caption) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imageUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite uma URL de imagem válida!");
        return;
    }

    const newPost = {
        id: Date.now(),
        username,
        imageUrl,
        caption,
        likes: 0,
        liked: false,
        saved: false,
        comments: []
    };

    posts.unshift(newPost);

    savePosts();
    renderPosts();

    document.getElementById("username").value = "";
    document.getElementById("imageUrl").value = "";
    document.getElementById("caption").value = "";
});

// Renderizar publicações
function renderPosts() {

    postsContainer.innerHTML = "";

    posts.forEach(post => {

        const article = document.createElement("article");
        article.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const userInfo = document.createElement("div");
        userInfo.className = "user-info";

        const avatar = document.createElement("img");
        avatar.src = "https://i.pravatar.cc/100?u=" +
            encodeURIComponent(post.username);

        const name = document.createElement("strong");
        name.textContent = post.username;

        userInfo.append(avatar, name);

        const more = document.createElement("span");
        more.textContent = "•••";

        header.append(userInfo, more);

        const image = document.createElement("img");
        image.className = "post-image";
        image.src = post.imageUrl;
        image.alt = "Publicação de " + post.username;

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const leftActions = document.createElement("div");

        const likeBtn = document.createElement("button");
        likeBtn.className = "icon-btn like-btn";
        likeBtn.textContent = post.liked ? "♥" : "♡";

        if (post.liked) {
            likeBtn.classList.add("liked");
        }

        likeBtn.addEventListener("click", () => {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;

            savePosts();
            renderPosts();
        });

        const commentBtn = document.createElement("button");
        commentBtn.className = "icon-btn";
        commentBtn.textContent = "♧";

        const shareBtn = document.createElement("button");
        shareBtn.className = "icon-btn";
        shareBtn.textContent = "➤";

        const saveBtn = document.createElement("button");
        saveBtn.className = "icon-btn save-btn";
        saveBtn.textContent = post.saved ? "🔖" : "♧";

        saveBtn.addEventListener("click", () => {
            post.saved = !post.saved;

            savePosts();
            renderPosts();
        });

        leftActions.append(likeBtn, commentBtn, shareBtn);
        actions.append(leftActions, saveBtn);

        const details = document.createElement("div");
        details.className = "post-details";

        const likes = document.createElement("strong");
        likes.className = "likes";
        likes.textContent = post.likes + " curtidas";

        const caption = document.createElement("p");

        const captionName = document.createElement("strong");
        captionName.textContent = post.username + " ";

        caption.append(captionName, document.createTextNode(post.caption));

        const comments = document.createElement("div");
        comments.className = "comments";

        post.comments.forEach(comment => {
            const p = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = comment.username + " ";

            p.append(strong, document.createTextNode(comment.text));
            comments.appendChild(p);
        });

        const commentInput = document.createElement("input");
        commentInput.className = "comment-input";
        commentInput.placeholder = "Adicione um comentário...";

        function addComment() {
            const text = commentInput.value.trim();

            if (!text) return;

            post.comments.push({
                username: "visitante",
                text
            });

            savePosts();
            renderPosts();
        }

        commentInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                addComment();
            }
        });

        commentBtn.addEventListener("click", () => {
            commentInput.focus();
        });

        details.append(
            likes,
            caption,
            comments,
            commentInput
        );

        article.append(
            header,
            image,
            actions,
            details
        );

        postsContainer.appendChild(article);
    });
}

// Abrir área de criação
newPostLink.addEventListener("click", event => {
    event.preventDefault();

    createPost.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Seguir pessoas
document.querySelectorAll(".suggestion button").forEach(button => {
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

// Inicializar feed
renderPosts();
