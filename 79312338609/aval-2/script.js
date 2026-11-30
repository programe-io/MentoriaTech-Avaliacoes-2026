
// CRIAR PUBLICAÇÃO
function createPost() {
    const input = document.getElementById("postText");
    const imageInput = document.getElementById("postImage");

    const text = input.value.trim();
    const image = imageInput ? imageInput.value.trim() : "";

    if (!text && !image) {
        alert("Digite uma publicação!");
        return;
    }

    if (image && !/^https?:\/\//i.test(image)) {
        alert("Informe uma URL válida para a imagem.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <div class="avatar">EU</div>
            <div>
                <strong>Você</strong>
                <small><br>Agora mesmo · 🌎</small>
            </div>
        </div>

        <p></p>

        <div class="actions">
            <button onclick="likePost(this)">
                👍 Curtir <span>0</span>
            </button>

            <button onclick="showComment(this)">
                💬 Comentar
            </button>

            <button onclick="sharePost()">
                ↗ Compartilhar
            </button>
        </div>

        <div class="comments"></div>
    `;

    post.querySelector("p").textContent = text;

    if (image) {
        const img = document.createElement("img");
        img.src = image;
        img.alt = "Imagem da publicação";
        img.className = "post-image";

        post.insertBefore(img, post.querySelector(".actions"));
    }

    document.getElementById("posts").prepend(post);

    input.value = "";

    if (imageInput) {
        imageInput.value = "";
    }
}

// CURTIR
function likePost(button) {
    const count = button.querySelector("span");

    let total = Number(count.textContent);
    const liked = button.dataset.liked === "true";

    count.textContent = liked ? total - 1 : total + 1;

    button.dataset.liked = String(!liked);

    button.style.color = liked ? "#65676b" : "#1877f2";
}

// COMENTAR
function showComment(button) {
    const post = button.closest(".post");
    const comments = post.querySelector(".comments");

    if (comments.querySelector("input")) {
        comments.querySelector("input").focus();
        return;
    }

    const input = document.createElement("input");

    input.placeholder = "Escreva um comentário...";

    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            const text = input.value.trim();

            if (!text) return;

            const comment = document.createElement("div");

            comment.className = "comment";
            comment.textContent = "Você: " + text;

            comments.appendChild(comment);
            input.remove();
        }
    });

    comments.appendChild(input);
    input.focus();
}

// COMPARTILHAR
function sharePost() {
    alert("Compartilhamento demonstrativo!");
}

// PESQUISAR
const search = document.querySelector(".search");

if (search) {
    search.addEventListener("input", function() {
        const term = this.value.toLowerCase();

        document.querySelectorAll(".post").forEach(post => {
            post.style.display =
                post.textContent.toLowerCase().includes(term)
                ? "block"
                : "none";
        });
    });
}

// STORIES
document.querySelectorAll(".story").forEach(story => {
    story.addEventListener("click", function() {
        alert("Você abriu o story de " + this.textContent);
    });
});

// BOTÃO DE LOGIN DEMONSTRATIVO
function login() {
    const username = document.getElementById("username");

    if (!username || !username.value.trim()) {
        alert("Digite seu nome!");
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
}

// SAIR
function logout() {
    document.getElementById("app").style.display = "none";
    document.getElementById("login").style.display = "flex";
}
