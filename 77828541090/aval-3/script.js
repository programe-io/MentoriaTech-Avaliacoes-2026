
let posts = [
  {
    id: 1,
    user: "mariana",
    avatar: "https://i.pravatar.cc/100?img=5",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
    caption: "Flores e momentos especiais! 🌸",
    likes: 245,
    liked: false,
    comments: []
  },
  {
    id: 2,
    user: "pedro",
    avatar: "https://i.pravatar.cc/100?img=8",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
    caption: "A vida é feita de aventuras! 🌎",
    likes: 128,
    liked: false,
    comments: []
  },
  {
    id: 3,
    user: "ana",
    avatar: "https://i.pravatar.cc/100?img=9",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=700",
    caption: "Natureza maravilhosa ❤️",
    likes: 532,
    liked: false,
    comments: []
  }
];

const feed = document.getElementById("feed");

function renderFeed() {
  feed.innerHTML = "";

  posts.forEach(post => {
    const article = document.createElement("article");
    article.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = post.avatar;

    const user = document.createElement("div");
    user.className = "post-user";

    const name = document.createElement("strong");
    name.textContent = post.user;

    const time = document.createElement("small");
    time.textContent = "Agora";

    user.append(name, time);

    const more = document.createElement("button");
    more.textContent = "•••";

    header.append(avatar, user, more);

    const image = document.createElement("img");
    image.className = "post-image";
    image.src = post.image;
    image.alt = "Publicação de " + post.user;

    const actions = document.createElement("div");
    actions.className = "post-actions";

    const like = document.createElement("button");
    like.innerHTML = post.liked
      ? '<i class="fa-solid fa-heart liked"></i>'
      : '<i class="fa-regular fa-heart"></i>';

    like.onclick = () => {
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      renderFeed();
    };

    const comment = document.createElement("button");
    comment.innerHTML = '<i class="fa-regular fa-comment"></i>';
    comment.onclick = () => {
      article.querySelector(".comment-input").focus();
    };

    const share = document.createElement("button");
    share.innerHTML = '<i class="fa-regular fa-paper-plane"></i>';

    const save = document.createElement("button");
    save.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
    save.onclick = () => {
      save.classList.toggle("liked");
    };

    actions.append(like, comment, share, save);

    const likes = document.createElement("strong");
    likes.className = "post-likes";
    likes.textContent = post.likes.toLocaleString("pt-BR") + " curtidas";

    const caption = document.createElement("p");
    caption.className = "post-caption";

    const captionUser = document.createElement("strong");
    captionUser.textContent = post.user;

    caption.append(captionUser, document.createTextNode(post.caption));

    const comments = document.createElement("div");
    comments.className = "comments";

    post.comments.forEach(c => {
      const p = document.createElement("p");
      p.textContent = c;
      comments.append(p);
    });

    const input = document.createElement("input");
    input.className = "comment-input";
    input.placeholder = "Adicione um comentário...";

    input.addEventListener("keydown", event => {
      if (event.key === "Enter" && input.value.trim()) {
        post.comments.push("Você: " + input.value.trim());
        renderFeed();
      }
    });

    article.append(
      header,
      image,
      actions,
      likes,
      caption,
      comments,
      input
    );

    feed.append(article);
  });

  renderExplore();
}

function openModal() {
  document.getElementById("postModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("postModal").style.display = "none";
}

function createPost() {
  const image = document.getElementById("imageUrl").value.trim();
  const caption = document.getElementById("caption").value.trim();

  if (!image || !caption) {
    alert("Adicione uma imagem e uma legenda!");
    return;
  }

  try {
    const url = new URL(image);
    if (!["http:", "https:"].includes(url.protocol)) {
      alert("URL inválida!");
      return;
    }
  } catch {
    alert("Digite uma URL válida!");
    return;
  }

  posts.unshift({
    id: Date.now(),
    user: "seu_usuario",
    avatar: "https://i.pravatar.cc/100?img=12",
    image,
    caption,
    likes: 0,
    liked: false,
    comments: []
  });

  document.getElementById("imageUrl").value = "";
  document.getElementById("caption").value = "";

  closeModal();
  renderFeed();
  showSection("home");
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) target.classList.add("active");
}

function renderExplore() {
  const grid = document.getElementById("exploreGrid");
  const profileGrid = document.getElementById("profileGrid");

  grid.innerHTML = "";
  profileGrid.innerHTML = "";

  posts.forEach(post => {
    const img = document.createElement("img");
    img.src = post.image;
    img.alt = post.caption;

    grid.append(img.cloneNode());
    
    if (post.user === "seu_usuario") {
      profileGrid.append(img);
    }
  });
}

document.getElementById("searchInput").addEventListener("input", e => {
  const term = e.target.value.toLowerCase();

  const results = document.getElementById("searchResults");
  results.innerHTML = "";

  const users = [...new Set(posts.map(post => post.user))];

  users.filter(user => user.toLowerCase().includes(term))
    .forEach(user => {
      const item = document.createElement("p");
      item.textContent = "👤 " + user;
      item.style.padding = "12px";
      results.append(item);
    });
});

renderFeed();
