
const username = document.getElementById("username");
const postContent = document.getElementById("postContent");
const publishBtn = document.getElementById("publishBtn");
const postsContainer = document.getElementById("postsContainer");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function renderPosts() {
    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        postsContainer.innerHTML = `
            <div class="empty-feed">
                <p>Nenhuma publicação ainda.</p>
                <p>Seja o primeiro a compartilhar!</p>
            </div>
        `;
        return;
    }

    posts.forEach(post => {
        const postElement = document.createElement("article");
        postElement.className = "post";

        const header = document.createElement("div");
        header.className = "post-header";

        const title = document.createElement("h3");
        title.textContent = post.username;

        const date = document.createElement("span");
        date.className = "post-date";
        date.textContent = post.date;

        header.append(title, date);

        const content = document.createElement("p");
        content.className = "post-content";
        content.textContent = post.content;

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        likeButton.className = "like-btn";
        likeButton.textContent =
            `${post.liked ? "❤️" : "🤍"} Curtir (${post.likes})`;

        likeButton.addEventListener("click", () => {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;
            savePosts();
            renderPosts();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", () => {
            posts = posts.filter(item => item.id !== post.id);
            savePosts();
            renderPosts();
        });

        actions.append(likeButton, deleteButton);

        const commentArea = document.createElement("div");
        commentArea.className = "comment-area";

        const commentsTitle = document.createElement("strong");
        commentsTitle.textContent = "Comentários";

        commentArea.appendChild(commentsTitle);

        post.comments.forEach(comment => {
            const commentElement = document.createElement("div");
            commentElement.className = "comment";

            const commentText = document.createElement("p");
            commentText.textContent =
                `${comment.username}: ${comment.text}`;

            commentElement.appendChild(commentText);
            commentArea.appendChild(commentElement);
        });

        const commentInput = document.createElement("input");
        commentInput.className = "comment-input";
        commentInput.placeholder = "Escreva um comentário...";

        const commentButton = document.createElement("button");
        commentButton.className = "like-btn";
        commentButton.textContent = "Comentar";

        commentButton.addEventListener("click", () => {
            const text = commentInput.value.trim();

            if (!text) {
                alert("Digite um comentário!");
                return;
            }

            post.comments.push({
                username: "Visitante",
                text: text
            });

            savePosts();
            renderPosts();
        });

        commentInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                commentButton.click();
            }
        });

        commentArea.append(commentInput, commentButton);

        postElement.append(
            header,
            content,
            actions,
            commentArea
        );

        postsContainer.appendChild(postElement);
    });
}

publishBtn.addEventListener("click", () => {
    const name = username.value.trim();
    const content = postContent.value.trim();

    if (!name || !content) {
        alert("Preencha seu nome e sua publicação!");
        return;
    }

    const newPost = {
        id: Date.now(),
        username: name,
        content: content,
        date: new Date().toLocaleString("pt-BR"),
        likes: 0,
        liked: false,
        comments: []
    };

    posts.unshift(newPost);

    savePosts();
    renderPosts();

    postContent.value = "";
});

renderPosts();
