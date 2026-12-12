<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mini Instagram</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #fafafa;
      margin: 0;
      padding: 20px;
      display: flex;
      justify-content: center;
    }
    .feed {
      width: 100%;
      max-width: 420px;
    }
    .post {
      background: #fff;
      border: 1px solid #dbdbdb;
      border-radius: 8px;
      margin-bottom: 20px;
      overflow: hidden;
    }
    .post-header {
      padding: 12px;
      font-weight: bold;
    }
    .post img {
      width: 100%;
      height: 320px;
      object-fit: cover;
      display: block;
    }
    .post-actions {
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    button.like-btn {
      border: none;
      background: #efefef;
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
    }
    button.like-btn.liked {
      background: #ff3040;
      color: #fff;
    }
    .caption {
      padding: 0 12px 8px;
      font-size: 14px;
    }
    .comments {
      padding: 0 12px 12px;
      font-size: 13px;
      color: #333;
    }
    .comment-form {
      display: flex;
      border-top: 1px solid #efefef;
    }
    .comment-form input {
      flex: 1;
      border: none;
      padding: 10px 12px;
      outline: none;
    }
    .comment-form button {
      border: none;
      background: transparent;
      color: #0095f6;
      font-weight: bold;
      padding: 0 12px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="feed" id="feed"></div>

  <script>
    const posts = [
      {
        id: 1,
        user: "ana.dev",
        image: "https://unsplash.com",
        caption: "Codando no fim de semana ☕💻",
        likes: 12,
        liked: false,
        comments: ["Muito bom!", "Bora codar!"]
      },
      {
        id: 2,
        user: "lucas.foto",
        image: "https://unsplash.com",
        caption: "Sol e mar para recarregar as energias.",
        likes: 28,
        liked: false,
        comments: ["Que visual!"]
      }
    ];

    const feedEl = document.getElementById("feed");

    function renderFeed() {
      feedEl.innerHTML = "";

      posts.forEach((post) => {
        const postDiv = document.createElement("article");
        postDiv.className = "post";

        postDiv.innerHTML = `
          <div class="post-header">@${post.user}</div>
          <img src="${post.image}" alt="Post de ${post.user}" />
          <div class="post-actions">
            <button class="like-btn ${post.liked ? "liked" : ""}" data-id="${post.id}">
              ${post.liked ? "♥ Curtido" : "♡ Curtir"}
            </button>
            <span><strong>${post.likes}</strong> curtidas</span>
          </div>
          <div class="caption"><strong>@${post.user}</strong> ${post.caption}</div>
          <div class="comments">
            ${post.comments.map((c) => `<p>• ${c}</p>`).join("")}
          </div>
          <form class="comment-form" data-id="${post.id}">
            <input type="text" placeholder="Adicione um comentário..." required />
            <button type="submit">Publicar</button>
          </form>
        `;

        feedEl.appendChild(postDiv);
      });

      attachEvents();
    }

    function attachEvents() {
      document.querySelectorAll(".like-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.dataset.id);
          const post = posts.find((p) => p.id === id);
          post.liked = !post.liked;
          post.likes += post.liked ? 1 : -1;
          renderFeed();
        });
      });

      document.querySelectorAll(".comment-form").forEach((form) => {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const id = Number(form.dataset.id);
          const input = form.querySelector("input");
          const text = input.value.trim();
          if (!text) return;

          const post = posts.find((p) => p.id === id);
          post.comments.push(text);
          input.value = "";
          renderFeed();
        });
      });
    }

    renderFeed();
  </script>
</body>
</html>
