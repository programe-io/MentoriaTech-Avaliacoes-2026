
const currentUser = {
    username: "seu_usuario",
    avatar: "https://i.pravatar.cc/100?img=12"
};

const users = [
    { username: "mariana", avatar: "https://i.pravatar.cc/100?img=32" },
    { username: "pedro", avatar: "https://i.pravatar.cc/100?img=45" },
    { username: "ana", avatar: "https://i.pravatar.cc/100?img=22" },
    { username: "camila", avatar: "https://i.pravatar.cc/100?img=25" },
    { username: "lucas", avatar: "https://i.pravatar.cc/100?img=15" }
];

let posts = [
    {
        id: 1,
        username: "mariana",
        avatar: "https://i.pravatar.cc/100?img=32",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
        caption: "Aproveitando a vida! ❤️",
        likes: 125,
        liked: false,
        comments: [],
        saved: false
    },
    {
        id: 2,
        username: "pedro",
        avatar: "https://i.pravatar.cc/100?img=45",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
        caption: "Que lugar incrível! 🌎",
        likes: 85,
        liked: false,
        comments: [],
        saved: false
    },
    {
        id: 3,
        username: "ana",
        avatar: "https://i.pravatar.cc/100?img=22",
        image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=900",
        caption: "Natureza maravilhosa! 🌿",
        likes: 230,
        liked: false,
        comments: [],
        saved: false
    },
    {
        id: 4,
        username: "camila",
        avatar: "https://i.pravatar.cc/100?img=25",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900",
        caption: "Um dia especial! ✨",
        likes: 320,
        liked: false,
        comments: [],
        saved: false
    }
];

let following = ["mariana", "pedro", "ana", "camila"];
let notifications = [];

function renderFeed() {
    const feed = document.getElementById("feed");
    feed.innerHTML = "";

    const visiblePosts = posts.filter(post =>
        post.username === currentUser.username ||
        following.includes(post.username)
    );

    if (!visiblePosts.length) {
        feed.textContent = "Nenhuma publicação disponível.";
        return;
    }

    visiblePosts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const avatar = document.createElement("img");
        avatar.className = "avatar";
        avatar.src = post.avatar;

        const username = document.createElement("span");
        username.className = "username";
        username.textContent = post.username;

        header.append(avatar, username);

        const photo = document.createElement("img");
        photo.className = "post-image";
        photo.src = post.image;
        photo.alt = "Publicação de " + post.username;

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = createAction(
            post.liked ? "♥" : "♡",
            () => toggleLike(post.id)
        );

        if (post.liked) likeButton.classList.add("liked");

        const commentButton = createAction("♧", () => {
            article.querySelector(".comment-input").focus();
        });

        const shareButton = createAction("➤", () => sharePost(post));

        const saveButton = createAction(
            post.saved ? "▣" : "♧",
            () => toggleSave(post.id)
        );

        saveButton.classList.add("save");

        if (post.saved) saveButton.classList.add("saved");

        actions.append(
            likeButton,
            commentButton,
            shareButton,
            saveButton
        );

        const info = document.createElement("div");
        info.className = "post-info";

        const likeCount = document.createElement("b");
        likeCount.textContent = post.likes.toLocaleString("pt-BR") + " curtidas";

        const caption = document.createElement("p");
        const captionUser = document.createElement("b");

        captionUser.textContent = post.username + " ";

        caption.append(
            captionUser,
            document.createTextNode(post.caption)
        );

        const commentTitle = document.createElement("p");
        commentTitle.className = "comments";
        commentTitle.textContent = "Ver comentários (" + post.comments.length + ")";

        const commentList = document.createElement("div");
        commentList.className = "comment-list";

        post.comments.forEach(comment => {
            const line = document.createElement("p");
            const author = document.createElement("b");

            author.textContent = comment.username + " ";

            line.append(
                author,
                document.createTextNode(comment.text)
            );

            commentList.appendChild(line);
        });

        info.append(
            likeCount,
            caption,
            commentTitle,
            commentList
        );

        const commentBox = document.createElement("div");
        commentBox.className = "comment-box";

        const input = document.createElement("input");
        input.className = "comment-input";
        input.placeholder = "Adicione um comentário...";

        const publishButton = document.createElement("button");
        publishButton.textContent = "Publicar";

        publishButton.onclick = () => addComment(post.id, input);

        commentBox.append(input, publishButton);

        article.append(
            header,
            photo,
            actions,
            info,
            commentBox
        );

        feed.appendChild(article);
    });
}

function createAction(label, callback) {
    const button = document.createElement("button");

    button.className = "action";
    button.textContent = label;
    button.onclick = callback;

    return button;
}

// CURTIR
function toggleLike(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    renderFeed();
}

