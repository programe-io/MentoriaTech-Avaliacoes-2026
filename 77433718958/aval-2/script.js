
const input = document.getElementById("postInput");
const publish = document.getElementById("publishButton");
const feed = document.getElementById("feed");

// PUBLICAR
publish.addEventListener("click", () => {

    const texto = input.value.trim();

    if (!texto) {
        alert("Digite uma publicação!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const user = document.createElement("div");
    user.className = "user";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "A";

    const info = document.createElement("div");
    const nome = document.createElement("strong");
    nome.textContent = "Administrador";

    const tempo = document.createElement("span");
    tempo.textContent = "Agora mesmo";

    info.append(nome, tempo);
    user.append(avatar, info);

    const mensagem = document.createElement("p");
    mensagem.textContent = texto;

    const actions = document.createElement("div");
    actions.className = "actions";

    const like = document.createElement("button");
    like.className = "like";
    like.innerHTML = '❤️ Curtir <span>0</span>';

    const comment = document.createElement("button");
    comment.className = "comment";
    comment.textContent = "💬 Comentar";

    const comments = document.createElement("div");
    comments.className = "comments";

    actions.append(like, comment);
    post.append(user, mensagem, actions, comments);

    feed.prepend(post);
    input.value = "";
});

// AÇÕES DO FEED
feed.addEventListener("click", (event) => {

    const button = event.target.closest("button");
    if (!button) return;

    const post = button.closest(".post");

    if (button.classList.contains("like")) {
        const counter = button.querySelector("span");
        const liked = button.dataset.liked === "true";

        const total = Number(counter.textContent);
        counter.textContent = liked ? total - 1 : total + 1;

        button.dataset.liked = String(!liked);
        button.style.background = liked ? "#2563eb" : "#dc2626";
    }

    if (button.classList.contains("comment")) {
        const texto = prompt("Digite seu comentário:");

        if (texto && texto.trim()) {
            const comentario = document.createElement("p");
            comentario.textContent = "Você: " + texto.trim();

            post.querySelector(".comments").appendChild(comentario);
        }
    }
});
