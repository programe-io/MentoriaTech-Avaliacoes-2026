
const currentUser = {
    username: "seu_usuario",
    avatar: "https://i.pravatar.cc/150?img=47"
};

const initialPosts = [
    {
        id: 1,
        username: "julia.santos",
        avatar: "https://i.pravatar.cc/150?img= girl",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
        caption: "Um dia especial! ✨",
        likes: 1240,
        liked: false,
        comments: [
            { username: "mariana", text: "Linda demais! ❤️" },
            { username: "pedro", text: "Que foto incrível!" }
        ],
        time: "2 HORAS ATRÁS"
    },
    {
        id: 2,
        username: "gabriel.m",
        avatar: "https://i.pravatar.cc/150?img=12",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        caption: "A vida acontece nos pequenos momentos. 🌿",
        likes: 856,
        liked: false,
        comments: [
            { username: "lucas", text: "Que lugar maravilhoso!" }
        ],
        time: "5 HORAS ATRÁS"
    },
    {
        id: 3,
        username: "ana.clara",
        avatar: "https://i.pravatar.cc/150?img=44",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
        caption: "Flores e boas energias. 🌸",
        likes: 2300,
        liked: false,
        comments: [],
        time: "1 DIA ATRÁS"
    }
];

const initialUsers = [
    { username: "julia.santos", name: "Julia Santos", avatar: "https://i.pravatar.cc/150?img=girl", following: false },
    { username: "gabriel.m", name: "Gabriel Martins", avatar: "https://i.pravatar.cc/150?img=12", following: false },
    { username: "ana.clara", name: "Ana Clara", avatar: "https://i.pravatar.cc/150?img=44", following: false },
    { username: "lucas.jpg", name: "Lucas Oliveira", avatar: "https://i.pravatar.cc/150?img=11", following: false }
];

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

let posts = loadData("instagram_posts", initialPosts);
let users = loadData("instagram_users", initialUsers);
let selectedImage = "";
let nextId = Math.max(0, ...posts.map(p => p.id)) + 1;

const postsContainer = document.getElementById("posts");
const storiesContainer = document.getElementById("stories");
const suggestionsContainer = document.getElementById("suggestions");
const modal = document.getElementById("createModal");

function saveData() {
    localStorage.setItem("instagram_posts", JSON.stringify(posts));
    localStorage.setItem("instagram_users", JSON.stringify(users));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

// STORIES
const stories = [
    ["Seu story", currentUser.avatar],
    ["julia.santos", "https://i.pravatar.cc/150?img=47"],
    ["gabriel.m", "https://i.pravatar.cc/150?img=12"],
    ["ana.clara", "https://i.pravatar.cc/150?img=44"],
    ["lucas.jpg", "https://i.pravatar.cc/150?img=11"],
    ["mariana", "https://i.pravatar.cc/150?img=49"]
];

function renderStories() {
    storiesContainer.innerHTML = stories.map((story, index) => `
        <div class="story" data-story="${index}">
            <img src="${story[1]}" alt="">
            <p>${escapeHTML(story[0])}</p>
        </div>
    `).join("");
}

storiesContainer.addEventListener("click", event => {
    const story = event.target.closest(".story");
    if (!story) return;

    const index = Number(story.dataset.story);
    showToast(index === 0
        ? "Adicione uma foto para criar seu story!"
        : `Visualizando story de ${stories[index][0]}`);
});

// FEED
function renderPosts() {
    if (!posts.length) {
        postsContainer.innerHTML = `
            <div class="empty-state">
                <h2>Nenhuma publicação ainda</h2>
                <p>Compartilhe sua primeira foto!</p>
            </div>
        `;
        return;
    }

    postsContainer.innerHTML = posts.map(post => `
        <article class="post" data-id="${post.id}">

            <div class="post-header">
                <img src="${escapeHTML(post.avatar)}" alt="">
                <div class="post-user">
                    ${escapeHTML(post.username)}
                    <small>Brasil</small>
                </div>
                <button class="post-menu" aria-label="Mais opções">•••</button>
            </div>

            <img class="post-image"
                 src="${escapeHTML(post.image)}"
                 alt="Publicação"
                 loading="lazy">

            <div class="post-actions">
                <button class="action-btn like-btn ${post.liked ? "liked" : ""}"
                        data-action="like"
                        aria-label="Curtir">
                    ${post.liked ? "♥" : "♡"}
                </button>

                <button class="action-btn" data-action="comment" aria-label="Comentar">
                    ♧
                </button>

                <button class="action-btn" data-action="share" aria-label="Compartilhar">
                    ➤
                </button>

                <button class="action-btn save-btn" data-action="save" aria-label="Salvar">
                    ♧
                </button>
            </div>

            <div class="post-info">
                <p class="likes">${post.likes.toLocaleString("pt-BR")} curtidas</p>

                <p class="caption">
                    <strong>${escapeHTML(post.username)}</strong>
                    ${escapeHTML(post.caption)}
                </p>

                <div class="comment-list">
                    ${post.comments.map(comment => `
                        <p class="comment-item">
                            <strong>${escapeHTML(comment.username)}</strong>
                            ${escapeHTML(comment.text)}
                        </p>
                    `).join("")}
                </div>

                <span class="post-time">${escapeHTML(post.time)}</span>
            </div>

            <form class="comment-form">
                <input type="text" placeholder="Adicione um comentário..."
                       maxlength="300" required>
                <button type="submit">Publicar</button>
            </form>

        </article>
    `).join("");
}

// AÇÕES DAS PUBLICAÇÕES
postsContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const postElement = button.closest(".post");
    const post = posts.find(p => p.id === Number(postElement.dataset.id));

    if (!post) return;

    const action = button.dataset.action;

    if (action === "like") {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;

        saveData();
        renderPosts();
    }

    if (action === "comment") {
        postElement.querySelector(".comment-form input").focus();
    }

    if (action === "share") {
        const shareText = `${location.href}`;
        if (navigator.share) {
            navigator.share({
                title: "Instagram Clone",
                text: post.caption,
                url: shareText
            }).catch(() => {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText)
                .then(() => showToast("Link copiado!"))
                .catch(() => showToast("Não foi possível copiar."));
        } else {
            showToast("Compartilhamento indisponível.");
        }
    }

    if (action === "save") {
        button.textContent = button.textContent === "♧" ? "▣" : "♧";
        showToast("Publicação salva!");
    }
});

