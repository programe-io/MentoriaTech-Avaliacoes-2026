
let posts = [
    {
        id: 1,
        user: "Maria Silva",
        text: "Olá, pessoal! Bem-vindos ao meu Mini Feed Social! ❤️",
        image: "",
        likes: 3,
        liked: false,
        comments: []
    },
    {
        id: 2,
        user: "João Santos",
        text: "Hoje é um ótimo dia para aprender programação! 💻",
        image: "",
        likes: 5,
        liked: false,
        comments: []
    }
];

let nextId = 3;

// Criar elementos com segurança
function createElement(tag, className, text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Criar publicação
function createPost() {
    const textInput = document.getElementById("postText");
    const imageInput = document.getElementById("imageUrl");

    const text = textInput.value.trim();
    const image = imageInput.value.trim();

    if (!text && !image) {
        alert("Digite um texto ou adicione uma imagem!");
        return;
    }

    posts.unshift({
        id: nextId++,
        user: "Você",
        text: text,
        image: image,
        likes: 0,
        liked: false,
        comments: []
    });

    textInput.value = "";
    imageInput.value = "";

    renderPosts();
}

// Curtir publicação
function likePost(id) {
    const post = posts.find(post => post.id === id);

    if (!post) return;

    if (post.liked) {
        post.likes--;
        post.liked = false;
    } else {
        post.likes++;
        post.liked = true;
    }

    renderPosts();
}

// Adicionar comentário
function addComment(id) {
    const input = document.getElementById(`comment-${id}`);
    const commentText = input.value.trim();

    if (!commentText) {
        alert("Digite um comentário!");
        return;
    }

    const post = posts.find(post => post.id === id);

    if (!post) return;

    post.comments.push(commentText);

    renderPosts();
}

// Renderizar comentários
function renderComments(post, container) {
    post.comments.forEach(commentText => {
        const comment = createElement(
            "div",
            "comment",
            commentText
        );

        container.appendChild(comment);
    });
}

// Renderizar todas as publicações
function renderPosts() {
    const postsContainer = document.getElementById("posts");

    postsContainer.replaceChildren();

    posts.forEach(post => {
        const postElement = createElement("article", "post");

        // Cabeçalho da publicação
        const header = createElement("div", "post-header");

        const avatar = createElement(
            "div",
            "post-avatar",
            "👤"
        );

        const userInfo = document.createElement("div");

        const username = createElement(
            "strong",
            "",
            post.user
        );

        const date = createElement(
            "small",
            "",
            " Publicação no MiniSocial"
        );

        userInfo.append(username, date);
        header.append(avatar, userInfo);

        postElement.appendChild(header);

        // Texto
        if (post.text) {
            const text = createElement(
                "p",
                "post-text",
                post.text
            );

            postElement.appendChild(text);
        }

        // Imagem
        if (post.image) {
            const image = document.createElement("img");

            image.src = post.image;
            image.alt = "Imagem da publicação";
            image.className = "post-image";

            image.onerror = () => {
                image.remove();
            };

            postElement.appendChild(image);
        }

        // Botões de interação
        const actions = createElement(
            "div",
            "post-actions"
        );

        const likeButton = createElement(
            "button",
            post.liked ? "like-button liked" : "like-button",
            `${post.liked ? "❤️" : "🤍"} Curtir (${post.likes})`
        );

        likeButton.onclick = () => likePost(post.id);

        const commentButton = createElement(
            "button",
            "like-button",
            "💬 Comentar"
        );

        commentButton.onclick = () => {
            document.getElementById(
                `comment-${post.id}`
            ).focus();
        };

        actions.append(likeButton, commentButton);
        postElement.appendChild(actions);

        // Área de comentários
        const commentArea = createElement(
            "div",
            "comment-area"
        );

        const commentForm = createElement(
            "div",
            "comment-form"
        );

        const commentInput = document.createElement("input");

        commentInput.type = "text";
        commentInput.id = `comment-${post.id}`;
        commentInput.placeholder = "Escreva um comentário...";

        commentInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                addComment(post.id);
            }
        });

        const sendButton = createElement(
            "button",
            "",
            "Enviar"
        );

        sendButton.onclick = () => addComment(post.id);

        commentForm.append(commentInput, sendButton);

        commentArea.appendChild(commentForm);

        renderComments(post, commentArea);

        postElement.appendChild(commentArea);

        postsContainer.appendChild(postElement);
    });
}

// Mostrar publicações iniciais
renderPosts();
