
const themeToggle = document.getElementById("theme-toggle");

// ===== MODO CLARO E ESCURO =====
function updateThemeIcon() {
    themeToggle.textContent = document.body.classList.contains("dark-mode")
        ? "☀️"
        : "🌙";
}

if (localStorage.getItem("mini-feed-theme") === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("mini-feed-theme", isDark ? "dark" : "light");

    updateThemeIcon();
});

// ===== CRIAR COMENTÁRIO VISUAL =====
function createComment(name, letter, text) {
    const comment = document.createElement("div");
    comment.className = "comment";

    const avatar = document.createElement("div");
    avatar.className = "comment-avatar";
    avatar.textContent = letter;

    const content = document.createElement("div");
    content.className = "comment-content";

    const username = document.createElement("strong");
    username.textContent = name;

    const message = document.createElement("p");
    message.textContent = text;

    content.append(username, message);
    comment.append(avatar, content);

    return comment;
}

// ===== CURTIR E COMENTAR =====
document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const post = button.closest(".post");

    if (!post) return;

    // CURTIR PUBLICAÇÃO
    if (button.classList.contains("like-button")) {
        const countElement = post.querySelector(".like-count");

        let count = Number(countElement.dataset.count);

        const liked = button.classList.toggle("liked");

        if (liked) {
            count++;
            button.textContent = "♥ Curtido";
            button.style.color = "#e84375";
        } else {
            count--;
            button.textContent = "♡ Curtir";
            button.style.color = "";
        }

        countElement.dataset.count = count;
        countElement.textContent = `💙 ${count} curtidas`;
    }

    // ABRIR COMENTÁRIOS
    if (button.classList.contains("comment-button")) {
        let area = post.querySelector(".comment-area");

        // Se já existe, apenas mostrar ou esconder
        if (area) {
            area.classList.toggle("hidden");
            return;
        }

        area = document.createElement("div");
        area.className = "comment-area";

        const commentsList = document.createElement("div");
        commentsList.className = "comments-list";

        // COMENTÁRIOS DE EXEMPLO
        commentsList.appendChild(
            createComment("João Silva", "J", "Post muito bom! 🔥")
        );

        commentsList.appendChild(
            createComment("Ana Oliveira", "A", "Adorei essa publicação! 💜")
        );

        commentsList.appendChild(
            createComment("Pedro Santos", "P", "Muito legal! 👏")
        );

        // CAMPO PARA ESCREVER
        const form = document.createElement("div");
        form.className = "comment-form";

        const input = document.createElement("input");
        input.type = "text";
        input.className = "comment-input";
        input.placeholder = "Escreva um comentário...";

        const sendButton = document.createElement("button");
        sendButton.className = "comment-send";
        sendButton.textContent = "Enviar";

        form.append(input, sendButton);
        area.append(commentsList, form);

        post.appendChild(area);

        input.focus();
    }

    // ENVIAR COMENTÁRIO
    if (button.classList.contains("comment-send")) {
        sendComment(post);
    }
});

// ===== ENVIAR COM ENTER =====
document.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    if (!event.target.classList.contains("comment-input")) return;

    const post = event.target.closest(".post");

    if (post) {
        sendComment(post);
    }
});

// ===== FUNÇÃO DE COMENTAR =====
function sendComment(post) {
    const area = post.querySelector(".comment-area");
    const input = area.querySelector(".comment-input");

    const text = input.value.trim();

    if (text === "") {
        alert("Digite um comentário antes de enviar!");
        return;
    }

    const commentsList = area.querySelector(".comments-list");

    const newComment = createComment("Meu Usuário", "M", text);

    commentsList.appendChild(newComment);

    // ATUALIZAR CONTADOR
    const countElement = post.querySelector(".comment-count");

    let count = Number(countElement.dataset.count);

    count++;

    countElement.dataset.count = count;
    countElement.textContent = `${count} comentários`;

    input.value = "";
    input.focus();
}

// ===== PUBLICAR POST =====
const publishButton = document.querySelector(".publish-button");
const textarea = document.querySelector("#post-input");
const feed = document.querySelector("main");

publishButton.addEventListener("click", () => {
    const text = textarea.value.trim();

    if (text === "") {
        alert("Escreva algo antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post card";

    post.innerHTML = `
        <div class="post-header">
            <div class="avatar avatar-purple">M</div>

            <div class="user-info">
                <strong>Meu Usuário</strong>
                <span>Agora mesmo · 🌎 Público</span>
            </div>

            <button class="more-button">•••</button>
        </div>

        <div class="post-text">
            <p></p>
        </div>

        <div class="post-stats">
            <span class="like-count" data-count="0">
                💙 0 curtidas
            </span>

            <span class="comment-count" data-count="0">
                0 comentários
            </span>
        </div>

        <div class="post-actions">
            <button class="action-button like-button">♡ Curtir</button>
            <button class="action-button comment-button">💬 Comentar</button>
        </div>
    `;

    post.querySelector(".post-text p").textContent = text;

    feed.insertBefore(post, document.querySelector(".feed-title"));

    textarea.value = "";

    post.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
