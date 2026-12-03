
// ==========================================
// CONNECTFEED - REDE SOCIAL
// JAVASCRIPT PRINCIPAL
// ==========================================

const postsContainer = document.getElementById("posts");
const postInput = document.getElementById("postInput");

// ==========================================
// CRIAR PUBLICAÇÃO
// ==========================================

function createPost() {
    const text = postInput.value.trim();

    if (!text) {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="post-user">
            <img src="https://i.pravatar.cc/100?img=12" alt="Perfil">

            <div>
                <strong>Você</strong>
                <small>Agora mesmo</small>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button onclick="likePost(this)">
                ❤️ <span>0</span>
            </button>

            <button onclick="toggleComments(this)">
                💬 Comentar
            </button>

            <button onclick="sharePost()">
                ↗ Compartilhar
            </button>

            <button onclick="savePost(this)">
                🔖 Salvar
            </button>
        </div>

        <div class="comments" hidden>
            <input type="text" placeholder="Escreva um comentário...">

            <button onclick="addComment(this)">
                Enviar
            </button>

            <div class="comment-list"></div>
        </div>
    `;

    post.querySelector(".post-text").textContent = text;

    postsContainer.prepend(post);

    postInput.value = "";

    savePosts();

    alert("Publicação criada com sucesso! 🎉");
}

// ==========================================
// CURTIR PUBLICAÇÃO
// ==========================================

function likePost(button) {
    const count = button.querySelector("span");

    let likes = Number(count.textContent);

    const liked = button.dataset.liked === "true";

    if (liked) {
        likes--;
        button.dataset.liked = "false";
        button.style.color = "";
    } else {
        likes++;
        button.dataset.liked = "true";
        button.style.color = "#e63946";
    }

    count.textContent = likes;
}

// ==========================================
// COMENTÁRIOS
// ==========================================

function toggleComments(button) {
    const post = button.closest(".post");

    const comments = post.querySelector(".comments");

    comments.hidden = !comments.hidden;
}

function addComment(button) {
    const container = button.parentElement;

    const input = container.querySelector("input");

    const list = container.querySelector(".comment-list");

    const text = input.value.trim();

    if (!text) {
        alert("Digite um comentário!");
        return;
    }

    const comment = document.createElement("p");

    comment.textContent = "👤 Você: " + text;

    list.appendChild(comment);

    input.value = "";
}

// ==========================================
// SALVAR PUBLICAÇÃO
// ==========================================

function savePost(button) {
    if (button.dataset.saved === "true") {
        button.dataset.saved = "false";
        button.textContent = "🔖 Salvar";
        alert("Publicação removida dos salvos.");
    } else {
        button.dataset.saved = "true";
        button.textContent = "✅ Salvo";
        alert("Publicação salva!");
    }
}

// ==========================================
// SEGUIR USUÁRIOS
// ==========================================

function follow(button) {
    if (button.textContent === "Seguir") {
        button.textContent = "Seguindo";
        button.style.background = "#42b883";
    } else {
        button.textContent = "Seguir";
        button.style.background = "";
    }
}

// ==========================================
// COMPARTILHAR
// ==========================================

async function sharePost() {
    const data = {
        title: "ConnectFeed",
        text: "Confira esta publicação no ConnectFeed!",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(data);
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(
                data.text + " " + data.url
            );

            alert("Link copiado!");
        } else {
            alert("Compartilhamento indisponível.");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Não foi possível compartilhar.");
        }
    }
}

// ==========================================
// PESQUISAR PUBLICAÇÕES
// ==========================================

function searchPosts() {
    const searchInput = document.querySelector(".navbar input");

    if (!searchInput) return;

    const search = searchInput.value.toLowerCase();

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {
        const text = post.textContent.toLowerCase();

        post.style.display = text.includes(search)
            ? "block"
            : "none";
    });
}

const searchInput = document.querySelector(".navbar input");

if (searchInput) {
    searchInput.addEventListener("input", searchPosts);
}

// ==========================================
// SALVAR PUBLICAÇÕES NO NAVEGADOR
// ==========================================

function savePosts() {
    const posts = [];

    document.querySelectorAll(".post").forEach(post => {
        const text = post.querySelector(".post-text");

        if (text) {
            posts.push(text.textContent);
        }
    });

    localStorage.setItem(
        "connectfeed_posts",
        JSON.stringify(posts)
    );
}

// ==========================================
// CARREGAR PUBLICAÇÕES SALVAS
// ==========================================

function loadPosts() {
    const savedPosts = JSON.parse(
        localStorage.getItem("connectfeed_posts") || "[]"
    );

    savedPosts.reverse().forEach(text => {
        const post = document.createElement("article");

        post.className = "post";

        post.innerHTML = `
            <div class="post-user">
                <img src="https://i.pravatar.cc/100?img=12" alt="Perfil">

                <div>
                    <strong>Você</strong>
                    <small>Publicação salva</small>
                </div>
            </div>

            <p class="post-text"></p>

            <div class="post-actions">
                <button onclick="likePost(this)">
                    ❤️ <span>0</span>
                </button>

                <button onclick="toggleComments(this)">
                    💬 Comentar
                </button>

                <button onclick="sharePost()">
                    ↗ Compartilhar
                </button>
            </div>

            <div class="comments" hidden>
                <input placeholder="Escreva um comentário...">
                <button onclick="addComment(this)">Enviar</button>
                <div class="comment-list"></div>
            </div>
        `;

        post.querySelector(".post-text").textContent = text;

        postsContainer.appendChild(post);
    });
}

// ==========================================
// INICIALIZAR A REDE SOCIAL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    if (postsContainer) {
        loadPosts();
    }

    console.log("ConnectFeed iniciado com sucesso!");
});
