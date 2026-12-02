
// ========================================
// FEED DE TAROT - JAVASCRIPT
// ========================================

// Seletores
const feedContainer = document.querySelector("#feed-container");
const postForm = document.querySelector("#post-form");
const postInput = document.querySelector("#post-content");
const searchInput = document.querySelector("#search-input");

// Publicações iniciais
let posts = [
    {
        id: 1,
        user: "oraculo_mistico",
        avatar: "https://i.pravatar.cc/100?img=47",
        image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=900",
        text: "A energia de hoje pede calma, intuição e conexão com seu interior. ✨🔮",
        likes: 128,
        liked: false,
        comments: ["Que mensagem linda! 💜", "Precisava ler isso hoje."]
    },
    {
        id: 2,
        user: "universo_tarot",
        avatar: "https://i.pravatar.cc/100?img=44",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900",
        text: "A carta A Estrela representa esperança, renovação e fé no futuro. ⭐",
        likes: 95,
        liked: false,
        comments: ["Minha carta favorita!", "Gratidão pela mensagem."]
    },
    {
        id: 3,
        user: "cartas_da_alma",
        avatar: "https://i.pravatar.cc/100?img=49",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
        text: "Confie no processo. Algumas respostas chegam quando aprendemos a silenciar. 🌙",
        likes: 76,
        liked: false,
        comments: []
    }
];

// Criar publicação
function renderPosts(lista = posts) {
    if (!feedContainer) return;

    feedContainer.innerHTML = "";

    if (lista.length === 0) {
        feedContainer.innerHTML = `
            <p class="empty-feed">Nenhuma publicação encontrada.</p>
        `;
        return;
    }

    lista.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        article.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="Foto de ${post.user}">
                <strong>@${post.user}</strong>
            </div>

            <img class="post-image" src="${post.image}" alt="Imagem da publicação">

            <div class="post-actions">
                <button class="like-button" data-id="${post.id}">
                    ${post.liked ? "❤️" : "🤍"} Curtir
                </button>

                <button class="comment-button" data-id="${post.id}">
                    💬 Comentar
                </button>

                <button class="share-button" data-id="${post.id}">
                    ↗ Compartilhar
                </button>
            </div>

            <p class="likes-count">
                <strong>${post.likes}</strong> curtidas
            </p>

            <p class="post-text">
                <strong>@${post.user}</strong> ${post.text}
            </p>

            <div class="comments-list">
                ${post.comments.map(comment => `
                    <p class="comment">
                        ${escapeHTML(comment)}
                    </p>
                `).join("")}
            </div>

            <form class="comment-form" data-id="${post.id}">
                <input
                    type="text"
                    placeholder="Adicione um comentário..."
                    maxlength="200"
                    required
                >
                <button type="submit">Enviar</button>
            </form>
        `;

        feedContainer.appendChild(article);
    });
}

// Evitar inserir HTML enviado pelo usuário
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Curtir e compartilhar
if (feedContainer) {
    feedContainer.addEventListener("click", async event => {
        const button = event.target.closest("button");
        if (!button) return;

        const id = Number(button.dataset.id);
        const post = posts.find(item => item.id === id);

        if (!post) return;

        if (button.classList.contains("like-button")) {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;
            renderPosts();
        }

        if (button.classList.contains("comment-button")) {
            const input = button.closest(".post").querySelector(".comment-form input");
            input?.focus();
        }

        if (button.classList.contains("share-button")) {
            const shareText = `Confira esta publicação de @${post.user}: ${post.text}`;

            if (navigator.share) {
                try {
                    await navigator.share({ text: shareText });
                } catch (error) {
                    console.log("Compartilhamento cancelado.");
                }
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(shareText);
                alert("Texto da publicação copiado!");
            } else {
                alert(shareText);
            }
        }
    });

    // Adicionar comentários
    feedContainer.addEventListener("submit", event => {
        if (!event.target.classList.contains("comment-form")) return;

        event.preventDefault();

        const id = Number(event.target.dataset.id);
        const input = event.target.querySelector("input");
        const comment = input.value.trim();

        const post = posts.find(item => item.id === id);

        if (!post || !comment) return;

        post.comments.push(comment);
        renderPosts();
    });
}

// Criar nova publicação
if (postForm) {
    postForm.addEventListener("submit", event => {
        event.preventDefault();

        const text = postInput.value.trim();

        if (!text) {
            alert("Escreva algo antes de publicar!");
            return;
        }

        const newPost = {
            id: Date.now(),
            user: "meu_perfil",
            avatar: "https://i.pravatar.cc/100?img=12",
            image: "",
            text,
            likes: 0,
            liked: false,
            comments: []
        };

        posts.unshift(newPost);
        renderPosts();
        postForm.reset();
    });
}

// Pesquisar publicações
if (searchInput) {
    searchInput.addEventListener("input", () => {
        const search = searchInput.value.toLowerCase().trim();

        const filteredPosts = posts.filter(post =>
            post.text.toLowerCase().includes(search) ||
            post.user.toLowerCase().includes(search)
        );

        renderPosts(filteredPosts);
    });
}

// Inicializar feed
renderPosts();
