// SISTEMA DE CURTIDAS

const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");
        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let count = Number(likes.textContent.replace(/\D/g, ""));

        if (button.classList.contains("liked")) {

            button.classList.remove("liked");
            icon.classList.replace("bxs-heart", "bx-heart");
            count--;

        } else {

            button.classList.add("liked");
            icon.classList.replace("bx-heart", "bxs-heart");
            count++;

        }

        likes.textContent = count.toLocaleString("pt-BR") + " curtidas";

    });

});

// SISTEMA DE SALVAR PUBLICAÇÃO

const saveButtons = document.querySelectorAll(
    ".post-actions > button"
);

saveButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("bx-bookmark")) {

            icon.classList.replace("bx-bookmark", "bxs-bookmark");
            
        } else if (icon.classList.contains("bxs-bookmark")) {

            icon.classList.replace("bxs-bookmark", "bx-bookmark");

        }

    });

});