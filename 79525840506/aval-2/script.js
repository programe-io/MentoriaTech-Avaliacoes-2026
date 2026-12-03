
// FUNÇÃO PARA PUBLICAR MENSAGENS
function publicar() {
    let texto = document.getElementById("texto").value;

    if (texto.trim() === "") {
        alert("Digite uma mensagem antes de publicar!");
        return;
    }

    let feed = document.getElementById("feed");

    let post = document.createElement("div");
    post.className = "post";

    let usuario = document.createElement("h3");
    usuario.textContent = "Você";

    let mensagem = document.createElement("p");
    mensagem.textContent = texto;

    // BOTÃO DE CURTIR
    let botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ Curtir (0)";

    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    // BOTÃO DE EXCLUIR
    let botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.onclick = function() {
        post.remove();
    };

    // ADICIONAR ELEMENTOS
    post.appendChild(usuario);
    post.appendChild(mensagem);
    post.appendChild(botaoCurtir);
    post.appendChild(botaoExcluir);

    feed.prepend(post);

    document.getElementById("texto").value = "";
}

// FUNÇÃO PARA CURTIR
function curtir(botao) {
    let numero = Number(
        botao.textContent.match(/\d+/)[0]
    );

    numero++;

    botao.textContent = "❤️ Curtir (" + numero + ")";
}

// FUNÇÃO PARA COMENTAR
function comentar(post) {
    let comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        let novoComentario = document.createElement("p");

        novoComentario.textContent = "💬 " + comentario;

        post.appendChild(novoComentario);
    }
}
