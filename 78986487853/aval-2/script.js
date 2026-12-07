/**
 * Estado inicial da aplicação com publicações realistas da comunidade
 * discutindo o drop Minecraft 26.4 (Deep Freeze).
 */
let posts = [
    {
        id: 1,
        author: "KauaRedstone",
        initials: "KR",
        avatarColor: "#0284c7",
        role: "Construtor",
        topic: "Calcita",
        timestamp: Date.now() - 1000 * 60 * 14, // 14 min atrás
        content: "Os novos tijolos de calcita polida e pilares mudaram completamente minhas construções de castelo! Misturar calcita com tijolos de neve dá um contraste absurdamente limpo sem precisar usar quartzo o tempo todo.",
        likes: 42,
        likedByMe: false,
        comments: [
            {
                author: "LariCraft",
                text: "Sim!! E finalmente dá para farmar/encontrar calcita com muito mais facilidade nas Cavernas de Gelo."
            },
            {
                author: "Pedro_PVP",
                text: "Testei com iluminação de lanterna do mar por trás, fica surreal."
            }
        ]
    },
    {
        id: 2,
        author: "DudaExplorer",
        initials: "DE",
        avatarColor: "#be123c",
        role: "Sobrevivência",
        topic: "Frostbite",
        timestamp: Date.now() - 1000 * 60 * 48, // 48 min atrás
        content: "Aviso para quem vai descer nas Cavernas de Gelo sem bota de couro ou escudo: o mob Frostbite acerta aquelas bolas de gelo de muito longe e o efeito de Congelamento (Freezing) drena vida bem rápido se você ficar encurralado.",
        likes: 67,
        likedByMe: true,
        comments: [
            {
                author: "GuiMinerador",
                text: "Descobri isso da pior forma possível... perdi meu set de diamante tentando fugir pisando no gelo quebradiço."
            }
        ]
    },
    {
        id: 3,
        author: "VinnyTinker",
        initials: "VT",
        avatarColor: "#6d28d9",
        role: "Técnico",
        topic: "Geral",
        timestamp: Date.now() - 1000 * 60 * 130, // 2h atrás
        content: "Melhor adição silenciosa da 26.4: colocar um baú em cima da Jukebox para tocar discos em sequência! Já montei um sistema de som automático na minha base principal com o disco novo do Hyper Potions.",
        likes: 95,
        likedByMe: false,
        comments: []
    },
    {
        id: 4,
        author: "Bia_Bedrock",
        initials: "BB",
        avatarColor: "#047857",
        role: "Aventureira",
        topic: "CavernasDeGelo",
        timestamp: Date.now() - 1000 * 60 * 240, // 4h atrás
        content: "Cuidado ao minerar no teto das Cavernas de Gelo! Se você quebrar o bloco de cima de uma estalactite de gelo, a coluna inteira despenca e dá um dano absurdo. Ótimo para fazer armadilhas em servidor SMP.",
        likes: 31,
        likedByMe: false,
        comments: [
            {
                author: "KauaRedstone",
                text: "Já estou pensando em usar pistões para derrubar estalactites na entrada da minha base secreta haha."
            }
        ]
    }
];

// Estado de filtros e ordenação
let currentFilter = "all";
let currentSort = "recent";

// Elementos do DOM
const feedContainer = document.getElementById("feed-container");
const publishBtn = document.getElementById("publish-btn");
const usernameInput = document.getElementById("username-input");
const postContentInput = document.getElementById("post-content");
const topicSelect = document.getElementById("topic-select");
const filterStatus = document.getElementById("filter-status");
const hashtagBtns = document.querySelectorAll(".hashtag-btn");
const sortBtns = document.querySelectorAll(".sort-btn");

/**
 * Formata timestamps em tempo relativo legível (ex: "agora mesmo", "15 min atrás")
 */
function formatRelativeTime(timestamp) {
    const diffSeconds = Math.floor((Date.now() - timestamp) / 1000);
    if (diffSeconds < 60) return "agora mesmo";
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes} min atrás`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h atrás`;
    return `${Math.floor(diffHours / 24)}d atrás`;
}

/**
 * Proteção simples contra injeção de HTML (XSS) ao renderizar texto do usuário
 */
function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Renderiza toda a lista de posts de acordo com o filtro e ordenação ativos
 */
