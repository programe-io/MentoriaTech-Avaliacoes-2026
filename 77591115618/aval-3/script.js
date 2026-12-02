
document.addEventListener("DOMContentLoaded", () => {

    // CURTIDAS
    document.querySelectorAll(".post").forEach(post => {

        const likeButton = post.querySelector(".like-btn");
        const likeText = post.querySelector(".likes");
        const postImage = post.querySelector(".post-image");

        if (!likeButton || !likeText) return;

        let liked = false;
        let likes = Number(
            likeText.textContent.replace(/\D/g, "")
        );

        function toggleLike() {
            liked = !liked;

            if (liked) {
                likes++;
                likeButton.innerHTML =
                    '<i class="fa-solid fa-heart"></i>';

                likeButton.classList.add("liked");
            } else {
                likes--;

                likeButton.innerHTML =
                    '<i class="fa-regular fa-heart"></i>';

                likeButton.classList.remove("liked");
            }

            likeText.textContent =
                likes.toLocaleString("pt-BR") + " curtidas";
        }

        likeButton.addEventListener("click", toggleLike);

        // DUPLO CLIQUE NA FOTO
        postImage?.addEventListener("dblclick", () => {
            if (!liked) toggleLike();
        });

        // SALVAR PUBLICAÇÃO
        const bookmark = post.querySelector(
            '.post-actions button:last-child'
        );

        bookmark?.addEventListener("click", () => {
            bookmark.classList.toggle("saved");

            bookmark.innerHTML = bookmark.classList.contains("saved")
                ? '<i class="fa-solid fa-bookmark"></i>'
                : '<i class="fa-regular fa-bookmark"></i>';
        });

        // COMENTÁRIOS
        const input = post.querySelector("input");
        const publish = post.querySelector(".publish");
        const comments = post.querySelector(".comments");

        function addComment() {
            const message = input.value.trim();

            if (!message) return;

            const comment = document.createElement("p");
            const username = document.createElement("strong");

            username.textContent = "seu_usuario ";

            comment.appendChild(username);
            comment.appendChild(
                document.createTextNode(message)
            );

            comments.after(comment);

            input.value = "";
        }

        publish?.addEventListener("click", addComment);

        input?.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                addComment();
            }
        });

        // COMPARTILHAR
        const shareButton = post.querySelector(
            ".post-actions button:nth-child(3)"
        );

        shareButton?.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(
                    window.location.href
                );

                alert("Link copiado para compartilhar!");
            } catch {
                alert("Não foi possível copiar o link.");
            }
        });

    });

    // SEGUIR USUÁRIOS
    document.querySelectorAll(".suggestion a").forEach(button => {

        button.addEventListener("click", event => {
            event.preventDefault();

            if (button.textContent === "Seguir") {
                button.textContent = "Seguindo";
                button.style.color = "#8e8e8e";
            } else {
                button.textContent = "Seguir";
                button.style.color = "#0095f6";
            }

        });

    });

    // PESQUISA
    const searchLink = [...document.querySelectorAll(".sidebar nav a")]
        .find(link => link.textContent.includes("Pesquisar"));

    searchLink?.addEventListener("click", event => {
        event.preventDefault();

        const search = prompt("Pesquisar usuário:");

        if (!search) return;

        const posts = document.querySelectorAll(".post");

        let found = false;

        posts.forEach(post => {
            const username = post.querySelector(
                ".post-header strong"
            )?.textContent.toLowerCase();

            const match = username?.includes(search.toLowerCase());

            post.style.display = match ? "block" : "none";

            if (match) found = true;
        });

        if (!found) {
            alert("Nenhum usuário encontrado.");
        }
    });

    // ANIMAÇÃO DE ENTRADA
    document.querySelectorAll(".post").forEach(post => {
        post.style.opacity = "1";
    });

});
