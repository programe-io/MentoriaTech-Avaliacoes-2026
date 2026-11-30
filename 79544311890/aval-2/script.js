
let contador = 0;

function publicarPost() {
    const campo = document.getElementById("textoPost");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Escreva alguma coisa antes de publicar!");
        return;
    }

    contador++;

    const feed = document.getElementById("feed");

    const post = document.createElement("div");
    post.className = "post";

    const titulo = document.createElement("h3");
    titulo.textContent = "Usuário";

    const conteudo = document.createElement("p");
    conteudo.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    let curtidas = 0;

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "❤️ Curtir (0)";

    botaoCurtir.addEventListener("click", function() {
        curtidas++;
        botaoCurtir.textContent = `❤️ Curtir (${curtidas})`;
    });

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "💬 Comentar";

    const campoComentario = document.createElement("input");
    campoComentario.className = "comentario-input";
    campoComentario.placeholder = "Escreva um comentário...";

    const listaComentarios = document.createElement("div");

    botaoComentar.addEventListener("click", function() {
        const textoComentario = campoComentario.value.trim();

        if (textoComentario === "") {
            alert("Digite um comentário!");
            return;
        }

        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.textContent = textoComentario;

        listaComentarios.appendChild(comentario);
        campoComentario.value = "";
    });

    acoes.appendChild(botaoCurtir);
    acoes.appendChild(botaoComentar);

    post.appendChild(titulo);
    post.appendChild(conteudo);
    post.appendChild(acoes);
    post.appendChild(campoComentario);
    post.appendChild(listaComentarios);

    feed.insertBefore(post, feed.children[1] || null);

    campo.value = "";
}
