function addPost() {
    const postText = document.getElementById("postText");
    const feed = document.getElementById("feed");

    const text = postText.value.trim();

    if (text === "") {
        alert("Digite alguma coisa antes de publicar!");
        return;
    }

    const post = document.createElement("div");
    post.classList.add("post");

    post.innerHTML = `
        <h3>Usuário</h3>
        <p>${escapeHTML(text)}</p>
        <button onclick="likePost(this)">Curtir</button>
        <span> 0 curtidas</span>
    `;

    feed.prepend(post);

    postText.value = "";
}

function likePost(button) {
    const likes = button.nextElementSibling;
    let total = Number(likes.textContent.split(" ")[0]);

    total++;

    likes.textContent = total + " curtidas";
}

function escapeHTML(text) {
    const element = document.createElement("div");
    element.textContent = text;
    return element.innerHTML;
}