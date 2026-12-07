

// CURTIR PUBLICAÇÃO

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {

            button.classList.replace("bx-heart", "bxs-heart");

        } else {

            button.classList.replace("bxs-heart", "bx-heart");

        }

    });

});

// SALVAR PUBLICAÇÃO

const saveButtons = document.querySelectorAll(".save-btn");

saveButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {

            button.classList.replace("bx-bookmark", "bxs-bookmark");

        } else {

            button.classList.replace("bxs-bookmark", "bx-bookmark");

        }

    });

});

// CURTIR COM DOIS CLIQUES NA FOTO

const photos = document.querySelectorAll(".post-image");

photos.forEach((photo) => {

    photo.addEventListener("dblclick", () => {

        const post = photo.closest(".post");

        const like = post.querySelector(".like-btn");

        if (!like.classList.contains("liked")) {

            like.classList.add("liked");

            like.classList.replace("bx-heart", "bxs-heart");

        }

    });

});