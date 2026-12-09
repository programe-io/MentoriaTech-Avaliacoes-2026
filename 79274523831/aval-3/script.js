
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const photo = (id, width = 700) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const people = [
    {
        user: "mariana",
        name: "Mariana Costa",
        avatar: photo("photo-1534528741775-53994a69daeb", 100),
        story: photo("photo-1518837695005-2083093ee35b"),
        following: false
    },
    {
        user: "pedro",
        name: "Pedro Henrique",
        avatar: photo("photo-1500648767791-00dcc994a43e", 100),
        story: photo("photo-1500530855697-b586d89ba3ee"),
        following: false
    },
    {
        user: "ana",
        name: "Ana Beatriz",
        avatar: photo("photo-1531123897727-8f129e1688ce", 100),
        story: photo("photo-1470770841072-f978cf4d019e"),
        following: false
    },
    {
        user: "gabriel",
        name: "Gabriel Lima",
        avatar: photo("photo-1506794778202-cad84cf45f1d", 100),
        story: photo("photo-1470252649378-9c29740c9fa8"),
        following: false
    },
    {
        user: "julia",
        name: "Julia Martins",
        avatar: photo("photo-1524504388940-b1c1722653e1", 100),
        story: photo("photo-1501785888041-af3ef285b470"),
        following: false
    }
];

const initialPosts = [
    {
        id: 1,
        user: "mariana",
        image: photo("photo-1470770841072-f978cf4d019e"),
        caption: "Às vezes tudo que precisamos é de um lugar tranquilo. 🌿",
        likes: 248,
        liked: false,
        comments: ["Que lugar maravilhoso!", "Preciso conhecer!"],
        saved: false
    },
    {
        id: 2,
        user: "pedro",
        image: photo("photo-1500530855697-b586d89ba3ee"),
        caption: "Colecionando momentos e não coisas. ✨",
        likes: 156,
        liked: false,
        comments: ["Linda fotografia!", "Perfeito demais."],
        saved: false
    },
    {
        id: 3,
        user: "ana",
        image: photo("photo-1501785888041-af3ef285b470"),
        caption: "A natureza sempre encontra uma forma de nos surpreender. 💚",
        likes: 532,
        liked: false,
        comments: ["Que vista!", "Incrível ❤️"],
        saved: false
    },
    {
        id: 4,
        user: "gabriel",
        image: photo("photo-1518837695005-2083093ee35b"),
        caption: "O mar tem uma maneira especial de acalmar a alma. 🌊",
        likes: 89,
        liked: false,
        comments: ["Amo o mar!"],
        saved: false
    },
    {
        id: 5,
        user: "julia",
        image: photo("photo-1490750967868-88aa4486c946"),
        caption: "Pequenos detalhes fazem toda a diferença. 🌸",
        likes: 315,
        liked: false,
        comments: ["Muito lindo!"],
        saved: false
    }
];

function load(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch {
        return fallback;
    }
}

let posts = load("instaverse_posts", initialPosts);
let profile = load("instaverse_profile", {
    username: "victoria",
    fullname: "Victoria Silva",
    bio: "✨ Fotografias, viagens e momentos especiais.\n🌎 Vivendo cada detalhe.",
    followers: 1200,
    following: 320
});

let notifications = load("instaverse_notifications", [
    { text: "mariana curtiu sua publicação.", user: "mariana" },
    { text: "pedro começou a seguir você.", user: "pedro" },
    { text: "ana comentou: Que fotografia linda!", user: "ana" }
]);

let conversations = load("instaverse_messages", {
    mariana: ["Oi! Tudo bem?"],
    pedro: ["E aí! Como você está?"]
});

let currentChat = null;
let currentStory = null;
let toastTimer;

function save() {
    localStorage.setItem("instaverse_posts", JSON.stringify(posts));
    localStorage.setItem("instaverse_profile", JSON.stringify(profile));
    localStorage.setItem("instaverse_notifications", JSON.stringify(notifications));
    localStorage.setItem("instaverse_messages", JSON.stringify(conversations));
}

function person(username) {
    return people.find(p => p.user === username) || {
        user: username,
        name: username,
        avatar: "https://placehold.co/100x100?text=U"
    };
}

function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// NAVEGAÇÃO