// COMENTAR
function addComment(id, input) {
    const post = posts.find(p => p.id === id);
    const text = input.value.trim();

    if (!post || !text) return;

    post.comments.push({
        username: currentUser.username,
        text
    });

    if (post.username !== currentUser.username) {
        addNotification("Você comentou na publicação de " + post.username);
    }

    renderFeed();
}

// COMPARTILHAR
async function sharePost(post) {
    const shareData = {
        title: "Instagram Clone",
        text: post.username + ": " + post.caption,
        url: post.image
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(
                shareData.text + "\n" + shareData.url
            );

            alert("Link copiado!");
        } else {
            prompt("Copie o endereço:", post.image);
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Não foi possível compartilhar.");
        }
    }
}

// SALVAR
function toggleSave(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.saved = !post.saved;

    renderFeed();
}

// SEGUIR
function toggleFollow(username) {
    const index = following.indexOf(username);

    if (index === -1) {
        following.push(username);
        addNotification("Você começou a seguir " + username);
    } else {
        following.splice(index, 1);
    }

    renderSuggestions();
    renderFeed();
}

// SUGESTÕES
function renderSuggestions() {
    const container = document.getElementById("suggestions");

    container.innerHTML = "";

    users.forEach(user => {
        if (following.includes(user.username)) return;

        const row = document.createElement("div");
        row.className = "suggestion";

        const userInfo = document.createElement("div");
        userInfo.className = "suggestion-user";

        const avatar = document.createElement("img");
        avatar.src = user.avatar;

        const name = document.createElement("b");
        name.textContent = user.username;

        userInfo.append(avatar, name);

        const button = document.createElement("button");
        button.textContent = "Seguir";

        button.onclick = () => toggleFollow(user.username);

        row.append(userInfo, button);

        container.appendChild(row);
    });
}

// CRIAR PUBLICAÇÃO
function openCreate() {
    document.getElementById("createModal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("createModal").classList.add("hidden");
}

function createPost() {
    const image = document.getElementById("imageUrl").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!image) {
        alert("Informe o endereço da imagem!");
        return;
    }

    try {
        const url = new URL(image);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error();
        }
    } catch {
        alert("Informe uma URL válida de imagem.");
        return;
    }

    const post = {
        id: Date.now(),
        username: currentUser.username,
        avatar: currentUser.avatar,
        image,
        caption,
        likes: 0,
        liked: false,
        comments: [],
        saved: false
    };

    posts.unshift(post);

    document.getElementById("imageUrl").value = "";
    document.getElementById("caption").value = "";

    closeModal();
    showFeed();
    renderFeed();
    updateProfile();
}

// PERFIL
function showProfile() {
    hideAll();

    document.getElementById("profile").classList.remove("hidden");

    updateProfile();
}

function updateProfile() {
    const myPosts = posts.filter(
        post => post.username === currentUser.username
    );

    document.getElementById("myPosts").textContent = myPosts.length;

    const grid = document.getElementById("profilePosts");

    grid.innerHTML = "";

    myPosts.forEach(post => {
        const img = document.createElement("img");
        img.src = post.image;

        grid.appendChild(img);
    });
}

// FEED
function showFeed() {
    hideAll();

    document.getElementById("feed").classList.remove("hidden");
    document.querySelector(".stories").classList.remove("hidden");

    renderFeed();
}

// ESCONDER PÁGINAS
function hideAll() {
    document.getElementById("feed").classList.add("hidden");
    document.getElementById("profile").classList.add("hidden");
    document.getElementById("notifications").classList.add("hidden");

    document.querySelector(".stories").classList.add("hidden");
}

// PESQUISA
function focusSearch() {
    document.getElementById("search").focus();
}

document.getElementById("search").addEventListener("input", event => {
    const query = event.target.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        const username = post.querySelector(".username").textContent.toLowerCase();
        const caption = post.querySelector(".post-info").textContent.toLowerCase();

        post.style.display =
            username.includes(query) || caption.includes(query)
                ? "block"
                : "none";
    });
});

// STORIES
function openStory(image) {
    document.getElementById("storyImage").src = image;

    document.getElementById("storyModal").classList.remove("hidden");
}

function closeStory() {
    document.getElementById("storyModal").classList.add("hidden");
}

// NOTIFICAÇÕES
function addNotification(message) {
    notifications.unshift({
        message,
        date: new Date().toLocaleTimeString("pt-BR")
    });
}

function showNotifications() {
    hideAll();

    const section = document.getElementById("notifications");
    const list = document.getElementById("notificationList");

    section.classList.remove("hidden");

    list.innerHTML = "";

    if (!notifications.length) {
        list.textContent = "Nenhuma notificação por enquanto.";
        return;
    }

    notifications.forEach(notification => {
        const item = document.createElement("div");

        item.className = "notification";

        item.textContent =
            notification.message + " · " + notification.date;

        list.appendChild(item);
    });
}

// INICIALIZAÇÃO
renderFeed();
renderSuggestions();
updateProfile();
