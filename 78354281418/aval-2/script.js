
// CURTIR PUBLICAÇÕES

document.querySelectorAll(".like-button").forEach((botao) => {

    botao.addEventListener("click", () => {

        const post = botao.closest(".post");

        const contador = post.querySelector(".like-count");

        const curtiu = botao.classList.toggle("liked");

        botao.textContent = curtiu ? "♥" : "♡";

        const valorAtual = Number(
            contador.textContent.replace(".", "")
        );

        const novoValor = curtiu
            ? valorAtual + 1
            : valorAtual - 1;

        contador.textContent =
            novoValor.toLocaleString("pt-BR");

    });

});

// TEMA CLARO E ESCURO

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const escuroAtivo =
        document.body.classList.contains("dark");

    themeButton.textContent =
        escuroAtivo ? "☀️ Tema" : "🌙 Tema";

});

// COMENTÁRIOS

document.querySelectorAll(".comment-button").forEach((botao) => {

    botao.addEventListener("click", () => {

        alert("Área de comentários! ❤️");

    });

});

// COMPARTILHAR

document.querySelectorAll(".share-button").forEach((botao) => {

    botao.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Link da página copiado!");

        } catch {

            alert("Copie o endereço pela barra do navegador.");

        }

    });

});

// SALVAR PUBLICAÇÃO

document.querySelectorAll(".save-button").forEach((botao) => {

    botao.addEventListener("click", () => {

        const salvo = botao.classList.toggle("liked");

        botao.textContent = salvo ? "▣" : "♧";

    });

});
