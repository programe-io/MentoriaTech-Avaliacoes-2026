
const MY_USER = {
    username: "meu_perfil",
    photo: "https://i.pravatar.cc/100?img=12"
};

let users = [
    { username: "mariana", photo: "https://i.pravatar.cc/100?img=47", following: true },
    { username: "joaosilva", photo: "https://i.pravatar.cc/100?img=13", following: true },
    { username: "carolina", photo: "https://i.pravatar.cc/100?img=44", following: false },
    { username: "pedro", photo: "https://i.pravatar.cc/100?img=15", following: false },
    { username: "ana_fotografia", photo: "https://i.pravatar.cc/100?img=49", following: false }
];

const initialPosts = [
    {
        id: 1,
        username: "mariana",
        photo: "https://i.pravatar.cc/100?img=47",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
        caption: "A vida é feita de momentos incríveis! 🌅❤️",
        likes: 120,
        liked: false,
        comments: [
            { username: "joaosilva", text: "Que lugar lindo!" },
            { username: "carolina", text: "Maravilhoso ❤️" }
        ],
        own: false
    },
    {
        id: 2,
        username: "joaosilva",
        photo: "https://i.pravatar.cc/100?img=13",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800",
        caption: "Um dia especial! 📸",
        likes: 85,
        liked: false,
        comments: [],
        own: false
    },
    {
        id: 3,
        username: "ana_fotografia",
        photo: "https://i.pravatar.cc/100?img=49",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
        caption: "A natureza sempre surpreende! 🌿",
        likes: 230,
        liked: false,
        comments: [],
        own: false
    }
];

