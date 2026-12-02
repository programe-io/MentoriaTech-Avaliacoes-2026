
const feed = document.getElementById("feed");
const postText = document.getElementById("postText");
const publish = document.getElementById("publish");

// PUBLICAR
publish.addEventListener("click", () => {

    const text = postText.value.trim();

    if (!text) {
        alert("Digite alguma publicação!");
        return;
    }

    const article = document.createElement("article");
    article.className = "post";

    const user = document.createElement("div");
    user.className = "user";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "A";

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = "Administrador";

    const time = document.createElement("small");
    time.textContent = "Agora mesmo";

    info.append(name, time);
    user.append(avatar, info);

    const message = document.createElement("p");
    message.textContent = text;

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
    article.append(user, message, actions, comments);

    feed.prepend(article);
    postText.value = "";
});

// INTERAÇÕES
feed.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    const post = button.closest(".post");

    if (!post) return;

    // CURTIR
    if (button.classList.contains("like")) {

        const counter = button.querySelector("span");
        const liked = button.dataset.liked === "true";

        let total = Number(counter.textContent);

        total = liked ? total - 1 : total + 1;

        counter.textContent = total;
        button.dataset.liked = String(!liked);
    }

    // COMENTAR
    if (button.classList.contains("comment")) {

        const text = prompt("Digite seu comentário:");

        if (text && text.trim()) {

            const p = document.createElement("p");
            p.textContent = "Você: " + text.trim();

            post.querySelector(".comments").appendChild(p);
        }
    }

});
