
// SELECIONANDO OS ELEMENTOS
const postInput = document.getElementById("postInput");
const publishButton = document.getElementById("publishButton");
const feed = document.getElementById("feed");

// CRIAR NOVA PUBLICAÇÃO
publishButton.addEventListener("click", function() {

    const texto = postInput.value.trim();

    if (texto === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    // CRIANDO O ARTICLE
    const post = document.createElement("article");
    post.classList.add("post");

    // CRIANDO O CABEÇALHO
    const header = document.createElement("div");
    header.classList.add("post-header");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.textContent = "J";

    const userInfo = document.createElement("div");
    userInfo.classList.add("user-info");

    const nome = document.createElement("strong");
    nome.textContent = "João Silva";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora mesmo";

    userInfo.append(nome, tempo);
    header.append(avatar, userInfo);

    // CRIANDO O TEXTO
    const textoPost = document.createElement("p");
    textoPost.classList.add("post-text");
    textoPost.textContent = texto;

    // CRIANDO OS BOTÕES
    const actions = document.createElement("div");
    actions.classList.add("post-actions");

    const likeButton = document.createElement("button");
    likeButton.classList.add("like-button");
    likeButton.textContent = "Curtir ❤️";

    const commentButton = document.createElement("button");
    commentButton.classList.add("comment-button");
    commentButton.textContent = "Comentar 💬";

    actions.append(likeButton, commentButton);

    // ÁREA DE COMENTÁRIOS
    const comments = document.createElement("div");
    comments.classList.add("comments");

    // MONTANDO A PUBLICAÇÃO
    post.append(header, textoPost, actions, comments);

    // ADICIONANDO AO INÍCIO DO FEED
    feed.prepend(post);

    // LIMPANDO O CAMPO
    postInput.value = "";

});

// CURTIR E COMENTAR
feed.addEventListener("click", function(event) {

    const post = event.target.closest(".post");

    if (!post) return;

    // CURTIR
    if (event.target.classList.contains("like-button")) {

        const button = event.target;

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.textContent = "Curtido ❤️";
        } else {
            button.textContent = "Curtir ❤️";
        }

    }

    // COMENTAR
    if (event.target.classList.contains("comment-button")) {

        const comentario = prompt("Digite seu comentário:");

        if (comentario && comentario.trim() !== "") {

            const comments = post.querySelector(".comments");

            const novoComentario = document.createElement("div");
            novoComentario.classList.add("comment");

            novoComentario.textContent = "Você: " + comentario.trim();

            comments.appendChild(novoComentario);

        }

    }

});
