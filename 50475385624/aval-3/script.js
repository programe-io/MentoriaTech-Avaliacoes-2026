
/* ==========================================
   INSTAGRAM CLONE
   Funcionalidades com JavaScript puro
========================================== */

// USUÁRIO PRINCIPAL

const CURRENT_USER = {
    username: "seuusuario",
    name: "Seu Nome",
    avatar: "https://i.pravatar.cc/150?img=12"
};

// STORIES

const stories = [
    {
        username: "seu story",
        image: CURRENT_USER.avatar,
        storyImage: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
    },
    {
        username: "mariana",
        image: "https://i.pravatar.cc/150?img=5",
        storyImage: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900"
    },
    {
        username: "pedro",
        image: "https://i.pravatar.cc/150?img=11",
        storyImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900"
    },
    {
        username: "ana",
        image: "https://i.pravatar.cc/150?img=47",
        storyImage: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
    },
    {
        username: "lucas",
        image: "https://i.pravatar.cc/150?img=13",
        storyImage: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900"
    },
    {
        username: "julia",
        image: "https://i.pravatar.cc/150?img=44",
        storyImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
    },
    {
        username: "gabriel",
        image: "https://i.pravatar.cc/150?img=68",
        storyImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    }
];

// PUBLICAÇÕES INICIAIS

const defaultPosts = [
    {
        id: "post-1",
        username: "mariana",
        name: "Mariana Oliveira",
        avatar: "https://i.pravatar.cc/150?img=5",
        location: "Rio de Janeiro, Brasil",
        image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1000",
        caption: "Conhecendo lugares novos e criando memórias incríveis! ✨🌎",
        likes: 1248,
        liked: false,
        saved: false,
        time: "Há 2 horas",
        comments: [
            { username: "pedro", text: "Que lugar maravilhoso! 😍" },
            { username: "ana", text: "Quero conhecer também!" }
        ]
    },
    {
        id: "post-2",
        username: "pedro",
        name: "Pedro Santos",
        avatar: "https://i.pravatar.cc/150?img=11",
        location: "São Paulo, Brasil",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
        caption: "Mais um dia estudando programação! Cada linha de código é um novo aprendizado. 💻🚀",
        likes: 856,
        liked: false,
        saved: false,
        time: "Há 4 horas",
        comments: [
            { username: "mariana", text: "Continue assim! 👏" },
            { username: "lucas", text: "Programar é muito bom!" }
        ]
    },
    {
        id: "post-3",
        username: "ana",
        name: "Ana Costa",
        avatar: "https://i.pravatar.cc/150?img=47",
        location: "Praia de Pipa, RN",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000",
        caption: "Um pouco de paz, natureza e tranquilidade. 🌊☀️",
        likes: 2300,
        liked: false,
        saved: false,
        time: "Há 6 horas",
        comments: [
            { username: "julia", text: "Que foto linda!" },
            { username: "gabriel", text: "Aproveita muito!" }
        ]
    },
    {
        id: "post-4",
        username: "lucas",
        name: "Lucas Ferreira",
        avatar: "https://i.pravatar.cc/150?img=13",
        location: "Parque Nacional",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
        caption: "A natureza sempre tem algo incrível para mostrar. 🌿📸",
        likes: 678,
        liked: false,
        saved: false,
        time: "Ontem",
        comments: [
            { username: "ana", text: "Paisagem perfeita!" }
        ]
    },
    {
        id: "post-5",
        username: "julia",
        name: "Julia Martins",
        avatar: "https://i.pravatar.cc/150?img=44",
        location: "Biblioteca",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000",
        caption: "Ler, aprender e evoluir. Nunca pare de estudar! 📚❤️",
        likes: 945,
        liked: false,
        saved: false,
        time: "Ontem",
        comments: [
            { username: "pedro", text: "Ótima escolha de livro!" }
        ]
    }
];

// PERSISTÊNCIA DE DADOS

const STORAGE_KEY = "instagram_clone_data";

