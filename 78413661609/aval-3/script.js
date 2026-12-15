
// Função para curtir uma publicação

function curtir(botao) {

    const post = botao.closest("article");

    const contador = post.querySelector(".contador");

    const texto = post.querySelector("[data-likes]");

    let curtidas = Number(contador.textContent);

    if (botao.dataset.curtido === "true") {

        curtidas--;

        botao.dataset.curtido = "false";

        botao.textContent = "❤️";

    } else {

        curtidas++;

        botao.dataset.curtido = "true";

        botao.textContent = "💖";

    }

    contador.textContent = curtidas;

    texto.dataset.likes = curtidas;
}


// Função para comentar

function comentar(botao) {

    const comentario = prompt("Digite seu comentário:");

    if (comentario === null || comentario.trim() === "") {
        return;
    }

    const post = botao.closest("article");

    const novoComentario = document.createElement("p");

    novoComentario.className = "text-sm mt-3 text-gray-700";

    novoComentario.textContent = "Você: " + comentario;

    post.querySelector(".p-4").appendChild(novoComentario);

    alert("Comentário adicionado com sucesso!");

}
