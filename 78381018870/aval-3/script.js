
const modal = document.getElementById("modal");
const createBtn = document.getElementById("createBtn");
const closeModal = document.getElementById("closeModal");
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const captionInput = document.getElementById("captionInput");
const publishBtn = document.getElementById("publishBtn");
const feed = document.getElementById("feed");

// Abrir modal
createBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("active");
});

// Fechar modal
closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// Mostrar imagem selecionada
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function () {
            preview.src = reader.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    }
});

// Criar publicação
publishBtn.addEventListener("click", () => {
    const file = imageInput.files[0];
    const caption = captionInput.value.trim();

    if (!file) {
        alert("Escolha uma imagem para publicar!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        const post = document.createElement("article");

        post.className = "post";

        post.innerHTML = `
            <div class="post-header">
                <img src="https://i.pravatar.cc/150?img=1">
                <strong>meu_perfil</strong>
                <span class="dots">•••</span>
            </div>

            <img class="post-image" src="${reader.result}">

            <div class="post-actions">
                <button class="like-btn">♡</button>
                <button class="comment-focus">💬</button>
                <button>➤</button>
                <button class="save-btn">♧</button>
            </div>

            <div class="likes">0 curtidas</div>

            <p class="caption">
                <strong>meu_perfil</strong> ${escapeHTML(caption)}
            </p>

            <div class="comments"></div>

            <form class="comment-form">
                <input type="text" placeholder="Adicione um comentário...">
                <button type="submit">Publicar</button>
            </form>
        `;

        feed.prepend(post);

        modal.classList.remove("active");

        imageInput.value = "";
        captionInput.value = "";
        preview.src = "";
        preview.style.display = "none";
    };

    reader.readAsDataURL(file);
});

// Evita inserir HTML malicioso na legenda
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

// Curtidas, comentários e salvar
feed.addEventListener("click", (e) => {
    const post = e.target.closest(".post");

    if (!post) return;

    // Curtir
    if (e.target.classList.contains("like-btn")) {
        const button = e.target;
        const likes = post.querySelector(".likes");

        let count = Number(
            likes.textContent.replace(/[^\d]/g, "")
        );

        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.textContent = "♡";
            count--;
        } else {
            button.classList.add("liked");
            button.textContent = "♥";
            count++;
        }

        likes.textContent = count.toLocaleString("pt-BR") + " curtidas";
    }

    // Focar no comentário
    if (e.target.classList.contains("comment-focus")) {
        post.querySelector(".comment-form input").focus();
    }

    // Salvar publicação
    if (e.target.classList.contains("save-btn")) {
        const button = e.target;

        button.classList.toggle("saved");
        button.textContent = button.classList.contains("saved") ? "♧" : "♧";

        alert(
            button.classList.contains("saved")
            ? "Publicação salva!"
            : "Publicação removida dos salvos!"
        );
    }
});

// Publicar comentários
feed.addEventListener("submit", (e) => {
    if (!e.target.classList.contains("comment-form")) return;

    e.preventDefault();

    const form = e.target;
    const input = form.querySelector("input");
    const text = input.value.trim();

    if (!text) return;

    const post = form.closest(".post");
    const comments = post.querySelector(".comments");

    const comment = document.createElement("p");
    comment.className = "comment";

    comment.innerHTML = `<strong>meu_perfil</strong> `;
    comment.appendChild(document.createTextNode(text));

    comments.appendChild(comment);

    input.value = "";
});

// Pesquisar
const searchButton = document.querySelector(".nav-item:nth-child(2)");

searchButton.addEventListener("click", (e) => {
    e.preventDefault();

    const search = prompt("O que você deseja pesquisar?");

    if (!search) return;

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {
        const text = post.innerText.toLowerCase();

        post.style.display = text.includes(search.toLowerCase())
            ? "block"
            : "none";
    });
});

// Seguir sugestões
document.querySelectorAll(".suggestion button").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent === "Seguir") {
            button.textContent = "Seguindo";
            button.style.color = "#262626";
        } else {
            button.textContent = "Seguir";
            button.style.color = "#0095f6";
        }
    });
});
