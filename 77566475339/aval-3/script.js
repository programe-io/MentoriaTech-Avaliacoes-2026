
const feed = document.getElementById("feed");
const modal = document.getElementById("modal");
const openCreate = document.getElementById("openCreate");
const closeModal = document.getElementById("closeModal");
const postForm = document.getElementById("postForm");
const imageInput = document.getElementById("imageInput");
const captionInput = document.getElementById("captionInput");

// Publicações iniciais
let posts = [
    {
        id: 1,
        username: "mariana",
        avatar: "https://i.pravatar.cc/150?img=5",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
        caption: "Um dia maravilhoso na natureza 🌿",
        likes: 125,
        liked: false,
        comments: []
    },
    {
        id: 2,
        username: "gabriel",
        avatar: "https://i.pravatar.cc/150?img=10",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800",
        caption: "Momentos que valem a pena ✨",
        likes: 87,
        liked: false,
        comments: []
    }
];

// Renderizar feed
function renderPosts() {
    feed.innerHTML = "";

    posts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        article.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="Foto de ${post.username}">
                <strong>${post.username}</strong>
                <span class="dots">•••</span>
            </div>

            <img class="post-image" src="${post.image}" alt="Publicação">

            <div class="post-actions">
                <button class="like-btn ${post.liked ? "liked" : ""}"
                    data-id="${post.id}">
                    ${post.liked ? "♥" : "♡"}
                </button>

                <button class="comment-btn" data-id="${post.id}">
                    💬
                </button>

                <button class="share-btn" data-id="${post.id}">
                    ↗
                </button>
            </div>

            <div class="post-info">
                <p class="likes">${post.likes} curtidas</p>

                <p class="caption">
                    <strong>${post.username}</strong> ${escapeHTML(post.caption)}
                </p>

                <div class="comment-list">
                    ${post.comments.map(comment => `
                        <p>
                            <strong>${escapeHTML(comment.username)}</strong>
                            ${escapeHTML(comment.text)}
                        </p>
                    `).join("")}
                </div>
            </div>

            <form class="comment-form" data-id="${post.id}">
                <input type="text" placeholder="Adicione um comentário..." required>
                <button type="submit">Publicar</button>
            </form>
        `;

        feed.appendChild(article);
    });

    attachEvents();
}

// Evitar que textos digitados sejam interpretados como HTML
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[character]));
}

// Eventos dos posts
function attachEvents() {
    document.querySelectorAll(".like-btn").forEach(button => {
        button.onclick = () => {
            const id = Number(button.dataset.id);
            const post = posts.find(p => p.id === id);

            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;

            renderPosts();
        };
    });

    document.querySelectorAll(".comment-form").forEach(form => {
        form.onsubmit = event => {
            event.preventDefault();

            const id = Number(form.dataset.id);
            const input = form.querySelector("input");
            const post = posts.find(p => p.id === id);

            if (input.value.trim()) {
                post.comments.push({
                    username: "meu_perfil",
                    text: input.value.trim()
                });

                renderPosts();
            }
        };
    });

    document.querySelectorAll(".share-btn").forEach(button => {
        button.onclick = async () => {
            const id = Number(button.dataset.id);
            const post = posts.find(p => p.id === id);

            try {
                await navigator.clipboard.writeText(post.image);
                alert("Link da imagem copiado!");
            } catch {
                alert("Não foi possível copiar o link.");
            }
        };
    });

    document.querySelectorAll(".comment-btn").forEach(button => {
        button.onclick = () => {
            const form = document.querySelector(
                `.comment-form[data-id="${button.dataset.id}"]`
            );

            form.querySelector("input").focus();
        };
    });
}

// Abrir modal
openCreate.onclick = event => {
    event.preventDefault();
    modal.style.display = "flex";
};

// Fechar modal
closeModal.onclick = () => {
    modal.style.display = "none";
};

modal.onclick = event => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// Criar nova publicação
postForm.onsubmit = event => {
    event.preventDefault();

    const file = imageInput.files[0];
    const caption = captionInput.value.trim();

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Escolha um arquivo de imagem.");
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        const newPost = {
            id: Date.now(),
            username: "meu_perfil",
            avatar: "https://i.pravatar.cc/150?img=1",
            image: reader.result,
            caption: caption,
            likes: 0,
            liked: false,
            comments: []
        };

        posts.unshift(newPost);
        renderPosts();

        postForm.reset();
        modal.style.display = "none";
    };

    reader.readAsDataURL(file);
};

// Botões de seguir
document.querySelectorAll(".suggestion button").forEach(button => {
    button.onclick = () => {
        button.textContent =
            button.textContent === "Seguir" ? "Seguindo" : "Seguir";
    };
});

// Inicializar
renderPosts();