let posts = loadData("instagram_posts", initialPosts);
users = loadData("instagram_users", users);
let stories = [
    { username: "mariana", photo: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800", avatar: users[0].photo },
    { username: "joaosilva", photo: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800", avatar: users[1].photo },
    { username: "carolina", photo: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800", avatar: users[2].photo }
];

let activePostId = null;
let selectedImage = "";
let myStory = loadData("instagram_my_story", null);

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

function saveData() {
    localStorage.setItem("instagram_posts", JSON.stringify(posts));
    localStorage.setItem("instagram_users", JSON.stringify(users));
    localStorage.setItem("instagram_my_story", JSON.stringify(myStory));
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

// FEED

function renderFeed() {
    const feed = document.getElementById("feed");

    feed.innerHTML = "";

    posts.slice().reverse().forEach(post => {
        const isOwn = post.own;

        const div = document.createElement("article");
        div.className = "post";

        div.innerHTML = `
            <div class="post-header">
                <img src="${escapeHTML(post.photo)}">

                <div class="post-user">
                    <strong>${escapeHTML(post.username)}</strong>
                    <small>${isOwn ? "Sua publicação" : "Seguindo"}</small>
                </div>

                ${!isOwn ? `
                    <button class="follow-small"
                        onclick="toggleFollow('${escapeHTML(post.username)}')">
                        ${users.find(u => u.username === post.username)?.following
                            ? "Seguindo" : "Seguir"}
                    </button>
                ` : ""}
                
                <button onclick="deletePost(${post.id})">•••</button>
            </div>

            <img class="post-image"
                src="${escapeHTML(post.image)}"
                alt="Publicação">

            <div class="post-actions">
                <button class="${post.liked ? "liked" : ""}"
                    onclick="toggleLike(${post.id})">
                    ${post.liked ? "❤️" : "♡"}
                </button>

                <button onclick="openComments(${post.id})">💬</button>

                <button onclick="sharePost(${post.id})">➤</button>
            </div>

            <div class="post-info">
                <strong>${post.likes} curtidas</strong>

                <p>
                    <strong>${escapeHTML(post.username)}</strong>
                    ${escapeHTML(post.caption)}
                </p>

                <p class="comments-link"
                    onclick="openComments(${post.id})">
                    Ver todos os ${post.comments.length} comentários
                </p>

                ${post.comments.slice(-2).map(c => `
                    <p>
                        <strong>${escapeHTML(c.username)}</strong>
                        ${escapeHTML(c.text)}
                    </p>
                `).join("")}
            </div>
        `;

        feed.appendChild(div);
    });

    updateProfile();
}

// CURTIR

function toggleLike(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    saveData();
    renderFeed();
}

// SEGUIR

function toggleFollow(username) {
    const user = users.find(u => u.username === username);

    if (!user) return;

    user.following = !user.following;

    saveData();
    renderFeed();
    renderSuggestions();
}

// SUGESTÕES

function renderSuggestions() {
    const container = document.getElementById("suggestions");

    container.innerHTML = "";

    users.filter(user => !user.following).forEach(user => {
        const div = document.createElement("div");

        div.className = "suggestion";

        div.innerHTML = `
            <img src="${escapeHTML(user.photo)}">

            <div>
                <strong>${escapeHTML(user.username)}</strong>
                <small>Sugestão para você</small>
            </div>

            <button onclick="toggleFollow('${escapeHTML(user.username)}')">
                Seguir
            </button>
        `;

        container.appendChild(div);
    });
}

// PUBLICAR

function openCreate() {
    document.getElementById("createModal").style.display = "flex";
}

function closeCreate() {
    document.getElementById("createModal").style.display = "none";

    document.getElementById("imageInput").value = "";
    document.getElementById("captionInput").value = "";

    document.getElementById("imagePreview").hidden = true;

    selectedImage = "";
}

document.getElementById("imageInput").addEventListener("change", function(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Selecione um arquivo de imagem válido.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        selectedImage = event.target.result;

        const preview = document.getElementById("imagePreview");

        preview.src = selectedImage;
        preview.hidden = false;
    };

    reader.readAsDataURL(file);
});

function publishPost() {
    const caption = document.getElementById("captionInput").value.trim();

    if (!selectedImage) {
        alert("Selecione uma imagem!");
        return;
    }

    const newPost = {
        id: Date.now(),
        username: MY_USER.username,
        photo: MY_USER.photo,
        image: selectedImage,
        caption: caption,
        likes: 0,
        liked: false,
        comments: [],
        own: true
    };

    posts.push(newPost);

    saveData();
    renderFeed();

    closeCreate();

    alert("Publicação compartilhada com sucesso!");
}

// COMENTÁRIOS

function openComments(id) {
    activePostId = id;

    const post = posts.find(p => p.id === id);

    if (!post) return;

    renderComments(post);

    document.getElementById("commentModal").style.display = "flex";
}

function renderComments(post) {
    const container = document.getElementById("commentsList");

    container.innerHTML = "";

    post.comments.forEach(comment => {
        const div = document.createElement("div");

        div.className = "comment";

        div.innerHTML = `
            <strong>${escapeHTML(comment.username)}</strong>
            ${escapeHTML(comment.text)}
        `;

        container.appendChild(div);
    });

    if (post.comments.length === 0) {
        container.innerHTML = "<p>Nenhum comentário ainda.</p>";
    }
}

function sendComment() {
    const input = document.getElementById("commentInput");

    const text = input.value.trim();

    if (!text) return;

    const post = posts.find(p => p.id === activePostId);

    if (!post) return;

    post.comments.push({
        username: MY_USER.username,
        text: text
    });

    input.value = "";

    saveData();
    renderComments(post);
    renderFeed();
}

function closeComments() {
    document.getElementById("commentModal").style.display = "none";
}

// COMPARTILHAR

async function sharePost(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    const shareText = `Confira a publicação de @${post.username}: ${post.caption}`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Instagram Clone",
                text: shareText
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Não foi possível compartilhar.");
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(shareText);
            alert("Texto copiado para compartilhar!");
        } catch {
            alert(shareText);
        }
    }
}

// STORIES

function renderStories() {
    const container = document.getElementById("stories");

    container.innerHTML = `
        <div class="story own-story" onclick="openCreate()">
            <div class="story-ring">
                <img src="${MY_USER.photo}">
            </div>
            <span>Seu story</span>
        </div>
    `;

    if (myStory) {
        const own = document.createElement("div");

        own.className = "story";

        own.innerHTML = `
            <div class="story-ring">
                <img src="${MY_USER.photo}">
            </div>
            <span>Seu story</span>
        `;

        own.onclick = () => viewStory({
            username: MY_USER.username,
            photo: myStory,
            avatar: MY_USER.photo
        });

        container.appendChild(own);
    }

    stories.forEach(story => {
        const div = document.createElement("div");

        div.className = "story";

        div.innerHTML = `
            <div class="story-ring">
                <img src="${escapeHTML(story.avatar)}">
            </div>
            <span>${escapeHTML(story.username)}</span>
        `;

        div.onclick = () => viewStory(story);

        container.appendChild(div);
    });
}

function viewStory(story) {
    document.getElementById("storyViewer").src = story.photo;
    document.getElementById("storyName").textContent = story.username;

    document.getElementById("storyModal").style.display = "flex";
}

function closeStory() {
    document.getElementById("storyModal").style.display = "none";
}

// PERFIL

function showProfile() {
    document.querySelector(".stories").style.display = "none";
    document.querySelector(".layout").style.display = "none";

    const profile = document.getElementById("profilePage");

    profile.hidden = false;

    updateProfile();
}

function showFeed() {
    document.querySelector(".stories").style.display = "flex";
    document.querySelector(".layout").style.display = "flex";

    document.getElementById("profilePage").hidden = true;
}

function updateProfile() {
    const myPosts = posts.filter(p => p.own);

    document.getElementById("postCount").textContent = myPosts.length;

    document.getElementById("profileGrid").innerHTML =
        myPosts.map(post => `
            <img src="${escapeHTML(post.image)}"
                alt="Minha publicação">
        `).join("");
}

// PESQUISA

function focusSearch() {
    const name = prompt("Digite o nome do usuário que deseja encontrar:");

    if (!name) return;

    const user = users.find(
        u => u.username.toLowerCase().includes(name.toLowerCase())
    );

    if (user) {
        alert(
            "Usuário encontrado: @" + user.username +
            "\n" + (user.following ? "Você já segue este usuário." : "Você ainda não segue este usuário.")
        );
    } else {
        alert("Nenhum usuário encontrado.");
    }
}

function openMessages() {
    alert("Sistema de mensagens: disponível para implementação.");
}

// EXCLUIR PUBLICAÇÃO

function deletePost(id) {
    const post = posts.find(p => p.id === id);

    if (!post || !post.own) {
        alert("Você só pode excluir suas próprias publicações.");
        return;
    }

    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    saveData();
    renderFeed();
}

// INICIALIZAÇÃO

function init() {
    renderFeed();
    renderSuggestions();
    renderStories();
}

init();
