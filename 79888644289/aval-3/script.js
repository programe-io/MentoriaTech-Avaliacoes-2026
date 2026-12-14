
const username = document.getElementById("username");
const postText = document.getElementById("postText");
const imageUrl = document.getElementById("imageUrl");
const publishBtn = document.getElementById("publishBtn");
const postsList = document.getElementById("postsList");

let posts = JSON.parse(localStorage.getItem("miniFeedPosts")) || [];

function savePosts() {
  localStorage.setItem("miniFeedPosts", JSON.stringify(posts));
}

function renderPosts() {
  postsList.innerHTML = "";

  if (posts.length === 0) {
    postsList.innerHTML =
      '<p class="empty-message">Nenhuma publicação ainda. Seja o primeiro! ♡</p>';
    return;
  }

  posts.forEach(post => {
    const card = document.createElement("article");
    card.className = "post-card";

    const header = document.createElement("div");
    header.className = "post-header";

    const author = document.createElement("strong");
    author.textContent = "♡ " + post.name;

    const date = document.createElement("span");
    date.className = "post-date";
    date.textContent = post.date;

    header.append(author, date);

    const content = document.createElement("p");
    content.className = "post-text";
    content.textContent = post.text;

    card.append(header, content);

    if (post.image) {
      const img = document.createElement("img");
      img.className = "post-image";
      img.src = post.image;
      img.alt = "Imagem da publicação";
      img.onerror = () => img.remove();
      card.appendChild(img);
    }

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const likeButton = document.createElement("button");
    likeButton.className = "like-btn";
    likeButton.textContent =
      (post.liked ? "❤️" : "♡") + " Curtir " + post.likes;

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
    card.appendChild(actions);

    const commentArea = document.createElement("div");
    commentArea.className = "comment-area";

    const commentTitle = document.createElement("strong");
    commentTitle.textContent = "Comentários";

    const commentList = document.createElement("div");
    commentList.className = "comment-list";

    post.comments.forEach(comment => {
      const item = document.createElement("p");
      item.className = "comment";
      item.textContent = comment;
      commentList.appendChild(item);
    });

    const commentInput = document.createElement("input");
    commentInput.className = "comment-input";
    commentInput.placeholder = "Escreva um comentário...";

    const commentButton = document.createElement("button");
    commentButton.textContent = "Comentar";

    commentButton.addEventListener("click", () => {
      const comment = commentInput.value.trim();

      if (!comment) {
        alert("Digite um comentário!");
        return;
      }

      post.comments.push(comment);
      savePosts();
      renderPosts();
    });

    commentArea.append(
      commentTitle,
      commentList,
      commentInput,
      commentButton
    );

    card.appendChild(commentArea);
    postsList.appendChild(card);
  });
}

publishBtn.addEventListener("click", () => {
  const name = username.value.trim();
  const text = postText.value.trim();
  const image = imageUrl.value.trim();

  if (!name || !text) {
    alert("Preencha seu nome e o texto da publicação!");
    return;
  }

  if (image && !/^https?:\/\//i.test(image)) {
    alert("Digite um link de imagem válido!");
    return;
  }

  const newPost = {
    id: Date.now(),
    name: name,
    text: text,
    image: image,
    date: new Date().toLocaleString("pt-BR"),
    likes: 0,
    liked: false,
    comments: []
  };

  posts.unshift(newPost);

  savePosts();
  renderPosts();

  username.value = "";
  postText.value = "";
  imageUrl.value = "";
});

renderPosts();
