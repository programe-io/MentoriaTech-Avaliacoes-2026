document.addEventListener("DOMContentLoaded", () => {
    const publishBtn = document.getElementById("publishBtn");
    const postInput = document.getElementById("postInput");
    const feedContainer = document.getElementById("feedContainer");

    // Função para ativar os botões de Curtir e Comentar em qualquer post
    function setupPostInteractions(postElement) {
        const likeBtn = postElement.querySelector(".like-btn");
        const commentBtn = postElement.querySelector(".comment-btn");
        const commentsSection = postElement.querySelector(".comments-section");
        const sendCommentBtn = postElement.querySelector(".send-comment-btn");
        const commentInput = postElement.querySelector(".comment-input-box input");
        const commentsList = postElement.querySelector(".comments-list");

        let isLiked = false;

        // Evento de Curtir
        likeBtn.addEventListener("click", () => {
            isLiked = !isLiked;
            if (isLiked) {
                likeBtn.textContent = "Curtido (1)";
                likeBtn.classList.add("liked");
            } else {
                likeBtn.textContent = "Curtir";
                likeBtn.classList.remove("liked");
            }
        });

        // Mostrar/ocultar campo de comentário
        commentBtn.addEventListener("click", () => {
            const isHidden = commentsSection.style.display === "none";
            commentsSection.style.display = isHidden ? "block" : "none";
            if (isHidden) commentInput.focus();
        });

        // Adicionar comentário
        sendCommentBtn.addEventListener("click", () => {
            const text = commentInput.value.trim();
            if (text !== "") {
                const commentDiv = document.createElement("div");
                commentDiv.className = "comment-item";
                commentDiv.innerHTML = `<strong>Jonathan:</strong> ${text}`;
                commentsList.appendChild(commentDiv);
                commentInput.value = "";
            }
        });
    }

    // Ativa interações no post inicial da Maria
    const initialPosts = document.querySelectorAll(".post");
    initialPosts.forEach(setupPostInteractions);

    // Publicar nova postagem como Jonathan
    publishBtn.addEventListener("click", () => {
        const content = postInput.value.trim();
        if (content === "") {
            alert("Escreva algo antes de publicar!");
            return;
        }

        const newPost = document.createElement("article");
        newPost.className = "card post";
        newPost.innerHTML = `
            <div class="post-header">
                <div class="avatar">J</div>
                <div class="post-info">
                    <span class="user-name">Jonathan</span>
                    <span class="post-time">Agora mesmo</span>
                </div>
            </div>
            <p class="post-text">${content}</p>
            <div class="post-actions">
                <button class="btn-primary like-btn">Curtir</button>
                <button class="btn-primary comment-btn">Comentar</button>
            </div>
            <div class="comments-section" style="display: none;">
                <div class="comments-list"></div>
                <div class="comment-input-box">
                    <input type="text" placeholder="Escreva um comentário...">
                    <button class="btn-small send-comment-btn">Enviar</button>
                </div>
            </div>
        `;

        // Adiciona no topo do feed
        feedContainer.prepend(newPost);
        setupPostInteractions(newPost);

        // Limpa o campo de texto
        postInput.value = "";
    });
});
