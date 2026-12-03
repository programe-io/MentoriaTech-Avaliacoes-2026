
function likePost(button) {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");

    let total = Number(likes.dataset.total || 0);

    if (button.dataset.liked === "true") {
        total--;
        button.dataset.liked = "false";
        button.style.opacity = "1";
    } else {
        total++;
        button.dataset.liked = "true";
        button.style.opacity = "0.5";
    }

    likes.dataset.total = total;
    likes.textContent = total + " curtidas";
}

function addComment(button) {
    const post = button.closest(".post");
    const input = post.querySelector(".comment-box input");
    const comments = post.querySelector(".comments");

    const text = input.value.trim();

    if (text === "") {
        alert("Digite um comentário!");
        return;
    }

    const comment = document.createElement("p");
    comment.textContent = "Você: " + text;

    comments.appendChild(comment);
    input.value = "";
}

function focusComment(button) {
    const post = button.closest(".post");
    post.querySelector(".comment-box input").focus();
}

function createPost() {
    const username = document.getElementById("username").value.trim();
    const image = document.getElementById("image").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!username || !image || !caption) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(image);

        if (!["http:", "https:"].includes(url.protocol)) {
            alert("Informe um endereço de imagem válido!");
            return;
        }
    } catch {
        alert("Informe uma URL válida!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const name = document.createElement("strong");
    name.textContent = username;

    const photo = document.createElement("img");
    photo.src = "https://i.pravatar.cc/100?img=12";
    photo.alt = "Foto do perfil";

    header.append(photo, name);

    const postImage = document.createElement("img");
    postImage.className = "post-image";
    postImage.src = image;
    postImage.alt = "Imagem da publicação";

    postImage.onerror = function() {
        alert("Não foi possível carregar essa imagem.");
        post.remove();
    };

    const actions = document.createElement("div");
    actions.className = "actions";

    const like = document.createElement("button");
    like.textContent = "❤️";
    like.onclick = function() {
        likePost(like);
    };

    const commentButton = document.createElement("button");
    commentButton.textContent = "💬";
    commentButton.onclick = function() {
        focusComment(commentButton);
    };

    const share = document.createElement("button");
    share.textContent = "📤";

    actions.append(like, commentButton, share);

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.textContent = "0 curtidas";
    likes.dataset.total = "0";

    const description = document.createElement("p");
    const bold = document.createElement("strong");
    bold.textContent = username;

    description.append(bold, document.createTextNode(" " + caption));

    const comments = document.createElement("div");
    comments.className = "comments";

    const commentBox = document.createElement("div");
    commentBox.className = "comment-box";

    const input = document.createElement("input");
    input.placeholder = "Adicione um comentário...";

    const publish = document.createElement("button");
    publish.textContent = "Publicar";
    publish.onclick = function() {
        addComment(publish);
    };

    commentBox.append(input, publish);

    post.append(
        header,
        postImage,
        actions,
        likes,
        description,
        comments,
        commentBox
    );

    document.getElementById("feed").prepend(post);

    document.getElementById("username").value = "";
    document.getElementById("image").value = "";
    document.getElementById("caption").value = "";
}
