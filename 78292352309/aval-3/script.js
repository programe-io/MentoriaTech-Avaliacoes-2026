
const modal = document.getElementById("modal");

// ABRIR MODAL

document.getElementById("createButton").onclick = (e) => {
    e.preventDefault();
    modal.style.display = "flex";
};

// FECHAR MODAL

document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
};

modal.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
};

// SISTEMA DE CURTIDAS

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("like")) {

        const button = e.target;
        const post = button.closest(".post");
        const likes = post.querySelector(".likes");

        let total = Number(likes.dataset.total || 120);

        if (button.classList.toggle("active")) {
            total++;
            button.textContent = "♥";
        } else {
            total--;
            button.textContent = "♡";
        }

        likes.dataset.total = total;
        likes.textContent = total + " curtidas";
    }

});

// SALVAR PUBLICAÇÃO

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("save")) {
        e.target.classList.toggle("active");
        e.target.textContent =
            e.target.classList.contains("active") ? "▣" : "♧";
    }

});

// COMENTÁRIOS

document.addEventListener("keydown", (e) => {

    if (
        e.target.classList.contains("comment-input") &&
        e.key === "Enter"
    ) {

        const input = e.target;
        const text = input.value.trim();

        if (!text) return;

        const post = input.closest(".post");
        const comments = post.querySelector(".comments");

        const comment = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = "joaosilva ";

        comment.appendChild(strong);
        comment.appendChild(document.createTextNode(text));

        comments.appendChild(comment);

        input.value = "";
    }

});

// CRIAR PUBLICAÇÃO

document.getElementById("publish").onclick = () => {

    const username =
        document.getElementById("username").value.trim() || "joaosilva";

    const caption =
        document.getElementById("caption").value.trim();

    const imageUrl =
        document.getElementById("imageUrl").value.trim();

    if (!caption && !imageUrl) {
        alert("Adicione uma legenda ou uma imagem!");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";

    const userInfo = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = username;

    const time = document.createElement("small");
    time.textContent = "Agora";

    userInfo.append(name, time);
    header.append(avatar, userInfo);

    const photo = document.createElement("img");

    photo.className = "post-photo";

    if (imageUrl) {
        photo.src = imageUrl;
        photo.alt = "Imagem da publicação";
        photo.onerror = () => {
            photo.remove();
            alert("Não foi possível carregar essa imagem.");
        };
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    actions.innerHTML = `
        <div>
            <button class="like">♡</button>
            <button class="comment-btn">💬</button>
            <button>➤</button>
        </div>
        <button class="save">♧</button>
    `;

    const info = document.createElement("div");
    info.className = "post-info";

    const likes = document.createElement("strong");
    likes.className = "likes";
    likes.dataset.total = "0";
    likes.textContent = "0 curtidas";

    const description = document.createElement("p");

    const user = document.createElement("strong");
    user.textContent = username + " ";

    description.append(user);
    description.append(document.createTextNode(caption));

    const showComments = document.createElement("button");
    showComments.className = "show-comments";
    showComments.textContent = "Ver comentários";

    const comments = document.createElement("div");
    comments.className = "comments";

    const input = document.createElement("input");
    input.className = "comment-input";
    input.placeholder = "Adicione um comentário...";

    info.append(likes, description, showComments, comments, input);

    post.append(header);

    if (imageUrl) post.append(photo);

    post.append(actions, info);

    document.getElementById("feed").prepend(post);

    document.getElementById("username").value = "";
    document.getElementById("caption").value = "";
    document.getElementById("imageUrl").value = "";

    modal.style.display = "none";
};

// MOSTRAR COMENTÁRIOS

document.addEventListener("click", (e) => {

    if (e.target.classList.contains("show-comments")) {

        const comments = e.target.nextElementSibling;

        comments.style.display =
            comments.style.display === "block" ? "none" : "block";
    }

});
