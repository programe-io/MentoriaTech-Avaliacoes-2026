
// Curtir publicação
function like(element) {

    const post = element.closest(".post");
    const likes = post.querySelector(".likes");

    let count = parseInt(likes.textContent);

    if (element.classList.contains("liked")) {

        element.classList.remove("liked");
        element.innerHTML = "♡";
        count--;

    } else {

        element.classList.add("liked");
        element.innerHTML = "♥";
        count++;

    }

    likes.textContent = count + " curtidas";
}


// Adicionar comentário
function comment(button) {

    const post = button.closest(".post");

    const input = post.querySelector(".comment-box input");

    const comments = post.querySelector(".comments");

    if (input.value.trim() === "") return;

    const p = document.createElement("p");

    const strong = document.createElement("strong");

    strong.textContent = "seu_usuario ";

    p.appendChild(strong);

    p.appendChild(
        document.createTextNode(input.value)
    );

    comments.appendChild(p);

    input.value = "";
}


// Focar no comentário
function focusComment(element) {

    element.closest(".post")
        .querySelector(".comment-box input")
        .focus();

}


// Compartilhar publicação
function sharePost() {

    alert("Publicação compartilhada! 🚀");

}


// Criar publicação
function createPost() {

    const url = prompt("Digite a URL da imagem:");

    if (!url || !url.trim()) return;

    const post = document.createElement("article");

    post.className = "post";

    post.dataset.user = "seu_usuario";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://i.pravatar.cc/100?img=12">
            <strong>seu_usuario</strong>
        </div>

        <img class="post-image">

        <div class="actions">
            <span onclick="like(this)">♡</span>
            <span onclick="focusComment(this)">💬</span>
            <span onclick="sharePost()">➤</span>
        </div>

        <div class="post-info">
            <strong class="likes">0 curtidas</strong>
            <p><strong>seu_usuario</strong> Nova publicação! 📸</p>
            <div class="comments"></div>
        </div>

        <div class="comment-box">
            <input placeholder="Adicione um comentário...">
            <button onclick="comment(this)">Publicar</button>
        </div>
    `;

    post.querySelector(".post-image").src = url;

    document.getElementById("feed").prepend(post);

}


// Pesquisar publicações por usuário
function searchPosts() {

    const value = document
        .getElementById("search")
        .value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {

        const user = post.dataset.user || "";

        post.style.display = user.includes(value)
            ? "block"
            : "none";

    });

}
