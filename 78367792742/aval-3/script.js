
/* SISTEMA DE CURTIDAS */

document.querySelectorAll(".like-button").forEach((button) => {

    button.addEventListener("click", () => {

        const article = button.closest("article");

        const count = article.querySelector(".likes-count");

        const icon = button.querySelector("i");

        const liked = button.classList.toggle("is-liked");

        icon.classList.toggle("bx-heart", !liked);

        icon.classList.toggle("bxs-heart", liked);

        let total = Number(count.textContent.replace(".", ""));

        total = liked ? total + 1 : total - 1;

        count.textContent = total.toLocaleString("pt-BR");

    });

});


/* SISTEMA DE SALVAR PUBLICAÇÃO */

document.querySelectorAll(".bookmark-button").forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        const saved = button.classList.toggle("is-saved");

        icon.classList.toggle("bx-bookmark", !saved);

        icon.classList.toggle("bxs-bookmark", saved);

    });

});


/* BOTÃO SEGUIR */

document.querySelectorAll("aside button").forEach((button) => {

    if (button.textContent.trim().toLowerCase() === "seguir") {

        button.addEventListener("click", () => {

            const following = button.textContent.trim() === "Seguindo";

            button.textContent = following ? "Seguir" : "Seguindo";

        });

    }

});


/* ADICIONAR STORY */

const addStoryButton = document.querySelector(
    'button[aria-label="Adicionar story"]'
);

if (addStoryButton) {

    addStoryButton.addEventListener("click", () => {

        alert("Aqui você poderá adicionar um novo story.");

    });

}