function loadData() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (saved) {
            return {
                posts: Array.isArray(saved.posts) ? saved.posts : defaultPosts,
                following: Array.isArray(saved.following) ? saved.following : [],
                darkMode: saved.darkMode === true
            };
        }
    } catch (error) {
        console.error("Erro ao carregar dados:", error);
    }

    return {
        posts: defaultPosts,
        following: [],
        darkMode: false
    };
}

const initialData = loadData();

const state = {
    posts: initialData.posts,
    following: initialData.following,
    darkMode: initialData.darkMode,
    view: "home"
};

function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            posts: state.posts,
            following: state.following,
            darkMode: state.darkMode
        }));
    } catch (error) {
        console.error("Erro ao salvar dados:", error);
        showToast("Não foi possível salvar todos os dados.");
    }
}

// ELEMENTOS DO HTML

const feed = document.getElementById("feed");
const storiesContainer = document.getElementById("stories");
const searchInput = document.getElementById("searchInput");
const pageTitle = document.getElementById("pageTitle");

const createDialog = document.getElementById("createDialog");
const storyDialog = document.getElementById("storyDialog");

const postForm = document.getElementById("postForm");
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const captionInput = document.getElementById("captionInput");

const toast = document.getElementById("toast");

// PROTEÇÃO DE TEXTO HTML

function escapeHTML(text) {
    return String(text ?? "").replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

// FORMATAÇÃO DE NÚMEROS

function formatNumber(number) {
    return Number(number).toLocaleString("pt-BR");
}

// SISTEMA DE NOTIFICAÇÃO

let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}

// STORIES

function renderStories() {
    storiesContainer.innerHTML = stories.map(function(story, index) {
        return `
            <button class="story-item" data-story-index="${index}">
                <div class="story-avatar">
                    <img src="${escapeHTML(story.image)}" alt="${escapeHTML(story.username)}">
                </div>
                <p>${escapeHTML(story.username)}</p>
            </button>
        `;
    }).join("");
}

function openStory(index) {
    const story = stories[index];

    if (!story) return;

    document.getElementById("storyImage").src = story.storyImage;

    document.getElementById("storyUser").textContent =
        story.username === "seu story"
        ? "Seu story"
        : story.username;

    storyDialog.showModal();
}

// PUBLICAÇÕES

function renderPost(post) {
    const visibleComments = post.showAllComments
        ? post.comments
        : post.comments.slice(0, 2);

    const commentsHTML = visibleComments.map(function(comment) {
        return `
            <div class="comment">
                <strong>${escapeHTML(comment.username)}</strong>
                ${escapeHTML(comment.text)}
            </div>
        `;
    }).join("");

    return `
        <article class="post-card" data-post-id="${escapeHTML(post.id)}">

            <div class="post-header">

                <img
                    class="post-avatar"
                    src="${escapeHTML(post.avatar)}"
                    alt="${escapeHTML(post.username)}"
                >

                <div class="post-user-info">
                    <strong>${escapeHTML(post.username)}</strong>
                    <span>${escapeHTML(post.location || "Brasil")} · ${escapeHTML(post.time)}</span>
                </div>

                <button class="more-button" data-action="more" aria-label="Mais opções">
                    ···
                </button>

            </div>

            <div class="post-image-container">
                <img
                    class="post-image"
                    src="${escapeHTML(post.image)}"
                    alt="Publicação de ${escapeHTML(post.username)}"
                    loading="lazy"
                >
            </div>

            <div class="post-actions">

                <button
                    class="action-button ${post.liked ? "liked" : ""}"
                    data-action="like"
                    aria-label="Curtir publicação"
                    aria-pressed="${post.liked}"
                >
                    ${post.liked ? "♥" : "♡"}
                </button>

                <button
                    class="action-button"
                    data-action="focus-comment"
                    aria-label="Comentar"
                >
                    ♧
                </button>

                <button
                    class="action-button"
                    data-action="share"
                    aria-label="Compartilhar"
                >
                    ↗
                </button>

                <button
                    class="action-button save-action ${post.saved ? "saved" : ""}"
                    data-action="save"
                    aria-label="Salvar publicação"
                >
                    ${post.saved ? "▣" : "♧"}
                </button>

            </div>

            <div class="post-details">

                <p class="likes-count">
                    ${formatNumber(post.likes)} curtidas
                </p>

                <p class="post-caption">
                    <strong>${escapeHTML(post.username)}</strong>
                    ${escapeHTML(post.caption)}
                </p>

                ${
                    post.comments.length > 2
                    ? `
                        <button class="view-comments" data-action="view-comments">
                            ${post.showAllComments ? "Ocultar comentários" : "Ver todos os " + post.comments.length + " comentários"}
                        </button>
                    `
                    : ""
                }

                <div class="comment-list">
                    ${commentsHTML}
                </div>

            </div>

            <form class="comment-form">
                <input
                    type="text"
                    name="comment"
                    placeholder="Adicione um comentário..."
                    maxlength="200"
                    autocomplete="off"
                    aria-label="Escreva um comentário"
                >

                <button type="submit">Publicar</button>
            </form>

        </article>
    `;
}

