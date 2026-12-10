
// ✨ CURTIR PUBLICAÇÕES

const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let total = Number(
            likes.dataset.total ||
            likes.textContent.replace(/\D/g, "")
        );

        if (button.classList.contains("liked")) {

            button.classList.remove("liked");
            button.textContent = "♡";
            total--;

        } else {

            button.classList.add("liked");
            button.textContent = "♥";
            total++;

        }

        likes.dataset.total = total;
        likes.textContent =
            total.toLocaleString("pt-BR") + " curtidas";

    });

});


// 💬 PUBLICAR COMENTÁRIOS

const commentButtons =
    document.querySelectorAll(".publish-comment");

commentButtons.forEach(button => {

    button.addEventListener("click", () => {

        const area = button.closest(".comment-area");
        const input = area.querySelector("input");
        const post = button.closest(".post");

        const message = input.value.trim();

        if (message === "") {
            alert("Escreva um comentário mágico! ✨");
            return;
        }

        const comment = document.createElement("p");

        comment.classList.add("new-comment");
        comment.textContent = "🧚 Você: " + message;

        post.querySelector(".post-description")
            .appendChild(comment);

        input.value = "";

    });

});


// 🔍 PESQUISAR ARTISTAS

const searchInput =
    document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const search = searchInput.value.toLowerCase();

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const name = post.dataset.name.toLowerCase();

        if (name.includes(search)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });

});


// ⭐ SALVAR PUBLICAÇÃO

const saveButtons =
    document.querySelectorAll(".save-button");

saveButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (button.classList.contains("saved")) {

            button.classList.remove("saved");
            button.textContent = "🔖";

        } else {

            button.classList.add("saved");
            button.textContent = "⭐";

        }

    });

});


// 💙 BOTÃO SEGUIR

const followButtons =
    document.querySelectorAll(".suggestion button");

followButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (button.textContent === "Seguir") {

            button.textContent = "Seguindo ✓";
            button.style.color = "#ff91d0";

        } else {

            button.textContent = "Seguir";
            button.style.color = "#83baff";

        }

    });

});


// 🌙 MENSAGEM DE BOAS-VINDAS

console.log("✨ Bem-vindo ao MysticGram!");
console.log("🧚 Que seu universo seja cheio de magia!");
