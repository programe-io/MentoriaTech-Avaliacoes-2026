
// ❤️ SISTEMA DE CURTIDAS
function like(button) {
    const post = button.closest(".post");
    const count = post.querySelector(".count");

    let likes = Number(post.dataset.likes || 0);

    if (button.classList.contains("active")) {
        likes--;
        button.classList.remove("active");
        button.innerText = "♡";
    } else {
        likes++;
        button.classList.add("active");
        button.innerText = "♥";
    }

    post.dataset.likes = likes;
    count.innerText = likes + " curtidas";
}

// 💬 SISTEMA DE COMENTÁRIOS
function comment(button) {
    const post = button.closest(".post");
    const input = post.querySelector(".comment-input input");
    const comments = post.querySelector(".comments");

    if (input.value.trim() === "") {
        alert("Digite um comentário!");
        return;
    }

    const p = document.createElement("p");
    const name = document.createElement("strong");

    name.innerText = "Você: ";

    p.appendChild(name);
    p.appendChild(document.createTextNode(input.value));

    comments.appendChild(p);

    input.value = "";
}

// 🔎 ABRIR CAMPO DE COMENTÁRIO
function focusComment(button) {
    button.closest(".post")
        .querySelector(".comment-input input").focus();
}

// ➕ CRIAR PUBLICAÇÃO
function addPost() {
    const photo = document
        .getElementById("photo").value.trim();

    const caption = document
        .getElementById("caption").value.trim();

    if (!photo) {
        alert("Coloque o link de uma imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";
    header.innerHTML = "<strong>seu_perfil</strong>";

    const image = document.createElement("img");
    image.className = "post-image";
    image.src = photo;
    image.alt = "Publicação";

    const actions = document.createElement("div");
    actions.className = "actions";

    actions.innerHTML = `
        <span class="heart" onclick="like(this)">♡</span>
        <span onclick="focusComment(this)">💬</span>
        <span>➤</span>
    `;

    const description = document.createElement("div");
    description.className = "description";

    const count = document.createElement("strong");
    count.className = "count";
    count.innerText = "0 curtidas";

    const text = document.createElement("p");
    text.innerHTML = "<strong>seu_perfil</strong> ";

    text.appendChild(
        document.createTextNode(caption)
    );

    description.append(count, text);

    const comments = document.createElement("div");
    comments.className = "comments";

    const inputArea = document.createElement("div");
    inputArea.className = "comment-input";

    inputArea.innerHTML = `
        <input placeholder="Adicione um comentário...">
        <button onclick="comment(this)">Publicar</button>
    `;

    post.append(
        header,
        image,
        actions,
        description,
        comments,
        inputArea
    );

    document.getElementById("feed")
        .prepend(post);

    document.getElementById("photo").value = "";
    document.getElementById("caption").value = "";
    
    alert("Publicação criada com sucesso!");
}