// COMENTÁRIOS
postsContainer.addEventListener("submit", event => {
    if (!event.target.classList.contains("comment-form")) return;

    event.preventDefault();

    const postElement = event.target.closest(".post");
    const post = posts.find(p => p.id === Number(postElement.dataset.id));
    const input = event.target.querySelector("input");
    const text = input.value.trim();

    if (!text || !post) return;

    post.comments.push({
        username: currentUser.username,
        text
    });

    saveData();
    renderPosts();
});

// SUGESTÕES E SEGUIR
function renderSuggestions() {
    suggestionsContainer.innerHTML = users.map((user, index) => `
        <div class="suggestion">
            <img src="${escapeHTML(user.avatar)}" alt="">
            <div>
                <strong>${escapeHTML(user.username)}</strong>
                <small>${escapeHTML(user.name)}</small>
            </div>
            <button class="follow-button"
                    data-follow="${index}">
                ${user.following ? "Seguindo" : "Seguir"}
            </button>
        </div>
    `).join("");
}

suggestionsContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-follow]");
    if (!button) return;

    const user = users[Number(button.dataset.follow)];
    if (!user) return;

    user.following = !user.following;

    saveData();
    renderSuggestions();

    showToast(user.following
        ? `Você começou a seguir ${user.username}`
        : `Você deixou de seguir ${user.username}`);
});

// CRIAR PUBLICAÇÃO
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const uploadPlaceholder = document.getElementById("uploadPlaceholder");

document.getElementById("createBtn").addEventListener("click", event => {
    event.preventDefault();
    openModal();
});

function openModal() {
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
    imageInput.value = "";
    document.getElementById("captionInput").value = "";
    previewImage.src = "";
    previewImage.style.display = "none";
    uploadPlaceholder.style.display = "block";
    selectedImage = "";
}

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

imageInput.addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Selecione um arquivo de imagem.");
        return;
    }

    if (file.size > 3 * 1024 * 1024) {
        showToast("A imagem deve ter no máximo 3 MB.");
        imageInput.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        selectedImage = reader.result;
        previewImage.src = selectedImage;
        previewImage.style.display = "block";
        uploadPlaceholder.style.display = "none";
    };

    reader.readAsDataURL(file);
});

document.getElementById("publishBtn").addEventListener("click", () => {
    if (!selectedImage) {
        showToast("Escolha uma imagem primeiro!");
        return;
    }

    const caption = document.getElementById("captionInput").value.trim();

    const newPost = {
        id: nextId++,
        username: currentUser.username,
        avatar: currentUser.avatar,
        image: selectedImage,
        caption,
        likes: 0,
        liked: false,
        comments: [],
        time: "AGORA"
    };

    posts.unshift(newPost);

    try {
        saveData();
    } catch (error) {
        posts.shift();
        showToast("Armazenamento cheio. Tente uma imagem menor.");
        return;
    }

    renderPosts();
    closeModal();
    showToast("Publicação compartilhada!");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// NAVEGAÇÃO DEMONSTRATIVA
document.querySelectorAll(".nav-item[data-page]").forEach(item => {
    item.addEventListener("click", event => {
        event.preventDefault();

        const page = item.dataset.page;

        document.querySelectorAll(".nav-item").forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        if (page === "home") {
            renderPosts();
        } else if (page === "profile") {
            showToast("Perfil: seu_usuario");
        } else {
            showToast(`${item.querySelector("span").textContent}: demonstração`);
        }
    });
});

// INICIALIZAÇÃO
renderStories();
renderPosts();
renderSuggestions();
