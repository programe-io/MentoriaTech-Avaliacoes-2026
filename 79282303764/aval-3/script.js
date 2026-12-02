
const $ = (id) => document.getElementById(id);

const landscape = (id) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

const initialPosts = [
    {
        id: 1,
        user: "ana.silva",
        initial: "A",
        color: "pink",
        location: "Campos do Jordão",
        image: landscape("photo-1470252649378-9c29740c9fa8"),
        caption: "Um amanhecer cheio de paz e novas possibilidades. 🌸",
        likes: 248,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 2,
        user: "lucas.m",
        initial: "L",
        color: "blue",
        location: "Praia de Noronha",
        image: landscape("photo-1507525428034-b723cf961d3e"),
        caption: "O som do mar é a minha música favorita. 🌊",
        likes: 186,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 3,
        user: "maria.l",
        initial: "M",
        color: "peach",
        location: "Jardim das flores",
        image: landscape("photo-1490750967868-88aa4486c946"),
        caption: "A beleza está nos pequenos detalhes da vida. 💜",
        likes: 392,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 4,
        user: "pedro.s",
        initial: "P",
        color: "green",
        location: "Montanhas",
        image: landscape("photo-1464822759023-fed622ff2c3b"),
        caption: "Às vezes, tudo que precisamos é respirar e apreciar a natureza. 🍃",
        likes: 154,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 5,
        user: "julia.r",
        initial: "J",
        color: "purple",
        location: "Pôr do sol",
        image: landscape("photo-1472120435266-53107fd0c44a"),
        caption: "Que a vida seja sempre cheia de cores e momentos inesquecíveis. ✨",
        likes: 510,
        liked: false,
        saved: false,
        comments: []
    }
];

const people = [
    { name: "ana.silva", initial: "A", color: "pink" },
    { name: "lucas.m", initial: "L", color: "blue" },
    { name: "maria.l", initial: "M", color: "peach" },
    { name: "pedro.s", initial: "P", color: "green" },
    { name: "julia.r", initial: "J", color: "purple" },
    { name: "carol.f", initial: "C", color: "yellow" },
    { name: "beatriz", initial: "B", color: "pink" }
];

let posts = loadData("minifeed_posts", initialPosts);
let following = loadData("minifeed_following", []);
let notifications = loadData("minifeed_notifications", []);

let currentFilter = "recent";
let selectedImage = "";
let selectedFileURL = null;

// CARREGAR DADOS

function loadData(key, fallback) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch {
        return fallback;
    }
}

function saveData() {
    localStorage.setItem("minifeed_posts", JSON.stringify(posts));
    localStorage.setItem("minifeed_following", JSON.stringify(following));
    localStorage.setItem("minifeed_notifications", JSON.stringify(notifications));
}

// UTILIDADES

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function avatarHTML(initial, color, extraClass = "") {
    return `
        <div class="avatar avatar-${color} ${extraClass}">
            ${escapeHTML(initial)}
        </div>
    `;
}

function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function openModal(id) {
    $(id).classList.add("show");
}

function closeModal(id) {
    $(id).classList.remove("show");
}

function closeAllModals() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("show");
    });
}

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", closeAllModals);
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) closeAllModals();
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAllModals();
});

// STORIES

const stories = [
    { name: "Seu story", initial: "E", color: "purple", own: true },
    { name: "ana.silva", initial: "A", color: "pink" },
    { name: "lucas.m", initial: "L", color: "blue" },
    { name: "maria.l", initial: "M", color: "peach" },
    { name: "pedro.s", initial: "P", color: "green" },
    { name: "julia.r", initial: "J", color: "purple" },
    { name: "carol.f", initial: "C", color: "yellow" }
];

function renderStories() {
    $("storiesList").innerHTML = stories.map((story, index) => `
        <div class="story-item" data-story="${index}">
            <div class="story-ring">
                ${avatarHTML(story.initial, story.color, "story-initial")}
            </div>
            <p>${escapeHTML(story.name)}</p>
        </div>
    `).join("");

    document.querySelectorAll(".story-item").forEach(item => {
        item.addEventListener("click", () => {
            viewStory(Number(item.dataset.story));
        });
    });
}

