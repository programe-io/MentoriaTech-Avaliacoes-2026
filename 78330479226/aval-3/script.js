
// CURTIR E DESCURTIR PUBLICAÇÃO
function toggleLike(button) {
    const post = button.closest(".post");
    const likesText = post.querySelector(".likes");

    let likes = Number(
        likesText.textContent.replace(/\D/g, "")
    );

    const liked = button.classList.toggle("liked");

    if (liked) {
        likes++;
        button.textContent = "♥";
    } else {
        likes--;
        button.textContent = "♡";
    }

    likesText.textContent = likes + " curtidas";
}

// FOCAR NO CAMPO DE COMENTÁRIO
function focusComment(button) {
    const post = button.closest(".post");
    const input = post.querySelector(".comment-form input");

    input.focus();
}

// ADICIONAR COMENTÁRIO
function addComment(button) {
    const post = button.closest(".post");
    const input = post.querySelector(".comment-form input");
    const comments = post.querySelector(".comments");

    const text = input.value.trim();

    if (text === "") {
        alert("Digite um comentário!");
        return;
    }

    const comment = document.createElement("p");
    comment.className = "comment";

    const username = document.createElement("strong");
    username.textContent = "meu_perfil ";

    const message = document.createElement("span");
    message.textContent = text;

    comment.append(username, message);
    comments.appendChild(comment);

    input.value = "";
}

// CRIAR NOVA PUBLICAÇÃO
function createPost() {
    const textInput = document.getElementById("postText");
    const imageInput = document.getElementById("postImage");

    const text = textInput.value.trim();
    const imageUrl = imageInput.value.trim();

    if (!text && !imageUrl) {
        alert("Escreva uma legenda ou adicione uma imagem!");
        return;
    }

    // Criar publicação
    const post = document.createElement("article");
    post.className = "post";

    // Cabeçalho
    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";
    avatar.alt = "Meu perfil";

    const username = document.createElement("strong");
    username.textContent = "meu_perfil";

    const options = document.createElement("span");
    options.textContent = "•••";

    header.append(avatar, username, options);
    post.appendChild(header);

    // Imagem
    if (imageUrl) {
        const image = document.createElement("img");

        image.className = "post-photo";
        image.src = imageUrl;
        image.alt = "Imagem da publicação";

        image.onerror = function() {
            this.remove();
        };

        post.appendChild(image);
    }

    // Botões de interação
    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.textContent = "♡";
    likeButton.onclick = function() {
        toggleLike(this);
    };

    const commentButton = document.createElement("button");
    commentButton.textContent = "💬";
    commentButton.onclick = function() {
        focusComment(this);
    };

    const shareButton = document.createElement("button");
    shareButton.textContent = "➤";

    const saveButton = document.createElement("button");
    saveButton.className = "save-button";
    saveButton.textContent = "♧";

    actions.append(
        likeButton,
        commentButton,
        shareButton,
        saveButton
    );

    post.appendChild(actions);

    // Curtidas
    const likes = document.createElement("p");
    likes.className = "likes";
    likes.textContent = "0 curtidas";

    post.appendChild(likes);

    // Legenda
    if (text) {
        const caption = document.createElement("p");
        caption.className = "caption";

        const name = document.createElement("strong");
        name.textContent = "meu_perfil ";

        const description = document.createElement("span");
        description.textContent = text;

        caption.append(name, description);
        post.appendChild(caption);
    }

    // Área de comentários
    const comments = document.createElement("div");
    comments.className = "comments";

    post.appendChild(comments);

    // Formulário de comentário
    const commentForm = document.createElement("div");
    commentForm.className = "comment-form";

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.placeholder = "Adicione um comentário...";

    const publishComment = document.createElement("button");
    publishComment.textContent = "Publicar";
    publishComment.onclick = function() {
        addComment(this);
    };

    commentInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            addComment(publishComment);
        }
    });

    commentForm.append(commentInput, publishComment);
    post.appendChild(commentForm);

    // Adicionar no início do feed
    const feed = document.querySelector(".feed");
    feed.prepend(post);

    // Limpar campos
    textInput.value = "";
    imageInput.value = "";

    alert("Publicação criada com sucesso!");

    // Voltar ao feed
    post.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// SALVAR PUBLICAÇÃO
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("save-button")) {
        const button = event.target;

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {
            button.textContent = "🔖";
        } else {
            button.textContent = "♧";
        }
    }
});

// SEGUIR PERFIS
document.querySelectorAll(".suggestion button").forEach(button => {
    button.addEventListener("click", function() {
        if (this.textContent === "Seguir") {
            this.textContent = "Seguindo";
            this.style.color = "#888";
        } else {
            this.textContent = "Seguir";
            this.style.color = "#0095f6";
        }
    });
});
