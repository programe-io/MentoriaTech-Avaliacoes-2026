
// CURTIR PUBLICAÇÃO
document.querySelectorAll(".like-btn").forEach(button => {
    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const count = post.querySelector(".likes span");

        let likes = Number(count.textContent);

        if (button.classList.contains("liked")) {
            button.classList.remove("liked");
            button.textContent = "🤍";
            likes--;
        } else {
            button.classList.add("liked");
            button.textContent = "❤️";
            likes++;
        }

        count.textContent = likes;
    });
});

// SALVAR PUBLICAÇÃO
document.querySelectorAll(".save-btn").forEach(button => {
    button.addEventListener("click", () => {

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {
            button.textContent = "★";
            alert("Publicação salva! ⭐");
        } else {
            button.textContent = "☆";
        }
    });
});

// COMENTÁRIOS
document.querySelectorAll(".send-comment").forEach(button => {
    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const input = post.querySelector(".comment-input input");
        const commentList = post.querySelector(".comment-list");

        const comment = input.value.trim();

        if (comment === "") {
            alert("Digite um comentário! 💬");
            return;
        }

        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = "Você: ";

        paragraph.appendChild(strong);
        paragraph.appendChild(
            document.createTextNode(comment)
        );

        commentList.appendChild(paragraph);

        input.value = "";
    });
});

// ABRIR CAMPO DE COMENTÁRIOS
document.querySelectorAll(".comment-focus").forEach(button => {
    button.addEventListener("click", () => {

        const post = button.closest(".post");
        const input = post.querySelector(".comment-input input");

        input.focus();
    });
});

// CRIAR NOVA PUBLICAÇÃO
const publishBtn = document.getElementById("publishBtn");

publishBtn.addEventListener("click", () => {

    const text = document.getElementById("postText");
    const imageInput = document.getElementById("postImage");

    const description = text.value.trim();
    const image = imageInput.files[0];

    if (description === "" && !image) {
        alert("Escreva algo ou escolha uma foto! 🧚");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    header.innerHTML = `
        <div class="user-avatar">🧚</div>
        <div>
            <strong>meu.perfil</strong>
            <small>✨ Novo post</small>
        </div>
        <span class="more">•••</span>
    `;

    const content = document.createElement("div");
    content.className = "post-image";

    if (image) {
        const img = document.createElement("img");
        img.src = URL.createObjectURL(image);
        img.alt = "Imagem da publicação";

        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";

        content.appendChild(img);
    } else {
        content.textContent = "✨🧚🌙";
    }

    const buttons = document.createElement("div");
    buttons.className = "post-buttons";

    buttons.innerHTML = `
        <button class="like-btn">🤍</button>
        <button class="comment-focus">💬</button>
        <button>✈️</button>
        <button class="save-btn">☆</button>
    `;

    const likes = document.createElement("p");
    likes.className = "likes";
    likes.innerHTML = '❤️ <span>0</span> curtidas';

    const descriptionElement = document.createElement("p");
    descriptionElement.className = "description";

    const username = document.createElement("strong");
    username.textContent = "meu.perfil ";

    descriptionElement.appendChild(username);
    descriptionElement.appendChild(
        document.createTextNode(description)
    );

    const comments = document.createElement("div");
    comments.className = "comments";

    comments.innerHTML = `
        <div class="comment-list"></div>
        <div class="comment-input">
            <input type="text" placeholder="Adicione um comentário...">
            <button class="send-comment">Enviar</button>
        </div>
    `;

    post.append(
        header,
        content,
        buttons,
        likes,
        descriptionElement,
        comments
    );

    document.querySelector(".feed").prepend(post);

    // Ativa os botões da nova publicação
    activatePost(post);

    text.value = "";
    imageInput.value = "";

    alert("Sua publicação foi criada! ✨🧚");
});

// ATIVAR BOTÕES DE PUBLICAÇÕES NOVAS
function activatePost(post) {

    const likeButton = post.querySelector(".like-btn");

    likeButton.addEventListener("click", () => {
        const count = post.querySelector(".likes span");
        let likes = Number(count.textContent);

        if (likeButton.classList.contains("liked")) {
            likeButton.classList.remove("liked");
            likeButton.textContent = "🤍";
            likes--;
        } else {
            likeButton.classList.add("liked");
            likeButton.textContent = "❤️";
            likes++;
        }

        count.textContent = likes;
    });

    const saveButton = post.querySelector(".save-btn");

    saveButton.addEventListener("click", () => {
        saveButton.classList.toggle("saved");

        saveButton.textContent =
            saveButton.classList.contains("saved") ? "★" : "☆";
    });

    const commentButton = post.querySelector(".comment-focus");

    commentButton.addEventListener("click", () => {
        post.querySelector(".comment-input input").focus();
    });

    const sendButton = post.querySelector(".send-comment");

    sendButton.addEventListener("click", () => {
        const input = post.querySelector(".comment-input input");
        const list = post.querySelector(".comment-list");

        if (input.value.trim() === "") return;

        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = "Você: ";

        p.append(strong, document.createTextNode(input.value.trim()));

        list.appendChild(p);
        input.value = "";
    });
}