function viewStory(index) {
    const story = stories[index];
    const person = people.find(p => p.name === story.name);

    const post = posts.find(p => p.user === story.name);

    const photo = post?.image ||
        landscape("photo-1470252649378-9c29740c9fa8");

    $("storyUser").textContent = story.own
        ? "Seu story"
        : story.name;

    $("storyPhoto").src = photo;

    $("storyCaption").textContent = story.own
        ? "Compartilhe seus momentos especiais!"
        : "Um momento especial para compartilhar. 💜";

    openModal("storyModal");
}

// PUBLICAÇÕES

function renderPosts() {
    const container = $("postsContainer");

    let visiblePosts = [...posts];

    if (currentFilter === "popular") {
        visiblePosts.sort((a, b) => b.likes - a.likes);
    } else if (currentFilter === "saved") {
        visiblePosts = visiblePosts.filter(post => post.saved);
    }

    if (!visiblePosts.length) {
        container.innerHTML = `
            <div style="
                background:white;
                border-radius:20px;
                padding:45px 20px;
                text-align:center;
                color:#8060b5;
            ">
                <i class="fa-regular fa-bookmark"
                   style="font-size:35px"></i>
                <h3 style="margin:15px 0 8px">Nenhuma publicação encontrada</h3>
                <p style="font-size:12px;color:#a59caf">
                    Suas publicações aparecerão aqui.
                </p>
            </div>
        `;
        return;
    }

    container.innerHTML = visiblePosts.map(post => `
        <article class="post-card">

            <div class="post-header">

                ${avatarHTML(post.initial, post.color)}

                <div class="post-user-info">
                    <strong>${escapeHTML(post.user)}</strong>
                    <small>
                        <i class="fa-solid fa-location-dot"></i>
                        ${escapeHTML(post.location || "Meu momento")}
                    </small>
                </div>

                <button class="post-menu" data-delete="${post.id}"
                    aria-label="Opções da publicação">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>

            </div>

            <img
                src="${escapeHTML(post.image)}"
                class="post-photo"
                alt="Paisagem publicada por ${escapeHTML(post.user)}"
                loading="lazy"
                data-double-like="${post.id}"
            >

            <div class="post-actions">

                <button
                    class="${post.liked ? "liked" : ""}"
                    data-like="${post.id}"
                    aria-label="Curtir">
                    <i class="${post.liked ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>

                <button data-comment="${post.id}"
                    aria-label="Comentar">
                    <i class="fa-regular fa-comment"></i>
                </button>

                <button data-share="${post.id}"
                    aria-label="Compartilhar">
                    <i class="fa-regular fa-paper-plane"></i>
                </button>

                <button class="save-action ${post.saved ? "saved" : ""}"
                    data-save="${post.id}"
                    aria-label="Salvar">
                    <i class="${post.saved ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                </button>

            </div>

            <p class="post-likes">
                ${post.likes.toLocaleString("pt-BR")} curtidas
            </p>

            <p class="post-caption">
                <strong>${escapeHTML(post.user)}</strong>
                ${escapeHTML(post.caption)}
            </p>

            <div class="comment-list">
                ${post.comments.map(comment => `
                    <p>
                        <strong>${escapeHTML(comment.user)}</strong>
                        ${escapeHTML(comment.text)}
                    </p>
                `).join("")}
            </div>

            <p class="view-comments">
                ${post.comments.length
                    ? `${post.comments.length} comentário(s)`
                    : "Seja o primeiro a comentar"}
            </p>

            <form class="comment-form" data-comment-form="${post.id}">
                <input
                    type="text"
                    maxlength="200"
                    placeholder="Adicione um comentário..."
                    aria-label="Seu comentário"
                    required
                >
                <button type="submit">Publicar</button>
            </form>

        </article>
    `).join("");
}

// INTERAÇÕES DO FEED

