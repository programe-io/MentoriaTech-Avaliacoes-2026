
let posts = [
  {
    id: 1,
    user: "Lucas Silva",
    avatar: "😎",
    text: "Bem-vindos ao meu MiniFeed! 🚀",
    image: "",
    likes: 12,
    liked: false,
    comments: ["Muito legal! 👏"]
  },
  {
    id: 2,
    user: "Maria Oliveira",
    avatar: "👩",
    text: "Hoje é um ótimo dia para aprender algo novo! ❤️",
    image: "",
    likes: 8,
    liked: false,
    comments: []
  }
];

const feed = document.getElementById("feed");

function renderPosts() {
  feed.innerHTML = "";

  posts.forEach(post => {
    const article = document.createElement("article");
    article.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = post.avatar;

    const userInfo = document.createElement("div");
    const username = document.createElement("strong");
    username.textContent = post.user;

    const date = document.createElement("small");
    date.textContent = "Agora";

    userInfo.append(username, document.createElement("br"), date);
    header.append(avatar, userInfo);

    const text = document.createElement("p");
    text.className = "post-text";
    text.textContent = post.text;

    article.append(header, text);

    if (post.image) {
      const img = document.createElement("img");
      img.className = "post-image";
      img.src = post.image;
      img.alt = "Imagem da publicação";
      img.onerror = () => img.remove();
      article.append(img);
    }

    const actions = document.createElement("div");
    actions.className = "actions";

    const likeButton = document.createElement("button");
    likeButton.className = "action" + (post.liked ? " liked" : "");
    likeButton.textContent = `${post.liked ? "❤️" : "🤍"} Curtir (${post.likes})`;
    likeButton.onclick = () => likePost(post.id);

    const commentButton = document.createElement("button");
    commentButton.className = "action";
    commentButton.textContent = `💬 Comentar (${post.comments.length})`;
    commentButton.onclick = () => {
      article.querySelector(".comment-input").focus();
    };

    actions.append(likeButton, commentButton);

    const commentBox = document.createElement("div");
    commentBox.className = "comment-box";

    const input = document.createElement("input");
    input.className = "comment-input";
    input.placeholder = "Escreva um comentário...";

    const send = document.createElement("button");
    send.textContent = "Enviar";
    send.onclick = () => addComment(post.id, input.value);

    commentBox.append(input, send);

    const comments = document.createElement("div");
    comments.className = "comments";

    post.comments.forEach(comment => {
      const p = document.createElement("p");
      p.textContent = "💬 " + comment;
      comments.append(p);
    });

    article.append(actions, commentBox, comments);
    feed.append(article);
  });
}

function createPost() {
  const text = document.getElementById("postText").value.trim();
  const image = document.getElementById("postImage").value.trim();

  if (!text && !image) {
    alert("Escreva algo ou adicione uma imagem!");
    return;
  }

  posts.unshift({
    id: Date.now(),
    user: "Você",
    avatar: "😎",
    text,
    image,
    likes: 0,
    liked: false,
    comments: []
  });

  document.getElementById("postText").value = "";
  document.getElementById("postImage").value = "";

  renderPosts();
}

function likePost(id) {
  const post = posts.find(p => p.id === id);

  if (!post) return;

  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;

  renderPosts();
}

function addComment(id, value) {
  if (!value.trim()) return;

  const post = posts.find(p => p.id === id);

  if (!post) return;

  post.comments.push(value.trim());

  renderPosts();
}

function addStory() {
  alert("Funcionalidade de Stories em desenvolvimento!");
}

document.getElementById("search").addEventListener("input", function() {
  const term = this.value.toLowerCase();

  document.querySelectorAll(".post").forEach(post => {
    post.style.display = post.textContent.toLowerCase().includes(term)
      ? "block"
      : "none";
  });
});

renderPosts();
