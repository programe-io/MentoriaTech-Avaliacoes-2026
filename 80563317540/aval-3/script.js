document.addEventListener("DOMContentLoaded", () => {

    // ===================================
    // CURTIR PUBLICAÇÃO
    // ===================================

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const likeButton = post.querySelector(".like-btn");
        const likesCount = post.querySelector(".likes-count");
        const postImage = post.querySelector(".post-image");
        const likeAnimation = post.querySelector(".like-animation");

        let liked = false;
        let likes = Number(likesCount.textContent);

        function toggleLike() {

            liked = !liked;

            if (liked) {
                likes++;
                likeButton.classList.add("liked");

                likeButton.innerHTML =
                    '<i class="bx bxs-heart"></i>';

            } else {
                likes--;
                likeButton.classList.remove("liked");

                likeButton.innerHTML =
                    '<i class="bx bx-heart"></i>';
            }

            likesCount.textContent = likes;
        }

        likeButton.addEventListener("click", toggleLike);

        // Curtir clicando duas vezes na imagem

        let lastTap = 0;

        postImage.addEventListener("click", () => {

            const now = Date.now();

            if (now - lastTap < 350) {

                if (!liked) {
                    toggleLike();
                }

                if (likeAnimation) {

                    likeAnimation.classList.remove("active");

                    void likeAnimation.offsetWidth;

                    likeAnimation.classList.add("active");
                }

            }

            lastTap = now;

        });

    });


    // ===================================
    // SALVAR PUBLICAÇÃO
    // ===================================

    document.querySelectorAll(".bookmark-btn").forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("saved");

            if (button.classList.contains("saved")) {

                button.innerHTML =
                    '<i class="bx bxs-bookmark"></i>';

            } else {

                button.innerHTML =
                    '<i class="bx bx-bookmark"></i>';

            }

        });

    });


    // ===================================
    // ADICIONAR COMENTÁRIOS
    // ===================================

    document.querySelectorAll(".comment-form").forEach(form => {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const input = form.querySelector(".comment-input");

            const commentList = form.parentElement.querySelector(".comments-list");

            const commentText = input.value.trim();

            if (commentText === "") {
                return;
            }

            const comment = document.createElement("p");

            comment.className = "comment-item";

            const username = document.createElement("strong");

            username.textContent = "frojo_dev ";

            comment.appendChild(username);

            comment.appendChild(
                document.createTextNode(commentText)
            );

            commentList.appendChild(comment);

            input.value = "";

        });

    });


    // ===================================
    // SEGUIR USUÁRIOS
    // ===================================

    document.querySelectorAll(".follow-btn").forEach(button => {

        button.addEventListener("click", () => {

            const following = button.classList.toggle("following");

            button.textContent = following
                ? "Seguindo"
                : "Seguir";

        });

    });


    // ===================================
    // PESQUISAR PUBLICAÇÕES
    // ===================================

    const searchInput = document.querySelector("#searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const search = searchInput.value.toLowerCase();

            posts.forEach(post => {

                const content = post.textContent.toLowerCase();

                post.style.display = content.includes(search)
                    ? "block"
                    : "none";

            });

        });

    }


    // ===================================
    // BOTÕES DE COMENTÁRIOS
    // ===================================

    document.querySelectorAll(".post > div button").forEach(button => {

        // Os demais botões mantêm suas ações próprias.

    });


    console.log("Instagram Clone iniciado!");

});