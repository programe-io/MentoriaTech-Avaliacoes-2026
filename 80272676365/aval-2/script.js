// SISTEMA DE CURTIDAS

const botoesCurtir = document.querySelectorAll(".like");

botoesCurtir.forEach(botao => {

    botao.addEventListener("click", () => {

        const post = botao.closest(".post");
        const contador = post.querySelector(".likes");

        let quantidade = Number(
            contador.textContent.replace(/\D/g, "")
        );

        if (botao.classList.contains("liked")) {

            botao.classList.remove("liked");
            botao.textContent = "♡";
            quantidade--;

        } else {

            botao.classList.add("liked");
            botao.textContent = "♥";
            quantidade++;

        }

        contador.textContent =
            quantidade.toLocaleString("pt-BR") + " curtidas";

    });

});

// CURTIR COM DOIS CLIQUES NA FOTO

document.querySelectorAll(".post-image").forEach(imagem => {

    imagem.addEventListener("dblclick", () => {

        const post = imagem.closest(".post");
        const botao = post.querySelector(".like");

        if (!botao.classList.contains("liked")) {
            botao.click();
        }

    });

});

// SALVAR PUBLICAÇÕES

document.querySelectorAll(".save").forEach(botao => {

    botao.addEventListener("click", () => {

        botao.classList.toggle("saved");

        botao.textContent =
            botao.classList.contains("saved") ? "▣" : "♧";

    });

});
  