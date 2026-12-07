
// SELECIONA TODAS AS PUBLICAÇÕES

document.querySelectorAll(".post").forEach(post => {

    // CURTIR PUBLICAÇÃO

    const botaoCurtir = post.querySelector(".like");
    const textoCurtidas = post.querySelector(".likes");

    let curtidas = Number(textoCurtidas.dataset.count);

    botaoCurtir.addEventListener("click", () => {

        botaoCurtir.classList.toggle("active");

        if (botaoCurtir.classList.contains("active")) {
            botaoCurtir.textContent = "♥";
            curtidas++;
        } else {
            botaoCurtir.textContent = "♡";
            curtidas--;
        }

        textoCurtidas.textContent =
            curtidas.toLocaleString("pt-BR") + " curtidas";

    });

    // SALVAR PUBLICAÇÃO

    const botaoSalvar = post.querySelector(".save");

    botaoSalvar.addEventListener("click", () => {

        botaoSalvar.classList.toggle("active");

        botaoSalvar.textContent =
            botaoSalvar.classList.contains("active")
            ? "🔖"
            : "♧";

    });

    // COMENTÁRIOS

    const input = post.querySelector("input");
    const publicar = post.querySelector(".publish");
    const lista = post.querySelector(".comment-list");

    function adicionarComentario() {

        const texto = input.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("p");
        comentario.className = "comment";

        const usuario = document.createElement("strong");
        usuario.textContent = "Você ";

        comentario.appendChild(usuario);

        comentario.appendChild(
            document.createTextNode(texto)
        );

        lista.appendChild(comentario);

        input.value = "";

    }

    publicar.addEventListener("click", adicionarComentario);

    input.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            adicionarComentario();
        }

    });

    // BOTÃO DE COMENTAR

    const botaoComentar = post.querySelector(".comment-button");

    botaoComentar.addEventListener("click", () => {
        input.focus();
    });

    // COMPARTILHAR PUBLICAÇÃO

    const botaoCompartilhar = post.querySelector(".share");

    botaoCompartilhar.addEventListener("click", async () => {

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "Mini Instagram",
                    text: "Confira esta publicação!",
                    url: window.location.href
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(
                    window.location.href
                );

                alert("Link copiado!");

            } else {

                alert("Compartilhamento não disponível neste navegador.");

            }

        } catch (erro) {

            console.log("Compartilhamento cancelado.");

        }

    });

});
