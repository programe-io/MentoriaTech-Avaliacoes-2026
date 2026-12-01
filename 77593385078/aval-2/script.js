
let posts = JSON.parse(localStorage.getItem("barbiePosts")) || [];

function savePosts() {
    localStorage.setItem("barbiePosts", JSON.stringify(posts));
}

function createPost() {
    const input = document.getElementById("postInput");
    const text = input.value.trim();

    if (!text) {
        alert("Escreva algo antes de publicar! 💗");
        return;
    }

    posts.unshift({
        id: Date.now(),
        text: text,
        likes: 0,
        liked: false,
        comments: [],
        date: new Date().toLocaleString("pt-BR")
    });

    input.value = "";
    savePosts();
    renderPosts();
}

function likePost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    savePosts();
    renderPosts();
}

function addComment(id) {
    const input = document.getElementById("comment-" + id);
    const text = input.value.trim();

    if (!text) return;

    const post = posts.find(p => p.id === id);
    if (!post) return;

    post.comments.push(text);

    savePosts();
    renderPosts();
}

function deletePost(id) {
    if (!confirm("Deseja apagar essa publicação? 💔")) return;

    posts = posts.filter(p => p.id !== id);

    savePosts();
    renderPosts();
}

function renderPosts() {
    const feed = document.getElementById("feed");
    feed.innerHTML = "";

    if (posts.length === 0) {
        feed.innerHTML = `
            <div class="card empty">
                💗 Nenhuma publicação ainda!
                <br>Comece seu mundo rosa ✨
            </div>
        `;
        return;
    }

    posts.forEach(post => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <div class="profile">
                <div class="avatar">🎀</div>
                <div>
                    <h3>Barbie Girl</h3>
                    <small>${post.date || "Agora"}</small>
                </div>
            </div>

            <div class="post-text"></div>

            <div class="actions">
                <button onclick="likePost(${post.id})">
                    ${post.liked ? "💗 Curtido" : "🤍 Curtir"} (${post.likes})
                </button>

                <button class="delete" onclick="deletePost(${post.id})">
                    🗑️ Excluir
                </button>
            </div>

            <div class="comments"></div>

            <div class="comment-box">
                <input
                    id="comment-${post.id}"
                    placeholder="Escreva um comentário 💌"
                >
                <button onclick="addComment(${post.id})">
                    Enviar 💕
                </button>
            </div>
        `;

        card.querySelector(".post-text").textContent = post.text;

        const commentsDiv = card.querySelector(".comments");

        post.comments.forEach(comment => {
            const div = document.createElement("div");
            div.className = "comment";
            div.textContent = "💬 " + comment;
            commentsDiv.appendChild(div);
        });

        feed.appendChild(card);
    });
}

renderPosts();
