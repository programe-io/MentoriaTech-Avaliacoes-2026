
function publicar() {
    const input = document.getElementById("postInput");
    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const feed = document.getElementById("feed");

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "J";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Jonatas Silva";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora";

    usuario.append(nome, tempo);
    cabecalho.append(avatar, usuario);

    const paragrafo = document.createElement("p");
    paragrafo.className = "post-text";
    paragrafo.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const botaoCurtir = document.createElement("button");
    botaoCurtir.textContent = "Curtir ❤️";
    botaoCurtir.onclick = function() {
        curtir(botaoCurtir);
    };

    const botaoComentar = document.createElement("button");
    botaoComentar.textContent = "Comentar 💬";
    botaoComentar.onclick = function() {
        comentar(botaoComentar);
    };

    acoes.append(botaoCurtir, botaoComentar);

    const comentarios = document.createElement("div");
    comentarios.className = "comments";

    post.append(cabecalho, paragrafo, acoes, comentarios);

    feed.prepend(post);

    input.value = "";
}

function curtir(botao) {
    if (botao.textContent === "Curtir ❤️") {
        botao.textContent = "Curtido ❤️";
    } else {
        botao.textContent = "Curtir ❤️";
    }
}

function comentar(botao) {
    const texto = prompt("Digite seu comentário:");

    if (texto && texto.trim() !== "") {
        const comentarios = botao.parentElement.nextElementSibling;

        const comentario = document.createElement("p");
        comentario.textContent = texto;

        comentarios.appendChild(comentario);
    }
}