
function likePost(button) {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");

    let quantidade = Number(likes.dataset.count || 0);

    if (button.classList.contains("liked")) {
        quantidade--;
        button.classList.remove("liked");
        button.innerHTML = "♡ Curtir";
    } else {
        quantidade++;
        button.classList.add("liked");
        button.innerHTML = "❤️ Curtido";
    }

    likes.dataset.count = quantidade;
    likes.textContent = quantidade + " curtidas";
}

function commentPost(button) {
    const post = button.closest(".post");
    const comments = post.querySelector(".comments");

    const comentario = prompt("Digite seu comentário:");

    if (comentario && comentario.trim() !== "") {
        const novoComentario = document.createElement("p");
        novoComentario.textContent = "Você: " + comentario;
        comments.appendChild(novoComentario);
    }
}

function addPost() {
    const username = document.getElementById("username").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!username || !imageUrl || !caption) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const url = new URL(imageUrl);
        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("URL inválida");
        }
    } catch {
        alert("Digite uma URL de imagem válida!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const user = document.createElement("div");
    user.className = "post-user";

    const profileImage = document.createElement("img");
    profileImage.src = "https://i.pravatar.cc/100?img=12";
    profileImage.alt = "Foto de perfil";

    const name = document.createElement("strong");
    name.textContent = username;

    user.append(profileImage, name);

    const image = document.createElement("img");
    image.className = "post-image";
    image.src = imageUrl;
    image.alt = "Imagem da publicação";

    image.onerror = function() {
        alert("Não foi possível carregar essa imagem.");
        post.remove();
    };

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.textContent = "♡ Curtir";
    likeButton.onclick = function() {
        likePost(this);
    };

    const commentButton = document.createElement("button");
    commentButton.textContent = "💬 Comentar";
    commentButton.onclick = function() {
        commentPost(this);
    };

    actions.append(likeButton, commentButton);

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.textContent = "0 curtidas";
    likes.dataset.count = "0";

    const description = document.createElement("p");
    const bold = document.createElement("strong");
    bold.textContent = username + ": ";
    description.append(bold, document.createTextNode(caption));

    const comments = document.createElement("div");
    comments.className = "comments";

    post.append(user, image, actions, likes, description, comments);

    document.getElementById("posts").prepend(post);

    document.getElementById("username").value = "";
    document.getElementById("imageUrl").value = "";
    document.getElementById("caption").value = "";

    alert("Publicação criada com sucesso!");
}
