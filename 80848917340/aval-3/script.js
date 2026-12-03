
const feed = document.getElementById("feed");
const postText = document.getElementById("postText");
const postImage = document.getElementById("postImage");
const publishBtn = document.getElementById("publishBtn");

const currentUser = {
    name: "Meu Perfil",
    avatar: "https://i.pravatar.cc/100?img=12"
};

let posts = JSON.parse(localStorage.getItem("connectPosts")) || [];

function savePosts() {
    localStorage.setItem("connectPosts", JSON.stringify(posts));
}

publishBtn.addEventListener("click", createPost);

function createPost() {
    const text = postText.value.trim();
    const file = postImage.files[0];

    if (!text && !file) {
        alert("Escreva uma publicação ou escolha uma foto!");
        return;
    }

    if (file && !file.type.startsWith("image/")) {
        alert("Escolha um arquivo de imagem válido!");
        return;
    }

    if (file && file.size > 2 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 2 MB!");
        return;
    }

    const publish = (image = null) => {
        posts.unshift({
            id: Date.now(),
            name: currentUser.name,
            avatar: currentUser.avatar,
            text,
            image,
            likes: 0,
            liked: false,
            comments: [],
            date: new Date().toLocaleString("pt-BR")
        });

        savePosts();
        renderFeed();

        postText.value = "";
        postImage.value = "";
    };

    if (file) {
        const reader = new FileReader();

        reader.onload = event => publish(event.target.result);
        reader.readAsDataURL(file);
    } else {
        publish();
    }
}

function renderFeed() {
    feed.replaceChildren();

    if (!posts.length) {
        const empty = document.createElement("p");
        empty.textContent = "Nenhuma publicação ainda. Compartilhe seu primeiro momento!";
        feed.appendChild(empty);
        return;
    }

    posts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const user = document.createElement("div");
        user.className = "post-user";

        const avatar = document.createElement("img");
        avatar.src = post.avatar;
        avatar.alt = "Foto de perfil";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = post.name;

        const date = document.createElement("p");
        date.className = "post-date";
        date.textContent = post.date;

        details.append(name, date);
        user.append(avatar, details);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "Excluir";
        deleteBtn.onclick = () => deletePost(post.id);

        header.append(user, deleteBtn);
        article.appendChild(header);

        if (post.text) {
            const text = document.createElement("p");
            text.className = "post-text";
            text.textContent = post.text;
            article.appendChild(text);
        }

        if (post.image) {
            const img = document.createElement("img");
            img.src = post.image;
            img.className = "post-image";
            img.alt = "Foto publicada";
            article.appendChild(img);
        }

        const stats = document.createElement("div");
        stats.className = "post-stats";
        stats.textContent =
            `❤️ ${post.likes} curtidas · 💬 ${post.comments.length} comentários`;

        article.appendChild(stats);

        const buttons = document.createElement("div");
        buttons.className = "post-buttons";

        const likeBtn = document.createElement("button");
        likeBtn.textContent = post.liked ? "❤️ Curtido" : "🤍 Curtir";
        likeBtn.onclick = () => toggleLike(post.id);

        const commentBtn = document.createElement("button");
        commentBtn.textContent = "💬 Comentar";
        commentBtn.onclick = () => {
            commentInput.focus();
        };

        buttons.append(likeBtn, commentBtn);
        article.appendChild(buttons);

        const comments = document.createElement("div");
        comments.className = "comments";

        post.comments.forEach(comment => {
            const item = document.createElement("div");
            item.className = "comment";
            item.textContent = comment;
            comments.appendChild(item);
        });

        const form = document.createElement("div");
        form.className = "comment-form";

        const commentInput = document.createElement("input");
        commentInput.placeholder = "Escreva um comentário...";

        const sendBtn = document.createElement("button");
        sendBtn.textContent = "Enviar";

        const sendComment = () => {
            addComment(post.id, commentInput.value);
        };

        sendBtn.onclick = sendComment;

        commentInput.addEventListener("keydown", event => {
            if (event.key === "Enter") sendComment();
        });

        form.append(commentInput, sendBtn);
        comments.appendChild(form);
        article.appendChild(comments);

        feed.appendChild(article);
    });
}

function toggleLike(id) {
    const post = posts.find(p => p.id === id);

    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    savePosts();
    renderFeed();
}

function addComment(id, text) {
    const post = posts.find(p => p.id === id);

    if (!post || !text.trim()) return;

    post.comments.push(text.trim());

    savePosts();
    renderFeed();
}

function deletePost(id) {
    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    savePosts();
    renderFeed();
}

// Pesquisa de publicações
document.getElementById("search").addEventListener("input", event => {
    const search = event.target.value.toLowerCase();

    const filtered = posts.filter(post =>
        post.text.toLowerCase().includes(search) ||
        post.name.toLowerCase().includes(search)
    );

    renderFilteredFeed(filtered);
});

function renderFilteredFeed(filteredPosts) {
    const originalPosts = posts;
    posts = filteredPosts;
    renderFeed();
    posts = originalPosts;
}

renderFeed();
