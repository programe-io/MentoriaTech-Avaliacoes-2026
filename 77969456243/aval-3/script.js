
// CURTIR PUBLICAÇÕES
document.querySelectorAll(".like-btn").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("liked");

        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let total = Number(likes.dataset.total);

        if (button.classList.contains("liked")) {
            total++;
            button.textContent = "❤️";
        } else {
            total--;
            button.textContent = "♡";
        }

        likes.dataset.total = total;
        likes.textContent = total + " curtidas";
    });
});

// SEGUIR USUÁRIOS
document.querySelectorAll(".follow-btn").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent === "Seguir") {
            button.textContent = "Seguindo";
            button.classList.add("following");
        } else {
            button.textContent = "Seguir";
            button.classList.remove("following");
        }
    });
});

// CRIAR PUBLICAÇÃO
const createButton = document.querySelector("#create-btn");

createButton.addEventListener("click", () => {
    const image = prompt("Cole o endereço de uma imagem:");
    const caption = prompt("Escreva uma legenda:");

    if (!image) return;

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/100?img=12">
            <strong>seu_perfil</strong>
        </div>

        <img class="post-image" src="${escapeHTML(image)}">

        <div class="actions">
            <button class="like-btn">♡</button>
            <button class="comment-btn">💬</button>
            <button>➤</button>
        </div>

        <div class="description">
            <strong class="likes" data-total="0">0 curtidas</strong>
            <p><b>seu_perfil</b> ${escapeHTML(caption || "")}</p>
            <div class="comment-list"></div>
        </div>
    `;

    document.querySelector(".feed").prepend(post);
    activatePost(post);
});

// PROTEÇÃO DE TEXTO HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// COMENTÁRIOS
function activatePost(post) {
    const button = post.querySelector(".like-btn");

    button.addEventListener("click", () => {
        button.classList.toggle("liked");

        const likes = post.querySelector(".likes");
        let total = Number(likes.dataset.total);

        total += button.classList.contains("liked") ? 1 : -1;

        likes.dataset.total = total;
        likes.textContent = total + " curtidas";
        button.textContent = button.classList.contains("liked") ? "❤️" : "♡";
    });

    const commentButton = post.querySelector(".comment-btn");

    commentButton.addEventListener("click", () => {
        const comment = prompt("Escreva seu comentário:");

        if (!comment) return;

        const item = document.createElement("p");
        item.textContent = "seu_perfil: " + comment;

        post.querySelector(".comment-list").appendChild(item);
    });
}

// ATIVAR COMENTÁRIOS E CURTIDAS DOS POSTS INICIAIS
document.querySelectorAll(".post").forEach(post => {
    activatePost(post);
});
