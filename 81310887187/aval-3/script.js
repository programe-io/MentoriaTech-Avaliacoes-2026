
// Sistema de curtidas
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(botao => {
    botao.addEventListener("click", () => {

        const post = botao.closest(".post");
        const likes = post.querySelector(".likes");

        let quantidade = parseInt(
            likes.textContent.match(/\d+/)[0]
        );

        if (botao.classList.contains("ativo")) {
            quantidade--;
            botao.classList.remove("ativo");
            botao.textContent = "♡";
        } else {
            quantidade++;
            botao.classList.add("ativo");
            botao.textContent = "♥";
        }

        likes.textContent = quantidade + " curtidas";
    });
});

// Sistema de comentários
const botoesPublicar = document.querySelectorAll(".publicar");

botoesPublicar.forEach(botao => {
    botao.addEventListener("click", () => {

        const post = botao.closest(".post");
        const input = post.querySelector("input");
        const comentarios = post.querySelector(".comentarios");

        const texto = input.value.trim();

        if (texto !== "") {
            const novoComentario = document.createElement("p");

            const usuario = document.createElement("strong");
            usuario.textContent = "Você: ";

            novoComentario.appendChild(usuario);
            novoComentario.appendChild(
                document.createTextNode(texto)
            );

            comentarios.appendChild(novoComentario);

            input.value = "";
        }
    });
});

// Enter para publicar comentário
document.querySelectorAll(".campo-comentario input")
.forEach(input => {
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            input.parentElement.querySelector(".publicar").click();
        }
    });
});
