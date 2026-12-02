
/* ==========================================
   INSTAGRAM CLONE - JAVASCRIPT
========================================== */

// ELEMENTOS HTML
const feedArea = document.querySelector(".feed-area");

// DADOS INICIAIS
let posts = [
    {
        id: 1,
        user: "maria.silva",
        avatar: "https://i.pravatar.cc/100?img=47",
        image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900",
        description: "A vida fica mais bonita quando aprendemos a apreciar os pequenos momentos. ✨",
        likes: 1245,
        liked: false,
        saved: false,
        comments: ["Foto maravilhosa! ❤️", "Que lugar lindo!"]
    },
    {
        id: 2,
        user: "joao.oficial",
        avatar: "https://i.pravatar.cc/100?img=33",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        description: "Que nunca faltem motivos para explorar o mundo! 🌎",
        likes: 876,
        liked: false,
        saved: false,
        comments: ["Perfeito!", "Que paisagem!"]
    }
];

// CARREGAR DADOS SALVOS
function loadPosts() {
    try {
        const savedPosts = localStorage.getItem("instagram_posts");

        if (savedPosts) {
            const parsedPosts = JSON.parse(savedPosts);

            if (Array.isArray(parsedPosts)) {
                posts = parsedPosts;
            }
        }
    } catch (error) {
        console.error("Erro ao carregar publicações:", error);
    }
}

// SALVAR DADOS
function savePosts() {
    localStorage.setItem("instagram_posts", JSON.stringify(posts));
}

// ESCAPAR TEXTO PARA EVITAR HTML INJETADO
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// MOSTRAR PUBLICAÇÕES
function renderPosts(list = posts) {
    if (!feedArea) return;

    feedArea.querySelectorAll(".post").forEach(post => post.remove());

    list.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const commentsHTML = post.comments.map(comment => `
            <p class="comment">
                ${escapeHTML(comment)}
            </p>
        `).join("");

        article.innerHTML = `
            <header class="post-header">
                <div class="user-info">
                    <img src="${escapeHTML(post.avatar)}" alt="">
                    <strong>${escapeHTML(post.user)}</strong>
                </div>

                <button class="options" type="button">•••</button>
            </header>

            <img
                class="post-image"
                src="${escapeHTML(post.image)}"
                alt="Imagem publicada por ${escapeHTML(post.user)}"
            >

            <div class="post-actions">
                <div>
                    <button class="like-btn" data-id="${post.id}" type="button">
                        ${post.liked ? "❤️" : "♡"}
                    </button>

                    <button class="focus-comment" type="button">💬</button>

                    <button class="share-btn" data-id="${post.id}" type="button">
                        ➤
                    </button>
                </div>

                <button class="save-btn" data-id="${post.id}" type="button">
                    ${post.saved ? "🔖" : "♧"}
                </button>
            </div>

            <div class="post-description">
                <strong>${post.likes.toLocaleString("pt-BR")} curtidas</strong>

                <p>
                    <strong>${escapeHTML(post.user)}</strong>
                    ${escapeHTML(post.description)}
                </p>

                <div class="comments-list">
                    ${commentsHTML}
                </div>
            </div>

            <form class="comment-box" data-id="${post.id}">
                <input
                    type="text"
                    placeholder="Adicione um comentário..."
                    maxlength="200"
                    required
                >
                <button type="submit">Publicar</button>
            </form>
        `;

        feedArea.appendChild(article);
    });
}

// CURTIR, SALVAR, COMENTAR E COMPARTILHAR
if (feedArea) {
    feedArea.addEventListener("click", async event => {
        const button = event.target.closest("button");
        if (!button) return;

        const id = Number(button.dataset.id);
        const post = posts.find(item => item.id === id);

        if (button.classList.contains("like-btn") && post) {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;

            savePosts();
            renderPosts();
        }

        if (button.classList.contains("save-btn") && post) {
            post.saved = !post.saved;

            savePosts();
            renderPosts();
        }

        if (button.classList.contains("focus-comment")) {
            button.closest(".post")
                ?.querySelector(".comment-box input")
                ?.focus();
        }

        if (button.classList.contains("share-btn") && post) {
            const text = `Confira a publicação de @${post.user}: ${post.description}`;

            try {
                if (navigator.share) {
                    await navigator.share({ text });
                } else if (navigator.clipboard) {
                    await navigator.clipboard.writeText(text);
                    alert("Publicação copiada!");
                } else {
                    alert(text);
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Erro ao compartilhar:", error);
                }
            }
        }
    });

    // ADICIONAR COMENTÁRIOS
    feedArea.addEventListener("submit", event => {
        if (!event.target.classList.contains("comment-box")) return;

        event.preventDefault();

        const id = Number(event.target.dataset.id);
        const input = event.target.querySelector("input");
        const comment = input.value.trim();

        const post = posts.find(item => item.id === id);

        if (!post || !comment) return;

        post.comments.push(comment);

        savePosts();
        renderPosts();
    });
}

// CRIAR PUBLICAÇÃO
function createPost(description, imageURL = "") {
    const text = description.trim();

    if (!text) {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    const newPost = {
        id: Date.now(),
        user: "meu_perfil",
        avatar: "https://i.pravatar.cc/100?img=12",
        image: imageURL.trim() || "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        description: text,
        likes: 0,
        liked: false,
        saved: false,
        comments: []
    };

    posts.unshift(newPost);

    savePosts();
    renderPosts();
}

// FORMULÁRIO DE NOVA PUBLICAÇÃO
function setupCreatePost() {
    const form = document.querySelector("#create-post-form");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const description = form.querySelector("#new-post-text").value;
        const image = form.querySelector("#new-post-image")?.value || "";

        createPost(description, image);
        form.reset();

        alert("Publicação criada com sucesso!");
    });
}

// PESQUISAR PUBLICAÇÕES
function setupSearch() {
    const search = document.querySelector("#search-input");

    if (!search) return;

    search.addEventListener("input", () => {
        const value = search.value.toLowerCase().trim();

        const filtered = posts.filter(post =>
            post.user.toLowerCase().includes(value) ||
            post.description.toLowerCase().includes(value)
        );

        renderPosts(filtered);
    });
}

// SEGUIR PERFIS
function setupFollow() {
    document.addEventListener("click", event => {
        const button = event.target.closest(".follow-btn");

        if (!button) return;

        const following = button.dataset.following !== "true";

        button.dataset.following = String(following);
        button.textContent = following ? "Seguindo" : "Seguir";
        button.classList.toggle("following", following);
    });
}

// INICIALIZAÇÃO
loadPosts();
renderPosts();
setupCreatePost();
setupSearch();
setupFollow();
