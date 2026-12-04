
const postInput = document.getElementById("postInput");
const publishButton = document.getElementById("publishButton");
const feed = document.getElementById("feed");

// Criar uma nova publicação
publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const cabecalho = document.createElement("div");
    cabecalho.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "C";

    const usuario = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Cylla";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora";

    usuario.appendChild(nome);
    usuario.appendChild(tempo);

    cabecalho.appendChild(avatar);
    cabecalho.appendChild(usuario);

    const mensagem = document.createElement("p");
    mensagem.className = "post-text";
    mensagem.textContent = texto;

    const acoes = document.createElement("div");
    acoes.className = "post-actions";

    const curtir = document.createElement("button");
    curtir.className = "like-button";
    curtir.textContent = "Curtir (0)";

    const comentar = document.createElement("button");
    comentar.textContent = "Comentar";

    acoes.appendChild(curtir);
    acoes.appendChild(comentar);

    post.appendChild(cabecalho);
    post.appendChild(mensagem);
    post.appendChild(acoes);

    feed.prepend(post);

    postInput.value = "";
});

// Curtir publicações
feed.addEventListener("click", function(event) {

    if (event.target.classList.contains("like-button")) {

        let curtidas = Number(
            event.target.textContent.match(/\d+/)[0]
        );

        curtidas++;

        event.target.textContent = "Curtir (" + curtidas + ")";
    }

    if (event.target.classList.contains("comment-button") ||
        event.target.textContent === "Comentar") {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {
            alert("Comentário enviado: " + comentario);
        }
    }
});
