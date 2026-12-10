
// CURTIR PUBLICAÇÕES

document.querySelectorAll(".like-btn").forEach(button => {

    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let total = parseInt(likes.textContent.replace(".", ""));

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            total++;
        } else {
            total--;
        }

        likes.textContent = total.toLocaleString("pt-BR");

    });

});


// SALVAR PUBLICAÇÕES

document.querySelectorAll(".save-btn").forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("saved");

        const icon = button.querySelector("i");

        if (button.classList.contains("saved")) {
            icon.classList.replace("bx-bookmark", "bxs-bookmark");
        } else {
            icon.classList.replace("bxs-bookmark", "bx-bookmark");
        }

    });

});


// SEGUIR USUÁRIOS

document.querySelectorAll(".follow-btn").forEach(button => {

    button.addEventListener("click", () => {

        if (button.classList.contains("following")) {

            button.textContent = "Seguir";
            button.classList.remove("following");

        } else {

            button.textContent = "Seguindo";
            button.classList.add("following");

        }

    });

});


// PUBLICAR COMENTÁRIOS

document.querySelectorAll(".comment-form").forEach(form => {

    form.addEventListener("submit", event => {

        event.preventDefault();

        const input = form.querySelector("input");
        const comentario = input.value.trim();

        if (comentario === "") {
            alert("Digite um comentário!");
            return;
        }

        const novoComentario = document.createElement("p");

        novoComentario.className = "text-sm mt-2";

        novoComentario.innerHTML = `
            <strong>frojo_dev</strong>
            ${escapeHTML(comentario)}
        `;

        form.before(novoComentario);

        input.value = "";

    });

});


// PROTEÇÃO DO TEXTO DOS COMENTÁRIOS

function escapeHTML(text) {

    const element = document.createElement("span");

    element.textContent = text;

    return element.innerHTML;

}


// PESQUISA

const search = document.querySelector("#search");

if (search) {

    search.addEventListener("input", () => {

        const termo = search.value.toLowerCase();

        document.querySelectorAll(".post").forEach(post => {

            const conteudo = post.textContent.toLowerCase();

            post.style.display = conteudo.includes(termo)
                ? "block"
                : "none";

        });

    });

}


// BOTÃO MENU MOBILE

const mobileMenu = document.querySelector("#mobileMenu");

if (mobileMenu) {

    mobileMenu.addEventListener("click", () => {

        alert("Menu de navegação do Instagram Clone!");

    });

}


// COMPARTILHAR PUBLICAÇÃO

document.querySelectorAll(".share-btn").forEach(button => {

    button.addEventListener("click", async () => {

        const url = window.location.href;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "Instagram Clone",
                    text: "Confira esta publicação!",
                    url: url
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(url);

                alert("Link copiado!");

            } else {

                alert("Compartilhamento não disponível neste navegador.");

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Não foi possível compartilhar.");
            }

        }

    });

});
