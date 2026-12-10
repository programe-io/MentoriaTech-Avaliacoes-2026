
// ELEMENTOS PRINCIPAIS
const feed = document.getElementById("feed");
const postInput = document.getElementById("postInput");
const publishButton = document.getElementById("publishButton");
const searchInput = document.getElementById("searchInput");


// PUBLICAR POSTAGEM
publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const postagem = document.createElement("article");
    postagem.className = "post card";

    // Cabeçalho
    const header = document.createElement("div");
    header.className = "post-header";

    const profile = document.createElement("div");
    profile.className = "profile-line";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "M";

    const info = document.createElement("div");

    const nome = document.createElement("strong");
    nome.textContent = "Maria";

    const tempo = document.createElement("p");
    tempo.className = "time";
    tempo.textContent = "Agora mesmo";

    info.append(nome, tempo);
    profile.append(avatar, info);
    header.append(profile);

    // Texto
    const textoPost = document.createElement("p");
    textoPost.className = "post-text";
    textoPost.textContent = texto;

    // Ações
    const actions = document.createElement("div");
    actions.className = "post-actions";

    const like = document.createElement("button");
    like.className = "like-button";
    like.innerHTML = '♡ Curtir <span>0</span>';

    const comment = document.createElement("button");
    comment.className = "comment-button";
    comment.textContent = "💬 Comentar";

    const share = document.createElement("button");
    share.className = "share-button";
    share.textContent = "↗ Compartilhar";

    actions.append(like, comment, share);

    // Área de comentários
    const comments = document.createElement("div");
    comments.className = "comments";

    const commentList = document.createElement("div");
    commentList.className = "comment-list";

    const form = document.createElement("div");
    form.className = "comment-form";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Escreva um comentário...";

    const send = document.createElement("button");
    send.className = "send-comment";
    send.textContent = "Enviar";

    form.append(input, send);
    comments.append(commentList, form);

    postagem.append(header, textoPost, actions, comments);

    feed.prepend(postagem);

    postInput.value = "";

    alert("Publicação realizada!");

});


// INTERAÇÕES DO FEED
feed.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;


    // CURTIR
    if (button.classList.contains("like-button")) {

        const contador = button.querySelector("span");

        let quantidade = Number(contador.textContent);

        if (button.classList.contains("liked")) {

            quantidade--;
            button.classList.remove("liked");
            button.firstChild.textContent = "♡ Curtir ";

        } else {

            quantidade++;
            button.classList.add("liked");
            button.firstChild.textContent = "♥ Curtido ";

        }

        contador.textContent = quantidade;
    }


    // ABRIR COMENTÁRIOS
    if (button.classList.contains("comment-button")) {

        const postagem = button.closest(".post");

        const comentarios = postagem.querySelector(".comments");

        comentarios.classList.toggle("active");
    }


    // ENVIAR COMENTÁRIO
    if (button.classList.contains("send-comment")) {

        const postagem = button.closest(".post");

        const campo = postagem.querySelector(".comment-form input");

        const lista = postagem.querySelector(".comment-list");

        const mensagem = campo.value.trim();

        if (mensagem === "") {
            alert("Digite um comentário!");
            return;
        }

        const novoComentario = document.createElement("div");
        novoComentario.className = "comment";

        const nome = document.createElement("strong");
        nome.textContent = "Maria: ";

        const texto = document.createElement("span");
        texto.textContent = mensagem;

        novoComentario.append(nome, texto);

        lista.appendChild(novoComentario);

        campo.value = "";
    }


    // SEGUIR USUÁRIO
    if (button.classList.contains("follow-button")) {

        if (button.textContent === "Seguir") {

            button.textContent = "Seguindo";

        } else {

            button.textContent = "Seguir";

        }
    }


    // COMPARTILHAR
    if (button.classList.contains("share-button")) {

        const postagem = button.closest(".post");

        const texto = postagem.querySelector(".post-text");

        if (navigator.clipboard) {

            navigator.clipboard.writeText(texto.textContent)
                .then(() => alert("Texto copiado para compartilhar!"))
                .catch(() => alert("Não foi possível copiar o texto."));

        } else {

            alert("Compartilhamento não disponível neste navegador.");

        }
    }

});


// PESQUISAR PUBLICAÇÕES
searchInput.addEventListener("input", function() {

    const pesquisa = searchInput.value.toLowerCase();

    const postagens = document.querySelectorAll(".post");

    postagens.forEach(function(postagem) {

        const texto = postagem.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {

            postagem.style.display = "block";

        } else {

            postagem.style.display = "none";

        }

    });

});


// MENU MOBILE
const mobileLinks = document.querySelectorAll(".mobile-nav a");

mobileLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        mobileLinks.forEach(function(item) {
            item.style.opacity = "0.5";
        });

        link.style.opacity = "1";

    });

});