// EXIBIR FEED

function renderFeed() {
    let posts = [...state.posts];

    if (state.view === "saved") {
        posts = posts.filter(function(post) {
            return post.saved;
        });
    }

    if (state.view === "profile") {
        posts = posts.filter(function(post) {
            return post.username === CURRENT_USER.username;
        });
    }

    const search = searchInput.value.trim().toLowerCase();

    if (search) {
        posts = posts.filter(function(post) {
            return (
                post.username.toLowerCase().includes(search) ||
                post.caption.toLowerCase().includes(search) ||
                (post.location || "").toLowerCase().includes(search)
            );
        });
    }

    if (posts.length === 0) {
        let message = "Nenhuma publicação encontrada.";

        if (state.view === "saved") {
            message = "Você ainda não salvou nenhuma publicação.";
        }

        if (state.view === "profile" && !search) {
            message = "Você ainda não publicou nenhuma foto. Compartilhe seu primeiro momento!";
        }

        feed.innerHTML = `
            <div class="empty-state">
                <h2>Não há publicações aqui.</h2>
                <p>${message}</p>
            </div>
        `;

        return;
    }

    feed.innerHTML = posts.map(renderPost).join("");
}

// NAVEGAÇÃO

function changeView(view) {
    state.view = view;

    const titles = {
        home: "Página inicial",
        explore: "Explorar",
        saved: "Publicações salvas",
        profile: "Meu perfil"
    };

    pageTitle.textContent = titles[view] || "Página inicial";

    document.querySelectorAll(".nav-item").forEach(function(item) {
        item.classList.toggle(
            "active",
            item.dataset.view === view
        );
    });

    renderFeed();
}

// SUGESTÕES DE PERFIS

const suggestions = [
    {
        username: "gabriel",
        name: "Gabriel Souza",
        image: "https://i.pravatar.cc/100?img=68"
    },
    {
        username: "julia",
        name: "Julia Martins",
        image: "https://i.pravatar.cc/100?img=44"
    },
    {
        username: "lucas",
        name: "Lucas Ferreira",
        image: "https://i.pravatar.cc/100?img=13"
    },
    {
        username: "ana",
        name: "Ana Costa",
        image: "https://i.pravatar.cc/100?img=47"
    }
];

function renderSuggestions() {
    const container = document.getElementById("suggestionList");

    container.innerHTML = suggestions.map(function(person) {
        const following = state.following.includes(person.username);

        return `
            <div class="suggestion-item">

                <img src="${person.image}" alt="${person.username}">

                <div class="suggestion-info">
                    <strong>${escapeHTML(person.username)}</strong>
                    <small>${escapeHTML(person.name)}</small>
                </div>

                <button
                    class="follow-button ${following ? "following" : ""}"
                    data-follow="${escapeHTML(person.username)}"
                >
                    ${following ? "Seguindo" : "Seguir"}
                </button>

            </div>
        `;
    }).join("");
}

