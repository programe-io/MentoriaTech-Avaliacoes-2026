
// Publicar uma nova postagem
const publishBtn = document.getElementById("publishBtn");
const postInput = document.getElementById("postInput");
const feed = document.getElementById("feed");

publishBtn.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <div class="user">
                <div class="avatar">B</div>
                <div>
                    <strong>Bia Almeida</strong>
                    <span>Agora mesmo</span>
                </div>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button class="like-btn">♡ Curtir</button>
            <button class="comment-btn">💬 Comentar</button>
        </div>

        <div class="comments"></div>
    `;

    // Insere o texto sem interpretar HTML
    post.querySelector(".post-text").textContent = texto;

    feed.prepend(post);

    postInput.value = "";
});


// Curtir e comentar
feed.addEventListener("click", function(event) {

    // Curtir postagem
    if (event.target.classList.contains("like-btn")) {

        const botao = event.target;

        botao.classList.toggle("liked");

        if (botao.classList.contains("liked")) {
            botao.textContent = "♥ Curtido";
        } else {
            botao.textContent = "♡ Curtir";
        }
    }

    // Comentar postagem
    if (event.target.classList.contains("comment-btn")) {

        const post = event.target.closest(".post");

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("div");

            novoComentario.className = "comment";

            novoComentario.textContent = comentario;

            post.querySelector(".comments").appendChild(novoComentario);
        }
    }

});