$("postsContainer").addEventListener("click", event => {
    const like = event.target.closest("[data-like]");
    const save = event.target.closest("[data-save]");
    const comment = event.target.closest("[data-comment]");
    const share = event.target.closest("[data-share]");
    const remove = event.target.closest("[data-delete]");
    const doubleLike = event.target.closest("[data-double-like]");

    if (like) toggleLike(Number(like.dataset.like));

    if (save) toggleSave(Number(save.dataset.save));

    if (comment) {
        const post = posts.find(p =>
            p.id === Number(comment.dataset.comment)
        );

        if (post) {
            const input = document.querySelector(
                `[data-comment-form="${post.id}"] input`
            );
            input?.focus();
        }
    }

    if (share) sharePost(Number(share.dataset.share));

    if (remove) deletePost(Number(remove.dataset.delete));

    if (doubleLike) toggleLike(Number(doubleLike.dataset.doubleLike));
});

$("postsContainer").addEventListener("submit", event => {
    const form = event.target.closest("[data-comment-form]");
    if (!form) return;

    event.preventDefault();

    const id = Number(form.dataset.commentForm);
    const input = form.querySelector("input");
    const text = input.value.trim();

    if (!text) return;

    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.comments.push({
        user: "evellyn",
        text
    });

    saveData();
    renderPosts();
    showToast("Comentário publicado! 💜");
});

// CURTIR

function toggleLike(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    if (post.likes < 0) post.likes = 0;

    saveData();
    renderPosts();
}

// SALVAR

function toggleSave(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.saved = !post.saved;

    saveData();
    renderPosts();

    showToast(post.saved
        ? "Adicionado aos salvos! 💜"
        : "Removido dos salvos."
    );
}

// EXCLUIR PUBLICAÇÃO

function deletePost(id) {
    const post = posts.find(p => p.id === id);

    if (!post || post.user !== "evellyn") {
        showToast("Você só pode excluir suas próprias publicações.");
        return;
    }

    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    saveData();
    renderPosts();
    showToast("Publicação excluída.");
}

// COMPARTILHAR

async function sharePost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    try {
        if (navigator.share) {
            await navigator.share({
                title: "MiniFeed",
                text: post.caption,
                url: post.image
            });
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(post.image);
            showToast("Link da imagem copiado!");
        } else {
            showToast("Compartilhamento indisponível.");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            showToast("Não foi possível compartilhar.");
        }
    }
}

// CRIAR PUBLICAÇÃO

function openCreateModal() {
    selectedImage = "";
    $("imageFile").value = "";
    $("captionInput").value = "";
    $("imagePreview").src = "";
    $("imagePreview").style.display = "none";

    openModal("createModal");
}

$("openCreate").addEventListener("click", event => {
    event.preventDefault();
    openCreateModal();
});

$("mobileCreate").addEventListener("click", openCreateModal);
$("mobileNew").addEventListener("click", openCreateModal);
$("welcomeCreate").addEventListener("click", openCreateModal);

// PRÉVIA DA IMAGEM

$("imageFile").addEventListener("change", async function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Escolha um arquivo de imagem.");
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        showToast("A imagem deve ter no máximo 8 MB.");
        this.value = "";
        return;
    }

    selectedImage = await compressImage(file);

    $("imagePreview").src = selectedImage;
    $("imagePreview").style.display = "block";

    showToast("Imagem selecionada!");
});

// REDUZIR TAMANHO DA IMAGEM

function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            const img = new Image();

            img.onload = () => {
                const canvas = document.createElement("canvas");

                const maxWidth = 1100;
                const scale = Math.min(1, maxWidth / img.width);

                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", 0.78));
            };

            img.onerror = reject;
            img.src = reader.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// PUBLICAR

