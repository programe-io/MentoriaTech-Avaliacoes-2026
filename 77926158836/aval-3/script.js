
// SELECIONAR OS ELEMENTOS
const publicacoes = document.querySelectorAll(".post");

// SISTEMA DE CURTIDAS
publicacoes.forEach((post) => {

    const botaoCurtir = post.querySelector(".post-actions button");
    const legenda = post.querySelector(".post-actions");

    let curtido = false;

    botaoCurtir.addEventListener("click", () => {

        curtido = !curtido;

        if (curtido) {
            botaoCurtir.textContent = "❤️";
        } else {
            botaoCurtir.textContent = "🤍";
        }

    });

});

// SISTEMA DE COMENTÁRIOS
publicacoes.forEach((post) => {

    const botoes = post.querySelectorAll(".post-actions button");
    const botaoComentar = botoes[1];

    botaoComentar.addEventListener("click", () => {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const novoComentario = document.createElement("p");

            novoComentario.innerHTML =
                "<strong>Você:</strong> " + comentario;

            post.appendChild(novoComentario);

        }

    });

});

// SISTEMA DE STORIES
const stories = document.querySelectorAll(".story");

stories.forEach((story) => {

    story.addEventListener("click", () => {

        const nome = story.querySelector("p").textContent;

        alert("Você está visualizando o story de " + nome);

    });

});

// SISTEMA DE COMPARTILHAMENTO
publicacoes.forEach((post) => {

    const botoes = post.querySelectorAll(".post-actions button");
    const botaoCompartilhar = botoes[2];

    botaoCompartilhar.addEventListener("click", () => {

        alert("Publicação compartilhada!");

    });

});

// MENSAGEM DE INICIALIZAÇÃO
window.addEventListener("load", () => {

    console.log("Instagram carregado com sucesso!");

});
