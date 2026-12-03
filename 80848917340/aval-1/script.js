
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function createPost() {
    const text = document.getElementById("postText").value.trim();
    const imageInput = document.getElementById("imageInput");
    const file = imageInput.files[0];

    if (!text && !file) {
        alert("Escreva algo ou selecione uma imagem!");
        return;
    }

    if (file && !file.type.startsWith("image/")) {
        alert("Selecione uma imagem válida!");
        return;
    }

    const post = {
        id: Date.now(),
        text: text,
        image: null,
        likes: 0,
        liked: false,
        comments: [],
        date: new Date().toLocaleString("pt-BR")
    };

    if (file) {
        const reader = new FileReader();

        reader.onload = function(event) {
            post.image = event.target.result;
            posts.unshift(post);
            savePosts();
            renderPosts();
        };

        reader.readAsDataURL(file);
    } else {
        posts.unshift(post);
        savePosts();
        renderPosts();
    }

    document.getElementById("postText").value = "";
    imageInput.value = "";
}

function renderPosts() {
    const container = document.getElementById("posts");

    container.replaceChildren();

    if (posts.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Ainda não existem publicações. Seja o primeiro a postar!";
        container.appendChild(empty);
        return;
    }

    posts.forEach(post => {
        const article = document.createElement("article");
        article.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const user = document.createElement("div");
        user.className = "post-user";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = "U";

        const info = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = "Meu Perfil";

        const date = document.createElement("small");
        date.textContent = post.date;

        info.append(name, document.createElement("br"), date);
        user.append(avatar, info);

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Excluir";
        deleteButton.onclick = () => deletePost(post.id);

        header.append(user, deleteButton);
        article.appendChild(header);

        if (post.text) {
            const content = document.createElement("p");
            content.className = "post-content";
            content.textContent = post.text;
            article.appendChild(content);
        }

        if (post.image) {
            const img = document.createElement("img");
            img.className = "post-image";
            img.src = post.image;
            img.alt = "Imagem da publicação";
            article.appendChild(img);
        }

        const footer = document.createElement("div");
        footer.className = "post-footer";

        const likeButton = document.createElement("button");
        likeButton.className = "action-btn";
        likeButton.textContent =
            `${post.liked ? "❤️" : "🤍"} Curtir (${post.likes})`;

        likeButton.onclick = () => toggleLike(post.id);

        const commentButton = document.createElement("button");
        commentButton.className = "action-btn";
        commentButton.textContent = "💬 Comentar";

        footer.append(likeButton, commentButton);
        article.appendChild(footer);

        const comments = document.createElement("div");
        comments.className = "comments";

        post.comments.forEach(comment => {
            const item = document.createElement("p");
            item.className = "comment-item";
            item.textContent = comment;
            comments.appendChild(item);
        });

        const commentInput = document.createElement("input");
        commentInput.placeholder = "Escreva um comentário...";

        const sendButton = document.createElement("button");
        sendButton.textContent = "Enviar";
        sendButton.style.marginTop = "10px";

        const sendComment = () => {
            addComment(post.id, commentInput.value);
        };

        sendButton.onclick = sendComment;

        commentInput.addEventListener("keydown", event => {
            if (event.key === "Enter") sendComment();
        });

        commentButton.onclick = () => commentInput.focus();

        comments.append(commentInput, sendButton);
        article.appendChild(comments);

        container.appendChild(article);
    });
}

function toggleLike(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    savePosts();
    renderPosts();
}

function addComment(id, text) {
    const post = posts.find(p => p.id === id);

    if (!post || !text.trim()) return;

    post.comments.push(text.trim());

    savePosts();
    renderPosts();
}

function deletePost(id) {
    if (!confirm("Deseja excluir esta publicação?")) return;

    posts = posts.filter(p => p.id !== id);

    savePosts();
    renderPosts();
}

renderPosts();