function navigate(page) {
    $$(".page").forEach(p => p.classList.remove("active"));
    $$(".nav-btn[data-page]").forEach(b => b.classList.remove("active"));

    const target = $(`#${page}Page`);
    if (target) target.classList.add("active");

    const button = $(`.nav-btn[data-page="${page}"]`);
    if (button) button.classList.add("active");

    const titles = {
        home: "Início",
        explore: "Explorar",
        profile: "Meu perfil",
        messages: "Mensagens",
        notifications: "Notificações"
    };

    $("#pageTitle").textContent = titles[page] || "InstaVerse";

    if (page === "profile") renderProfile();
    if (page === "explore") renderExplore();
    if (page === "notifications") renderNotifications();
}

$$("[data-page]").forEach(button => {
    button.addEventListener("click", e => {
        e.preventDefault();
        navigate(button.dataset.page);
    });
});

// STORIES

function renderStories() {
    const container = $("#stories");

    container.innerHTML = `
        <div class="story" data-story="own">
            <div class="story-ring">
                <img src="${photo("photo-1534528741775-53994a69daeb", 100)}">
            </div>
            <small>Seu story +</small>
        </div>
    `;

    people.forEach(p => {
        container.innerHTML += `
            <div class="story" data-story="${p.user}">
                <div class="story-ring">
                    <img src="${p.avatar}">
                </div>
                <small>${p.user}</small>
            </div>
        `;
    });
}

$("#stories").addEventListener("click", e => {
    const story = e.target.closest("[data-story]");
    if (!story) return;

    const username = story.dataset.story;

    if (username === "own") {
        $("#openCreate").click();
        return;
    }

    currentStory = person(username);

    $("#storyContent").innerHTML = `
        <div class="story-content">
            <div class="story-user">${currentStory.user}</div>
            <img src="${currentStory.story}">
        </div>
    `;

    $("#storyProgress").style.animation = "none";
    void $("#storyProgress").offsetWidth;
    $("#storyProgress").style.animation = "progress 5s linear forwards";

    $("#storyModal").classList.add("show");

    clearTimeout(window.storyTimer);
    window.storyTimer = setTimeout(closeStory, 5000);
});

function closeStory() {
    $("#storyModal").classList.remove("show");
    clearTimeout(window.storyTimer);
}

$("#closeStory").addEventListener("click", closeStory);

// FEED

function renderFeed(filter = "") {
    const container = $("#feed");

    const filtered = posts.filter(post => {
        const p = person(post.user);
        return `${p.name} ${p.user} ${post.caption}`
            .toLowerCase().includes(filter.toLowerCase());
    });

    container.innerHTML = filtered.length ? "" :
        "<p class='muted'>Nenhuma publicação encontrada.</p>";

    filtered.forEach(post => {
        const p = person(post.user);

        const article = document.createElement("article");
        article.className = "post";

        article.innerHTML = `
            <div class="post-header">
                <img src="${p.avatar}">
                <div class="post-user">
                    <strong>${escapeHTML(p.user)}</strong>
                    <small>Compartilhado recentemente</small>
                </div>
                <i class="fa-solid fa-ellipsis"></i>
            </div>

            <img class="post-image" src="${post.image}" alt="Fotografia publicada">

            <div class="post-actions">
                <button class="like-btn ${post.liked ? "liked" : ""}" data-action="like" data-id="${post.id}">
                    <i class="${post.liked ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
                <button data-action="focusComment" data-id="${post.id}">
                    <i class="fa-regular fa-comment"></i>
                </button>
                <button data-action="share" data-id="${post.id}">
                    <i class="fa-regular fa-paper-plane"></i>
                </button>
                <button class="save-btn" data-action="save" data-id="${post.id}">
                    <i class="${post.saved ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                </button>
            </div>

            <div class="post-likes">${post.likes.toLocaleString("pt-BR")} curtidas</div>

            <div class="post-caption">
                <strong>${escapeHTML(p.user)}</strong>
                ${escapeHTML(post.caption)}
            </div>

            <div class="comment-list">
                ${post.comments.map(c => `<p>${escapeHTML(c)}</p>`).join("")}
            </div>

            <form class="comment-form" data-id="${post.id}">
                <input name="comment" placeholder="Adicione um comentário..." autocomplete="off">
                <button type="submit">Publicar</button>
            </form>
        `;

        container.appendChild(article);
    });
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

$("#feed").addEventListener("click", async e => {
    const button = e.target.closest("[data-action]");
    if (!button) return;

    const post = posts.find(p => p.id == button.dataset.id);
    if (!post) return;

    const action = button.dataset.action;

    if (action === "like") {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        save();
        renderFeed($("#searchInput").value);
    }

    if (action === "focusComment") {
        button.closest(".post").querySelector("input[name=comment]").focus();
    }

    if (action === "save") {
        post.saved = !post.saved;
        save();
        renderFeed($("#searchInput").value);
        showToast(post.saved ? "Publicação salva!" : "Publicação removida dos salvos.");
    }

    if (action === "share") {
        try {
            await navigator.clipboard.writeText(window.location.href);
            showToast("Link copiado para compartilhar!");
        } catch {
            showToast("Não foi possível copiar o link.");
        }
    }
});

$("#feed").addEventListener("submit", e => {
    if (!e.target.matches(".comment-form")) return;

    e.preventDefault();

    const post = posts.find(p => p.id == e.target.dataset.id);
    const input = e.target.elements.comment;
    const comment = input.value.trim();

    if (!comment || !post) return;

    post.comments.push(`${profile.username}: ${comment}`);
    save();
    renderFeed($("#searchInput").value);
    showToast("Comentário publicado!");
});

// CRIAR PUBLICAÇÃO

$("#openCreate").addEventListener("click", () => {
    $("#createModal").classList.add("show");
});

$$("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
        $(`#${button.dataset.close}`).classList.remove("show");
    });
});

