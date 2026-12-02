
// SISTEMA DE CURTIDAS
const likes = document.querySelectorAll(".like");

likes.forEach(button => {
    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const likesText = post.querySelector(".likes");

        let quantidade = Number(
            likesText.innerText.split(" ")[0].replace(".", "")
        );

        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.innerHTML = "🤍";
            quantidade--;
        } else {
            button.classList.add("liked");
            button.innerHTML = "❤️";
            quantidade++;
        }

        likesText.innerText =
            quantidade.toLocaleString("pt-BR") + " curtidas";
    });
});

// SISTEMA DE COMENTÁRIOS
const comments = document.querySelectorAll(".comment");

comments.forEach(button => {
    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("p");

            novoComentario.classList.add("description");

            novoComentario.innerHTML =
                "<strong>Você:</strong> " +
                comentario.replace(/</g, "&lt;").replace(/>/g, "&gt;");

            post.appendChild(novoComentario);

            alert("Comentário publicado! ⚽");
        }
    });
});

// COMPARTILHAR PUBLICAÇÕES
const shares = document.querySelectorAll(".share");

shares.forEach(button => {
    button.addEventListener("click", () => {
        alert("Publicação compartilhada! ⚽🔥");
    });
});

// MENSAGEM NO CONSOLE
console.log("Bem-vindo ao InstaBall! ⚽");
console.log("Sua paixão pelo futebol começa aqui!");
