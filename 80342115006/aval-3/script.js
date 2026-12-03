
document.addEventListener("DOMContentLoaded", function () {

    // MENU
    const menuButton = document.getElementById("menuButton");
    const menuOptions = document.getElementById("menuOptions");

    menuButton.addEventListener("click", function () {
        menuOptions.classList.toggle("hidden");
    });

    // CURTIDAS
    const likeButtons = document.querySelectorAll(".like-button");

    likeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const icon = button.querySelector("i");
            const post = button.closest("article");
            const likeCount = post.querySelector(".like-count");

            let quantidade = Number(likeCount.textContent);

            if (button.classList.contains("curtido")) {

                button.classList.remove("curtido");
                icon.classList.remove("bxs-heart");
                icon.classList.add("bx-heart");

                quantidade--;

            } else {

                button.classList.add("curtido");
                icon.classList.remove("bx-heart");
                icon.classList.add("bxs-heart");

                quantidade++;

            }

            likeCount.textContent = quantidade;

            icon.style.color = button.classList.contains("curtido")
                ? "#e11d48"
                : "";
        });

    });

});