$("#imageInput").addEventListener("change", e => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Selecione um arquivo de imagem.");
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        $("#imagePreview").src = reader.result;
        $("#imagePreview").classList.remove("hidden");
    };

    reader.readAsDataURL(file);
});

$("#postForm").addEventListener("submit", e => {
    e.preventDefault();

    const file = $("#imageInput").files[0];
    const caption = $("#captionInput").value.trim();

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        posts.unshift({
            id: Date.now(),
            user: profile.username,
            image: reader.result,
            caption,
            likes: 0,
            liked: false,
            comments: [],
            saved: false
        });

        save();
        renderFeed();
        renderProfile();

        $("#postForm").reset();
        $("#imagePreview").classList.add("hidden");
        $("#createModal").classList.remove("show");

        navigate("home");
        showToast("Sua publicação foi compartilhada!");
    };

    reader.readAsDataURL(file);
});

// PERFIL

function renderProfile() {
    $("#sideName").textContent = profile.username;
    $("#rightName").textContent = profile.username;
    $("#rightUser").textContent = "@" + profile.username;
    $("#profileName").textContent = profile.username;
    $("#profileDisplay").textContent = profile.fullname;
    $("#profileBio").textContent = profile.bio;
    $("#followers").textContent = Number(profile.followers).toLocaleString("pt-BR");
    $("#following").textContent = Number(profile.following).toLocaleString("pt-BR");

    const initial = (profile.fullname.trim()[0] || "V").toUpperCase();

    $(".mini-profile .avatar").textContent = initial;
    $(".top-avatar").textContent = initial;
    $(".profile-photo").textContent = initial;
    $(".profile-summary .avatar").textContent = initial;

    const ownPosts = posts.filter(p => p.user === profile.username);

    $("#postCount").textContent = ownPosts.length;

    $("#profileGrid").innerHTML = ownPosts.map(p =>
        `<img src="${p.image}" alt="${escapeHTML(p.caption)}">`
    ).join("");
}

$("#editProfile").addEventListener("click", () => {
    $("#editUsername").value = profile.username;
    $("#editFullname").value = profile.fullname;
    $("#editBio").value = profile.bio;
    $("#editModal").classList.add("show");
});

$("#editForm").addEventListener("submit", e => {
    e.preventDefault();

    const oldUsername = profile.username;
    const newUsername = $("#editUsername").value.trim().replace(/^@/, "");

    if (!/^[a-zA-Z0-9._]{3,30}$/.test(newUsername)) {
        showToast("Use de 3 a 30 caracteres: letras, números, ponto ou underline.");
        return;
    }

    if (people.some(p => p.user === newUsername)) {
        showToast("Esse nome de usuário já está em uso.");
        return;
    }

    profile.username = newUsername;
    profile.fullname = $("#editFullname").value.trim();
    profile.bio = $("#editBio").value.trim();

    posts.forEach(p => {
        if (p.user === oldUsername) p.user = newUsername;
    });

    save();
    renderProfile();
    renderFeed();

    $("#editModal").classList.remove("show");
    showToast("Perfil atualizado com sucesso!");
});

