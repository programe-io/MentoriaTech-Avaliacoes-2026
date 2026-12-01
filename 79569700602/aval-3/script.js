// CURTIR PUBLICAÇÕES
function ativarCurtidas(post) {
    const likeBtn = post.querySelector(".like-btn");
    const likeCount = post.querySelector(".like-count");

    let curtidas = parseInt(likeCount.textContent) || 0;

    likeBtn.addEventListener("click", () => {
        if (likeBtn.classList.contains("liked")) {
            likeBtn.classList.remove("liked");
            likeBtn.textContent = "♡";
            curtidas--;
        } else {
            likeBtn.classList.add("liked");
            likeBtn.textContent = "♥";
            curtidas++;
        }

        likeCount.textContent = curtidas + " curtidas";
    });
}

// COMENTAR
function ativarComentarios(post) {
    const input = post.querySelector(".comment-input input");
    const button = post.querySelector(".send-comment");
    const comments = post.querySelector(".comments");

    button.addEventListener("click", () => {
        const texto = input.value.trim();

        if (texto === "") return;

        const comentario = document.createElement("p");
        const usuario = document.createElement("strong");

        usuario.textContent = "voce ";
        comentario.appendChild(usuario);
        comentario.appendChild(document.createTextNode(texto));

        comments.appendChild(comentario);

        input.value = "";
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            button.click();
        }
    });
}

// ATIVAR FUNÇÕES DOS POSTS
function ativarPost(post) {
    ativarCurtidas(post);
    ativarComentarios(post);
}

document.querySelectorAll(".post").forEach(ativarPost);

// CRIAR PUBLICAÇÃO
const publishButton = document.getElementById("publish-post");
const postText = document.getElementById("post-text");
const postImageUrl = document.getElementById("post-image-url");
const feed = document.getElementById("feed");

publishButton.addEventListener("click", () => {
    const texto = postText.value.trim();
    const imagem = postImageUrl.value.trim();

    if (texto === "" && imagem === "") {
        alert("Digite algo ou coloque uma imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    // CABEÇALHO
    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/150?img=12";

    const nome = document.createElement("strong");
    nome.textContent = "voce";

    header.appendChild(avatar);
    header.appendChild(nome);

    post.appendChild(header);

    // IMAGEM
    if (imagem !== "") {
        const img = document.createElement("img");
        img.className = "post-image";
        img.src = imagem;
        img.alt = "Imagem da publicação";

        post.appendChild(img);
    }

    // AÇÕES
    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeBtn = document.createElement("button");
    likeBtn.className = "like-btn";
    likeBtn.textContent = "♡";

    const commentBtn = document.createElement("button");
    commentBtn.textContent = "💬";

    const shareBtn = document.createElement("button");
    shareBtn.textContent = "➤";

    actions.append(likeBtn, commentBtn, shareBtn);
    post.appendChild(actions);

    // CURTIDAS
    const likes = document.createElement("div");
    likes.className = "likes";

    const count = document.createElement("strong");
    count.className = "like-count";
    count.textContent = "0 curtidas";

    likes.appendChild(count);
    post.appendChild(likes);

    // LEGENDA
    if (texto !== "") {
        const caption = document.createElement("p");
        caption.className = "caption";

        const username = document.createElement("strong");
        username.textContent = "voce ";

        caption.appendChild(username);
        caption.appendChild(document.createTextNode(texto));

        post.appendChild(caption);
    }

    // COMENTÁRIOS
    const comments = document.createElement("div");
    comments.className = "comments";
    post.appendChild(comments);

    // CAMPO DE COMENTÁRIO
    const commentInput = document.createElement("div");
    commentInput.className = "comment-input";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Adicione um comentário...";

    const button = document.createElement("button");
    button.className = "send-comment";
    button.textContent = "Publicar";

    commentInput.append(input, button);
    post.appendChild(commentInput);

    // ADICIONAR AO FEED
    feed.prepend(post);

    ativarPost(post);

    postText.value = "";
    postImageUrl.value = "";
});