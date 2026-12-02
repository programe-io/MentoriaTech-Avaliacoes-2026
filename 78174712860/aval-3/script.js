
// Sistema de curtidas
document.querySelectorAll(".post").forEach(post => {

    const likeButton = post.querySelector(".like");
    const likesText = post.querySelector(".likes");

    let likes = parseInt(likesText.textContent);
    let liked = false;

    likeButton.addEventListener("click", () => {

        if (!liked) {
            likes++;
            likeButton.textContent = "♥";
            likeButton.classList.add("liked");
            liked = true;
        } else {
            likes--;
            likeButton.textContent = "♡";
            likeButton.classList.remove("liked");
            liked = false;
        }

        likesText.textContent = likes + " curtidas";
    });

    // Sistema de comentários
    const form = post.querySelector(".comment-form");
    const input = form.querySelector("input");
    const comments = post.querySelector(".comments");

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const message = input.value.trim();

        if (message !== "") {

            const comment = document.createElement("p");

            comment.innerHTML = "";

            const name = document.createElement("strong");
            name.textContent = "Você: ";

            comment.appendChild(name);
            comment.appendChild(
                document.createTextNode(message)
            );

            comments.appendChild(comment);

            input.value = "";
        }
    });

    // Sistema de salvar publicação
    const saveButton = post.querySelector(".save");

    saveButton.addEventListener("click", () => {

        if (saveButton.classList.contains("saved")) {
            saveButton.classList.remove("saved");
            saveButton.textContent = "♧";
        } else {
            saveButton.classList.add("saved");
            saveButton.textContent = "🔖";
        }
    });

});