// CURTIR, SALVAR E COMPARTILHAR

function findPost(id) {
    return state.posts.find(function(post) {
        return post.id === id;
    });
}

function toggleLike(post) {
    if (!post) return;

    post.liked = !post.liked;

    post.likes += post.liked ? 1 : -1;

    if (post.likes < 0) {
        post.likes = 0;
    }

    saveData();
    renderFeed();
}

function toggleSave(post) {
    if (!post) return;

    post.saved = !post.saved;

    saveData();
    renderFeed();

    showToast(
        post.saved
        ? "Publicação salva!"
        : "Publicação removida dos salvos."
    );
}

async function sharePost(post) {
    if (!post) return;

    const shareText =
        "Confira esta publicação de @" + post.username + " no Instagram Clone!";

    try {
        await navigator.clipboard.writeText(shareText);
        showToast("Texto da publicação copiado!");
    } catch (error) {
        showToast("Não foi possível copiar o texto.");
    }
}

// CRIAÇÃO DE PUBLICAÇÃO

function openCreateDialog() {
    postForm.reset();

    imagePreview.hidden = true;
    imagePreview.src = "";

    document.getElementById("characterCount").textContent = "0";

    createDialog.showModal();
}

// PRÉ-VISUALIZAÇÃO DA IMAGEM

imageInput.addEventListener("change", function() {
    const file = imageInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Selecione um arquivo de imagem.");
        imageInput.value = "";
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showToast("A imagem deve ter no máximo 10 MB.");
        imageInput.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        imagePreview.src = event.target.result;
        imagePreview.hidden = false;
    };

    reader.onerror = function() {
        showToast("Erro ao carregar a imagem.");
    };

    reader.readAsDataURL(file);
});

// CONTADOR DE CARACTERES

captionInput.addEventListener("input", function() {
    document.getElementById("characterCount").textContent =
        captionInput.value.length;
});

// REDIMENSIONAMENTO DA IMAGEM

function compressImage(file) {
    return new Promise(function(resolve, reject) {

        const reader = new FileReader();

        reader.onload = function(event) {

            const image = new Image();

            image.onload = function() {

                const canvas = document.createElement("canvas");

                const maxWidth = 1200;
                const scale = Math.min(1, maxWidth / image.width);

                canvas.width = image.width * scale;
                canvas.height = image.height * scale;

                const context = canvas.getContext("2d");

                context.fillStyle = "#ffffff";
                context.fillRect(0, 0, canvas.width, canvas.height);

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                resolve(canvas.toDataURL("image/jpeg", 0.78));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);

    });
}

// PUBLICAR NOVO POST

postForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const file = imageInput.files[0];
    const caption = captionInput.value.trim();

    if (!file) {
        showToast("Escolha uma imagem para publicar.");
        return;
    }

    if (!caption) {
        showToast("Escreva uma legenda para sua publicação.");
        return;
    }

    if (typeof imagePreview.src !== "string" || imagePreview.hidden) {
        showToast("Aguarde o carregamento da imagem.");
        return;
    }

    const publishButton = document.getElementById("publishButton");

    publishButton.disabled = true;
    publishButton.textContent = "Publicando...";

    try {
        const compressedImage = await compressImage(file);

        const newPost = {
            id: "post-" + Date.now(),
            username: CURRENT_USER.username,
            name: CURRENT_USER.name,
            avatar: CURRENT_USER.avatar,
            location: "Minha localização",
            image: compressedImage,
            caption: caption,
            likes: 0,
            liked: false,
            saved: false,
            time: "Agora",
            comments: []
        };

        state.posts.unshift(newPost);

        saveData();

        postForm.reset();
        imagePreview.src = "";
        imagePreview.hidden = true;

        document.getElementById("characterCount").textContent = "0";

        createDialog.close();

        searchInput.value = "";
        changeView("home");

        showToast("Sua publicação foi compartilhada!");

    } catch (error) {
        console.error("Erro ao publicar:", error);
        showToast("Não foi possível publicar a imagem.");
    } finally {
        publishButton.disabled = false;
        publishButton.textContent = "Compartilhar";
    }
});

