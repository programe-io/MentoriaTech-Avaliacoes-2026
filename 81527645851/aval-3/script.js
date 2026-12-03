
// SELECIONAR ELEMENTOS
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");
const likeButton = document.getElementById("likeButton");

// ABRIR E FECHAR MENU
menuButton.addEventListener("click", function () {

    menu.classList.toggle("hidden");

    });

    // CURTIR PUBLICAÇÃO
    likeButton.addEventListener("click", function () {

        const icon = likeButton.querySelector("i");

            icon.classList.toggle("bx-heart");
                icon.classList.toggle("bxs-heart");

                    likeButton.classList.toggle("liked");

                    });
                    