$("createForm").addEventListener("submit", event => {
    event.preventDefault();

    const caption = $("captionInput").value.trim();

    if (!selectedImage) {
        showToast("Escolha uma imagem primeiro!");
        return;
    }

    const newPost = {
        id: Date.now(),
        user: "evellyn",
        initial: "E",
        color: "purple",
        location: "Meu momento",
        image: selectedImage,
        caption: caption || "Compartilhando um momento especial! 💜",
        likes: 0,
        liked: false,
        saved: false,
        comments: []
    };

    posts.unshift(newPost);

    try {
        saveData();
    } catch {
        posts.shift();
        showToast("Armazenamento cheio. Use uma imagem menor.");
        return;
    }

    closeAllModals();
    renderPosts();

    selectedImage = "";

    showToast("Sua publicação foi compartilhada! ✨");

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// PESQUISAR

function openSearch() {
    $("searchInput").value = "";
    renderSearch("");
    openModal("searchModal");
    $("searchInput").focus();
}

$("openSearch").addEventListener("click", event => {
    event.preventDefault();
    openSearch();
});

$("mobileSearch").addEventListener("click", event => {
    event.preventDefault();
    openSearch();
});

function renderSearch(value) {
    const results = people.filter(person =>
        person.name.toLowerCase().includes(value.toLowerCase())
    );

    $("searchResults").innerHTML = results.length
        ? results.map(person => `
            <div class="search-result">
                ${avatarHTML(person.initial, person.color)}
                <strong>${escapeHTML(person.name)}</strong>
            </div>
        `).join("")
        : `<p style="padding:15px;color:#a59caf;font-size:12px">
            Nenhuma pessoa encontrada.
           </p>`;
}

$("searchInput").addEventListener("input", event => {
    renderSearch(event.target.value);
});

// SEGUIR PESSOAS

function renderSuggestions() {
    $("suggestionsList").innerHTML = people.slice(0, 5).map(person => `
        <div class="suggestion">

            ${avatarHTML(person.initial, person.color)}

            <div class="suggestion-info">
                <strong>${escapeHTML(person.name)}</strong>
                <small>Talvez você conheça</small>
            </div>

            <button data-follow="${escapeHTML(person.name)}">
                ${following.includes(person.name) ? "Seguindo" : "Seguir"}
            </button>

        </div>
    `).join("");
}

$("suggestionsList").addEventListener("click", event => {
    const button = event.target.closest("[data-follow]");
    if (!button) return;

    const name = button.dataset.follow;

    if (following.includes(name)) {
        following = following.filter(item => item !== name);
        showToast("Você deixou de seguir " + name);
    } else {
        following.push(name);
        showToast("Você começou a seguir " + name + "! 💜");

        notifications.unshift({
            text: `Você começou a seguir ${name}.`,
            initial: name.charAt(0).toUpperCase(),
            color: "purple"
        });
    }

    saveData();
    renderSuggestions();
});

// FILTRO DO FEED

$("feedFilter").addEventListener("change", event => {
    currentFilter = event.target.value;
    renderPosts();
});

// SALVOS

function showSaved() {
    currentFilter = "saved";
    $("feedFilter").value = "recent";
    renderPosts();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

$("openSaved").addEventListener("click", event => {
    event.preventDefault();
    showSaved();
});

$("mobileFavorites").addEventListener("click", event => {
    event.preventDefault();
    showSaved();
});

// NOTIFICAÇÕES

function showNotifications() {
    $("notificationsList").innerHTML = notifications.length
        ? notifications.map(item => `
            <div class="notification-item">
                ${avatarHTML(item.initial, item.color)}
                <div>
                    <strong>${escapeHTML(item.text)}</strong>
                    <small>Atividade recente</small>
                </div>
            </div>
        `).join("")
        : `<p style="font-size:12px;color:#a59caf">
            Você ainda não tem notificações.
           </p>`;

    openModal("notificationsModal");
}

$("openNotifications").addEventListener("click", event => {
    event.preventDefault();
    showNotifications();
});

// MENU INICIAL

document.querySelectorAll('[data-page="home"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        currentFilter = "recent";
        $("feedFilter").value = "recent";

        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        document.querySelectorAll('[data-page="home"]').forEach(item => {
            item.classList.add("active");
        });

        renderPosts();

        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// PERFIL

$("mobileProfile").addEventListener("click", event => {
    event.preventDefault();
    showToast("Você está no perfil de evellyn 💜");
});

// INICIALIZAÇÃO

renderStories();
renderPosts();
renderSuggestions();
