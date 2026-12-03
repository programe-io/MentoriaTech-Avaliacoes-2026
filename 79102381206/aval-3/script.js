
// ELEMENTOS PRINCIPAIS
const postForm = document.getElementById("postForm");
const postText = document.getElementById("postText");
const imageUrl = document.getElementById("imageUrl");
const feed = document.getElementById("feed");

// CRIAR NOVA PUBLICAÇÃO
postForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = postText.value.trim();
    const imagem = imageUrl.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // CRIAR ARTICLE
    const post = document.createElement("article");
    post.className = "post";

    // CABEÇALHO
    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "U";

    const userInfo = document.createElement("div");
    userInfo.className = "user-info";

    const nome = document.createElement("strong");
    nome.textContent = "Usuário";

    const horario = document.createElement("span");
    horario.textContent = "Agora mesmo";

    userInfo.append(nome, horario);
    header.append(avatar, userInfo);

    // TEXTO
    const conteudo = document.createElement("div");
    conteudo.className = "post-text";

    const paragrafo = document.createElement("p");
    paragrafo.textContent = texto;

    conteudo.appendChild(paragrafo);

    post.append(header, conteudo);

    // IMAGEM OPCIONAL
    if (imagem !== "") {

        const foto = document.createElement("img");

        foto.className = "post-image";
        foto.src = imagem;
        foto.alt = "Imagem da publicação";
        foto.loading = "lazy";

        foto.addEventListener("error", function() {
            foto.remove();
        });

        post.appendChild(foto);
    }

    // BOTÕES
    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.innerHTML = '♡ Curtir <span class="like-count">0</span>';

    const commentButton = document.createElement("button");
    commentButton.className = "comment-toggle";
    commentButton.textContent = "💬 Comentar";

    actions.append(likeButton, commentButton);

    // ÁREA DE COMENTÁRIOS
    const comments = document.createElement("div");
    comments.className = "comments";

    const commentList = document.createElement("div");
    commentList.className = "comment-list";

    const commentForm = document.createElement("form");
    commentForm.className = "comment-form";

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.placeholder = "Escreva um comentário...";
    commentInput.required = true;

    const sendButton = document.createElement("button");
    sendButton.type = "submit";
    sendButton.textContent = "Enviar";

    commentForm.append(commentInput, sendButton);

    comments.append(commentList, commentForm);

    post.append(actions, comments);

    // ADICIONAR AO FEED
    feed.insertBefore(post, feed.children[1]);

    // LIMPAR FORMULÁRIO
    postText.value = "";
    imageUrl.value = "";

    alert("Publicação realizada com sucesso!");

});

// INTERAÇÕES DO FEED
feed.addEventListener("click", function(event) {

    // CURTIR PUBLICAÇÃO
    const likeButton = event.target.closest(".like-button");

    if (likeButton) {

        const contador = likeButton.querySelector(".like-count");

        let quantidade = Number(contador.textContent);

        if (likeButton.classList.contains("liked")) {

            quantidade--;

            likeButton.classList.remove("liked");
            likeButton.innerHTML =
                '♡ Curtir <span class="like-count">' +
                quantidade + '</span>';

        } else {

            quantidade++;

            likeButton.classList.add("liked");
            likeButton.innerHTML =
                '♥ Curtir <span class="like-count">' +
                quantidade + '</span>';
        }
    }

    // ABRIR OU FECHAR COMENTÁRIOS
    const commentButton = event.target.closest(".comment-toggle");

    if (commentButton) {

        const post = commentButton.closest(".post");
        const comments = post.querySelector(".comments");

        comments.classList.toggle("open");

    }

});

// ENVIAR COMENTÁRIOS
feed.addEventListener("submit", function(event) {

    if (!event.target.matches(".comment-form")) {
        return;
    }

    event.preventDefault();

    const formulario = event.target;
    const campo = formulario.querySelector("input");

    const texto = campo.value.trim();

    if (texto === "") {
        return;
    }

    const post = formulario.closest(".post");
    const lista = post.querySelector(".comment-list");

    const comentario = document.createElement("div");
    comentario.className = "comment";

    comentario.textContent = "Você: " + texto;

    lista.appendChild(comentario);

    campo.value = "";

});

// MENSAGEM INICIAL
console.log("Mini Feed Social carregado com sucesso!");
