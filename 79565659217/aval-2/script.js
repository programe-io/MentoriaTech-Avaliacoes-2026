
const publishBtn = document.getElementById("publishBtn");
const postInput = document.getElementById("postInput");
const feed = document.querySelector(".feed");

// PUBLICAR NOVA POSTAGEM
publishBtn.addEventListener("click", function () {

    const message = postInput.value.trim();

    if (message === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const article = document.createElement("article");

    article.className = "post";

    article.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar ben">B</div>
                <div>
                    <strong>Ben Tennyson</strong>
                    <span>Agora mesmo · Herói da Terra</span>
                </div>
            </div>

            <span class="alien-tag">HUMANO</span>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button class="like-btn">💚 Curtir <span>0</span></button>
            <button class="comment-btn">💬 Comentar</button>
            <button class="share-btn">↗ Compartilhar</button>
        </div>
    `;

    // Insere o texto de forma segura
    article.querySelector(".post-text").textContent = message;

    feed.insertBefore(article, feed.children[1]);

    postInput.value = "";

    alert("Sua publicação foi enviada com sucesso!");
});

// CURTIR, COMENTAR E COMPARTILHAR
document.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.classList.contains("like-btn")) {

        const counter = button.querySelector("span");

        let likes = Number(counter.textContent);

        if (button.classList.toggle("liked")) {
            likes++;
            button.style.color = "#9dff00";
        } else {
            likes--;
            button.style.color = "";
        }

        counter.textContent = likes;
    }

    if (button.classList.contains("comment-btn")) {

        const comment = prompt("Digite seu comentário:");

        if (comment && comment.trim() !== "") {
            alert("Comentário registrado: " + comment);
        }
    }

    if (button.classList.contains("share-btn")) {

        const post = button.closest(".post");
        const text = post.querySelector(".post-text").textContent;

        if (navigator.clipboard) {
            navigator.clipboard.writeText(text)
                .then(() => alert("Publicação copiada!"));
        } else {
            alert("Não foi possível copiar neste navegador.");
        }
    }

});
