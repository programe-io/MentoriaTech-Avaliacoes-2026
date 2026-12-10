
// CURTIR PUBLICAÇÕES
document.querySelectorAll(".post").forEach(post => {

    const likeButton = post.querySelector(".like");
    const likesText = post.querySelector(".likes");

    let curtidas = Number(
        likesText.textContent.replace(/\D/g, "")
    );

    likeButton.addEventListener("click", () => {

        likeButton.classList.toggle("ativo");

        if (likeButton.classList.contains("ativo")) {
            likeButton.textContent = "♥";
            curtidas++;
        } else {
            likeButton.textContent = "♡";
            curtidas--;
        }

        likesText.textContent = curtidas.toLocaleString("pt-BR")
            + " curtidas";
    });

    // SALVAR PUBLICAÇÃO
    const saveButton = post.querySelector(".save");

    saveButton.addEventListener("click", () => {
        saveButton.textContent =
            saveButton.textContent === "🔖" ? "📌" : "🔖";
    });

    // ADICIONAR COMENTÁRIOS
    const input = post.querySelector(".add-comment input");
    const publishButton = post.querySelector(".publish");
    const comments = post.querySelector(".comentarios");

    function adicionarComentario() {

        const texto = input.value.trim();

        if (texto === "") {
            alert("Digite um comentário!");
            return;
        }

        const novoComentario = document.createElement("p");

        const usuario = document.createElement("strong");
        usuario.textContent = "Você: ";

        novoComentario.appendChild(usuario);
        novoComentario.appendChild(
            document.createTextNode(texto)
        );

        comments.appendChild(novoComentario);

        input.value = "";
    }

    publishButton.addEventListener("click", adicionarComentario);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            adicionarComentario();
        }
    });

});

// BOTÃO SEGUIR
document.querySelectorAll(".suggestion button").forEach(botao => {

    botao.addEventListener("click", () => {

        if (botao.textContent === "Seguir") {
            botao.textContent = "Seguindo";
        } else {
            botao.textContent = "Seguir";
        }

    });

});
