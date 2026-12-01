
// CURTIR PUBLICAÇÃO
function likePost(button) {

    let post = button.closest(".post");
    let count = post.querySelector(".like-count");

    let likes = parseInt(count.innerText);

    if (button.innerText === "♡") {
        button.innerText = "❤️";
        likes++;
    } else {
        button.innerText = "♡";
        likes--;
    }

    count.innerText = likes + " curtidas";
}

// ADICIONAR COMENTÁRIO
function addComment(button) {

    let post = button.closest(".post");
    let input = post.querySelector(".comment-input input");
    let comments = post.querySelector(".comments");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    let comment = document.createElement("p");

    let name = document.createElement("strong");
    name.textContent = "Você: ";

    comment.appendChild(name);
    comment.appendChild(
        document.createTextNode(input.value)
    );

    comments.appendChild(comment);

    input.value = "";
}

// FOCAR NO COMENTÁRIO
function focusComment(button) {

    let post = button.closest(".post");

    post.querySelector(".comment-input input").focus();
}

// COMPARTILHAR
function sharePost() {

    alert("Publicação pronta para compartilhar!");

}

// SEGUIR USUÁRIO
function follow(button) {

    if (button.innerText === "Seguir") {
        button.innerText = "Seguindo";
    } else {
        button.innerText = "Seguir";
    }

}

// CRIAR PUBLICAÇÃO
function createPost() {

    let username = document.getElementById("username").value;
    let imageURL = document.getElementById("imageURL").value;
    let description = document.getElementById("description").value;

    if (!username.trim() || !imageURL.trim() || !description.trim()) {
        alert("Preencha todos os campos!");
        return;
    }

    let url;

    try {
        url = new URL(imageURL);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }

    } catch {
        alert("Digite um link válido!");
        return;
    }

    let post = document.createElement("article");

    post.className = "post";

    // CABEÇALHO
    let header = document.createElement("div");
    header.className = "post-header";

    let profile = document.createElement("img");
    profile.src = "https://i.pravatar.cc/100?img=1";

    let name = document.createElement("strong");
    name.textContent = username;

    header.append(profile, name);

    // IMAGEM
    let photo = document.createElement("img");
    photo.className = "post-image";
    photo.src = url.href;

    // BOTÕES
    let actions = document.createElement("div");
    actions.className = "actions";

    let like = document.createElement("button");
    like.textContent = "♡";
    like.onclick = function() {
        likePost(like);
    };

    let commentButton = document.createElement("button");
    commentButton.textContent = "💬";
    commentButton.onclick = function() {
        focusComment(commentButton);
    };

    let share = document.createElement("button");
    share.textContent = "↗";
    share.onclick = sharePost;

    actions.append(like, commentButton, share);

    // CURTIDAS
    let likes = document.createElement("p");
    likes.className = "like-count";
    likes.textContent = "0 curtidas";

    // LEGENDA
    let caption = document.createElement("p");
    caption.className = "caption";

    let bold = document.createElement("strong");
    bold.textContent = username + " ";

    caption.append(bold, document.createTextNode(description));

    // COMENTÁRIOS
    let comments = document.createElement("div");
    comments.className = "comments";

    let commentArea = document.createElement("div");
    commentArea.className = "comment-input";

    let input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";

    let publish = document.createElement("button");
    publish.textContent = "Publicar";
    publish.onclick = function() {
        addComment(publish);
    };

    commentArea.append(input, publish);

    // MONTAR PUBLICAÇÃO
    post.append(
        header,
        photo,
        actions,
        likes,
        caption,
        comments,
        commentArea
    );

    let feed = document.querySelector(".feed");

    feed.insertBefore(post, document.querySelector(".post"));

    // LIMPAR CAMPOS
    document.getElementById("username").value = "";
    document.getElementById("imageURL").value = "";
    document.getElementById("description").value = "";

    alert("Publicação criada com sucesso!");

}