// SUGESTÕES E SEGUIDORES

function renderSuggestions() {
    $("#suggestions").innerHTML = people.map(p => `
        <div class="suggestion">
            <img src="${p.avatar}">
            <div>
                <strong>${p.user}</strong>
                <small>${p.name}</small>
            </div>
            <button data-follow="${p.user}">
                ${p.following ? "Seguindo" : "Seguir"}
            </button>
        </div>
    `).join("");
}

$("#suggestions").addEventListener("click", e => {
    const button = e.target.closest("[data-follow]");
    if (!button) return;

    const p = person(button.dataset.follow);
    p.following = !p.following;

    profile.following += p.following ? 1 : -1;

    if (p.following) {
        notifications.unshift({
            user: p.user,
            text: `Você começou a seguir ${p.user}.`
        });
    }

    save();
    renderSuggestions();
    renderProfile();
    showToast(p.following ? `Você está seguindo ${p.user}!` : "Você deixou de seguir.");
});

// EXPLORAR

function renderExplore(filter = "") {
    const grid = $("#exploreGrid");

    const all = posts.filter(p => {
        const pUser = person(p.user);
        return `${pUser.name} ${p.caption}`.toLowerCase().includes(filter.toLowerCase());
    });

    grid.innerHTML = all.map(p =>
        `<img src="${p.image}" alt="${escapeHTML(p.caption)}">`
    ).join("");
}

// PESQUISA

$("#searchInput").addEventListener("input", e => {
    const value = e.target.value.trim();

    if ($("#explorePage").classList.contains("active")) {
        renderExplore(value);
    } else {
        renderFeed(value);
    }
});

// NOTIFICAÇÕES

function renderNotifications() {
    $("#notificationList").innerHTML = notifications.length
        ? notifications.map(n => {
            const p = person(n.user);
            return `
                <div class="notification">
                    <img src="${p.avatar}">
                    <span><strong>${escapeHTML(p.user)}</strong> ${escapeHTML(n.text.replace(p.user, "").trim())}</span>
                </div>
            `;
        }).join("")
        : "<p class='muted'>Você ainda não tem notificações.</p>";
}

// MENSAGENS

function renderConversations() {
    $("#conversationUsers").innerHTML = Object.keys(conversations).map(username => {
        const p = person(username);

        return `
            <div class="conversation-user" data-chat="${username}">
                <img src="${p.avatar}">
                <div>
                    <strong>${p.user}</strong>
                    <small>${escapeHTML(conversations[username].at(-1) || "Nova conversa")}</small>
                </div>
            </div>
        `;
    }).join("");
}

$("#conversationUsers").addEventListener("click", e => {
    const item = e.target.closest("[data-chat]");
    if (!item) return;

    currentChat = item.dataset.chat;
    const p = person(currentChat);

    $("#emptyChat").classList.add("hidden");
    $("#activeChat").classList.remove("hidden");

    $("#chatHeader").innerHTML = `
        <img src="${p.avatar}">
        <strong>${p.user}</strong>
    `;

    renderChat();
});

function renderChat() {
    if (!currentChat) return;

    $("#chatMessages").innerHTML = conversations[currentChat].map(message => `
        <div class="bubble ${message.startsWith("Você: ") ? "mine" : ""}">
            ${escapeHTML(message.replace(/^Você: /, ""))}
        </div>
    `).join("");

    $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
    renderConversations();
}

$("#messageForm").addEventListener("submit", e => {
    e.preventDefault();

    const input = $("#messageInput");
    const value = input.value.trim();

    if (!value || !currentChat) return;

    conversations[currentChat].push("Você: " + value);

    input.value = "";
    save();
    renderChat();

    // Resposta demonstrativa do contato
    setTimeout(() => {
        conversations[currentChat].push("Mensagem recebida! 😊");
        save();
        if (currentChat) renderChat();
    }, 1200);
});

// TEMA ESCURO

$("#themeButton").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "instaverse_dark",
        document.body.classList.contains("dark")
    );
});

if (localStorage.getItem("instaverse_dark") === "true") {
    document.body.classList.add("dark");
}

// INICIALIZAÇÃO

renderStories();
renderFeed();
renderProfile();
renderSuggestions();
renderConversations();
renderNotifications();