function renderFeed() {
    // 1. Filtragem
    let filteredPosts = posts.filter(post => {
        if (currentFilter === "all") return true;
        return post.topic === currentFilter;
    });

    // 2. Ordenação
    filteredPosts.sort((a, b) => {
        if (currentSort === "popular") {
            return b.likes - a.likes;
        }
        return b.timestamp - a.timestamp;
    });

    // 3. Limpa o container e constrói os cards
    feedContainer.innerHTML = "";

    if (filteredPosts.length === 0) {
        feedContainer.innerHTML = `
            <div class="card" style="text-align: center; color: var(--text-secondary);">
                Nenhuma postagem encontrada neste tópico ainda. Seja o primeiro a comentar!
            </div>
        `;
        return;
    }

    filteredPosts.forEach(post => {
        const postElement = document.createElement("article");
        postElement.className = "card post-card";
        postElement.dataset.id = post.id;

        const commentsHTML = post.comments.map(c => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author">${escapeHTML(c.author)}</span>
                </div>
                <p>${escapeHTML(c.text)}</p>
            </div>
        `).join("");

        postElement.innerHTML = `
            <div class="post-header">
                <div class="author-info">
                    <div class="avatar" style="background-color: ${post.avatarColor};">
                        ${escapeHTML(post.initials)}
                    </div>
                    <div class="author-meta">
                        <h4>
                            ${escapeHTML(post.author)}
                            <span class="role-badge">${escapeHTML(post.role)}</span>
                        </h4>
                        <span class="post-time">${formatRelativeTime(post.timestamp)}</span>
                    </div>
                </div>
                <span class="topic-pill">#${escapeHTML(post.topic)}</span>
            </div>

            <div class="post-body">${escapeHTML(post.content)}</div>

            <div class="post-actions">
                <button class="action-btn like-btn ${post.likedByMe ? "liked" : ""}" data-id="${post.id}">
                    <span>${post.likedByMe ? "❤️" : "🤍"}</span>
                    <span>${post.likes} Curtidas</span>
                </button>
                <button class="action-btn toggle-comments-btn" data-id="${post.id}">
                    <span>💬</span>
                    <span>${post.comments.length} Comentários</span>
                </button>
            </div>

            <div class="comments-section" id="comments-${post.id}">
                <div class="comment-list">
                    ${commentsHTML}
                </div>
                <form class="comment-form" data-id="${post.id}">
                    <input type="text" placeholder="Escreva uma resposta..." required maxlength="180">
                    <button type="submit" class="btn-reply">Responder</button>
                </form>
            </div>
        `;

        feedContainer.appendChild(postElement);
    });
}

/**
 * Adiciona uma nova postagem ao topo do feed
 */
function handlePublish() {
    const rawName = usernameInput.value.trim() || "Jogador_Anonimo";
    const content = postContentInput.value.trim();
    const topic = topicSelect.value;

    if (!content) {
        postContentInput.focus();
        return;
    }

    const initials = rawName.substring(0, 2).toUpperCase();
    const avatarColors = ["#0284c7", "#059669", "#7c3aed", "#d97706", "#db2777"];
    const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const newPost = {
        id: Date.now(),
        author: rawName,
        initials: initials,
        avatarColor: randomColor,
        role: "Comunidade",
        topic: topic,
        timestamp: Date.now(),
        content: content,
        likes: 1,
        likedByMe: true,
        comments: []
    };

    posts.unshift(newPost);
    postContentInput.value = "";
    renderFeed();
}

// =========================================
// EVENT LISTENERS (DELEGAÇÃO DE EVENTOS)
// =========================================

publishBtn.addEventListener("click", handlePublish);

// Permite publicar usando Ctrl + Enter no textarea
postContentInput.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") {
        handlePublish();
    }
});

// Delegação de cliques para curtir e abrir comentários
feedContainer.addEventListener("click", (e) => {
    const likeBtn = e.target.closest(".like-btn");
    if (likeBtn) {
        const postId = Number(likeBtn.dataset.id);
        const post = posts.find(p => p.id === postId);
        if (post) {
            post.likedByMe = !post.likedByMe;
            post.likes += post.likedByMe ? 1 : -1;
            renderFeed();
        }
        return;
    }

    const commentBtn = e.target.closest(".toggle-comments-btn");
    if (commentBtn) {
        const postId = commentBtn.dataset.id;
        const section = document.getElementById(`comments-${postId}`);
        if (section) {
            section.classList.toggle("open");
        }
    }
});

// Delegação de envio de novos comentários
feedContainer.addEventListener("submit", (e) => {
    if (e.target.classList.contains("comment-form")) {
        e.preventDefault();
        const postId = Number(e.target.dataset.id);
        const input = e.target.querySelector("input");
        const replyText = input.value.trim();

        if (!replyText) return;

        const post = posts.find(p => p.id === postId);
        if (post) {
            const authorName = usernameInput.value.trim() || "Você";
            post.comments.push({
                author: authorName,
                text: replyText
            });
            renderFeed();
            // Mantém a aba de comentários aberta após responder
            const updatedSection = document.getElementById(`comments-${postId}`);
            if (updatedSection) updatedSection.classList.add("open");
        }
    }
});

// Filtros por Hashtags na barra lateral
hashtagBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        hashtagBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentFilter = btn.dataset.filter;
        filterStatus.innerHTML = currentFilter === "all"
            ? `Mostrando: <strong>Todas as discussões</strong>`
            : `Filtrando por: <strong>#${currentFilter}</strong>`;

        renderFeed();
    });
});

// Ordenação (Recentes vs Populares)
sortBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        sortBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentSort = btn.dataset.sort;
        renderFeed();
    });
});

// Inicializa o feed ao carregar a página
renderFeed();