// COMENTÁRIOS

feed.addEventListener("submit", function(event) {
    const form = event.target.closest(".comment-form");

    if (!form) return;

    event.preventDefault();

    const card = form.closest(".post-card");
    const post = findPost(card.dataset.postId);

    const input = form.querySelector("input");
    const commentText = input.value.trim();

    if (!commentText) {
        showToast("Digite um comentário.");
        return;
    }

    post.comments.push({
        username: CURRENT_USER.username,
        text: commentText
    });

    saveData();
    renderFeed();

    showToast("Comentário publicado!");
});

// CLIQUES NO FEED

feed.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const card = button.closest(".post-card");

    if (!card) return;

    const post = findPost(card.dataset.postId);

    if (button.dataset.action === "like") {
        toggleLike(post);
    }

    if (button.dataset.action === "save") {
        toggleSave(post);
    }

    if (button.dataset.action === "focus-comment") {
        card.querySelector(".comment-form input").focus();
    }

    if (button.dataset.action === "share") {
        sharePost(post);
    }

    if (button.dataset.action === "view-comments") {
        post.showAllComments = !post.showAllComments;
        renderFeed();
    }

    if (button.dataset.action === "more") {
        showToast("Você está visualizando uma publicação.");
    }

});

// BUSCA DE PUBLICAÇÕES

searchInput.addEventListener("input", function() {
    renderFeed();
});

// SEGUIR PERFIS

document.getElementById("suggestionList").addEventListener("click", function(event) {

    const button = event.target.closest("[data-follow]");

    if (!button) return;

    const username = button.dataset.follow;

    if (state.following.includes(username)) {
        state.following = state.following.filter(function(item) {
            return item !== username;
        });

        showToast("Você deixou de seguir @" + username);
    } else {
        state.following.push(username);
        showToast("Você começou a seguir @" + username);
    }

    saveData();
    renderSuggestions();

});

// EVENTOS GERAIS DA PÁGINA

document.addEventListener("click", function(event) {

    // NAVEGAÇÃO

    const viewButton = event.target.closest("[data-view]");

    if (viewButton) {
        changeView(viewButton.dataset.view);
    }

    // AÇÕES

    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) return;

    const action = actionButton.dataset.action;

    if (action === "create") {
        openCreateDialog();
    }

    if (action === "close-create") {
        createDialog.close();
    }

    if (action === "close-story") {
        storyDialog.close();
    }

    if (action === "notifications") {
        showToast("Você está em dia com suas notificações!");
    }

    if (action === "theme") {
        state.darkMode = !state.darkMode;

        document.body.classList.toggle("dark", state.darkMode);

        saveData();

        showToast(
            state.darkMode
            ? "Modo escuro ativado."
            : "Modo claro ativado."
        );
    }

});

// ABRIR STORIES

storiesContainer.addEventListener("click", function(event) {

    const storyButton = event.target.closest("[data-story-index]");

    if (!storyButton) return;

    openStory(Number(storyButton.dataset.storyIndex));

});

// FECHAR MODAIS AO CLICAR FORA

createDialog.addEventListener("click", function(event) {
    if (event.target === createDialog) {
        createDialog.close();
    }
});

storyDialog.addEventListener("click", function(event) {
    if (event.target === storyDialog) {
        storyDialog.close();
    }
});

// INICIALIZAÇÃO

function initializeApp() {

    // Aplicar o tema salvo

    document.body.classList.toggle("dark", state.darkMode);

    // Mostrar stories

    renderStories();

    // Mostrar publicações

    renderFeed();

    // Mostrar sugestões

    renderSuggestions();

    console.log("Instagram Clone iniciado com sucesso!");

}

// INICIAR A APLICAÇÃO

initializeApp();

