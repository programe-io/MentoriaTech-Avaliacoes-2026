const postForm = document.querySelector("#post-form");
const postText = document.querySelector("#post-text");
const feed = document.querySelector("#feed");

// Criar publicação
postForm.addEventListener("submit", function(event) {
    event.preventDefault();

        const texto = postText.value.trim();

            if (!texto) return;

                const post = document.createElement("article");
                    post.className = "card post";

                        post.innerHTML = `
                                <div class="post-header">
                                            <div class="avatar">M</div>
                                                        <div>
                                                                        <strong>Meu perfil</strong>
                                                                                        <span>agora</span>
                                                                                                    </div>
                                                                                                            </div>

                                                                                                                    <p class="post-text"></p>

                                                                                                                            <div class="post-actions">
                                                                                                                                        <button class="like-button">♡ Curtir <span class="like-count">0</span></button>
                                                                                                                                                    <button class="comment-toggle">Comentar</button>
                                                                                                                                                            </div>

                                                                                                                                                                    <form class="comment-form hidden">
                                                                                                                                                                                <input type="text" placeholder="Escreva um comentário..." required>
                                                                                                                                                                                            <button type="submit">Enviar</button>
                                                                                                                                                                                                    </form>

                                                                                                                                                                                                            <div class="comments"></div>
                                                                                                                                                                                                                `;

                                                                                                                                                                                                                    post.querySelector(".post-text").textContent = texto;

                                                                                                                                                                                                                        feed.prepend(post);
                                                                                                                                                                                                                            postForm.reset();
                                                                                                                                                                                                                            });

                                                                                                                                                                                                                            // Curtir e abrir comentários
                                                                                                                                                                                                                            feed.addEventListener("click", function(event) {

                                                                                                                                                                                                                                const like = event.target.closest(".like-button");

                                                                                                                                                                                                                                    if (like) {
                                                                                                                                                                                                                                            const count = like.querySelector(".like-count");
                                                                                                                                                                                                                                                    const liked = like.classList.toggle("liked");

                                                                                                                                                                                                                                                            count.textContent = Number(count.textContent) + (liked ? 1 : -1);

                                                                                                                                                                                                                                                                    like.firstChild.textContent = liked ? "♥ Curtido " : "♡ Curtir ";
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                            const commentButton = event.target.closest(".comment-toggle");

                                                                                                                                                                                                                                                                                if (commentButton) {
                                                                                                                                                                                                                                                                                        const form = commentButton
                                                                                                                                                                                                                                                                                                    .closest(".post")
                                                                                                                                                                                                                                                                                                                .querySelector(".comment-form");

                                                                                                                                                                                                                                                                                                                        form.classList.toggle("hidden");
                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                            // Adicionar comentários
                                                                                                                                                                                                                                                                                                                            feed.addEventListener("submit", function(event) {

                                                                                                                                                                                                                                                                                                                                if (!event.target.matches(".comment-form")) return;

                                                                                                                                                                                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                                                                                                                                                                                        const form = event.target;
                                                                                                                                                                                                                                                                                                                                            const input = form.querySelector("input");
                                                                                                                                                                                                                                                                                                                                                const texto = input.value.trim();

                                                                                                                                                                                                                                                                                                                                                    if (!texto) return;

                                                                                                                                                                                                                                                                                                                                                        const comentario = document.createElement("p");
                                                                                                                                                                                                                                                                                                                                                            comentario.className = "comment";
                                                                                                                                                                                                                                                                                                                                                                comentario.textContent = texto;

                                                                                                                                                                                                                                                                                                                                                                    form.closest(".post")
                                                                                                                                                                                                                                                                                                                                                                            .querySelector(".comments")
                                                                                                                                                                                                                                                                                                                                                                                    .append(comentario);

                                                                                                                                                                                                                                                                                                                                                                                        form.reset();
                                                                                                                                                                                                                                                                                                                                                                                        });