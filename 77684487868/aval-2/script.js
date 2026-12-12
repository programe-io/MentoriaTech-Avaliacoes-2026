<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>InstaClone JS</title>
  <style>
    * { box-sizing: border-box; font-family: Arial, sans-serif; }
    body { margin: 0; background: #fafafa; color: #262626; }
    header {
      background: #fff; border-bottom: 1px solid #dbdbdb;
      padding: 12px 16px; position: sticky; top: 0; text-align: center;
      font-weight: bold; font-size: 20px;
    }
    .feed { max-width: 480px; margin: 20px auto; padding: 0 12px; }
    .post {
      background: #fff; border: 1px solid #dbdbdb; border-radius: 8px;
      margin-bottom: 20px; overflow: hidden;
    }
    .post-header { padding: 12px; font-weight: bold; }
    .post img { width: 100%; height: 320px; object-fit: cover; display: block; }
    .post-actions { padding: 10px 12px; display: flex; align-items: center; gap: 10px; }
    .like-btn {
      background: none; border: none; font-size: 22px; cursor: pointer; padding: 0;
    }
    .post-caption { padding: 0 12px 8px; font-size: 14px; }
    .comments { padding: 0 12px 12px; font-size: 13px; color: #555; }
    .comment-form { display: flex; border-top: 1px solid #efefef; }
    .comment-form input {
      flex: 1; border: none; padding: 10px 12px; outline: none; font-size: 13px;
    }
    .comment-form button {
      border: none; background: none; color: #0095f6; font-weight: bold;
      padding: 0 14px; cursor: pointer;
    }
  </style>
</head>
<body>
  <header>InstaClone</header>
  <main class="feed" id="feed"></main>

  <script>
    const posts = [
      {
        id: 1,
        usuario: "@ana.dev",
        imagem: "https://unsplash.com",
        legenda: "Codando no sábado de manhã.",
        curtido: false,
        curtidas: 14,
        comentarios: ["Top demais!", "Qual editor tu usa?"]
      },
      {
        id: 2,
        usuario: "@lucas.fotos",
        imagem: "https://unsplash.com",
        legenda: "Dia tranquilo perto do mar.",
        curtido: false,
        curtidas: 28,
        comentarios: ["Que visual!"]
      }
    ];

    const feedEl = document.getElementById("feed");

    function renderFeed() {
      feedEl.innerHTML = "";

      posts.forEach((post) => {
        const postEl = document.createElement("article");
        postEl.className = "post";

        const comentariosHtml = post.comentarios
          .map((c) => `<div><strong>@visitante</strong> ${c}</div>`)
          .join("");

        postEl.innerHTML = `
          <div class="post-header">${post.usuario}</div>
          <img src="${post.imagem}" alt="Foto de ${post.usuario}" />
          <div class="post-actions">
            <button class="like-btn" onclick="toggleLike(${post.id})" aria-label="Curtir">
              ${post.curtido ? "❤️" : "🤍"}
            </button>
            <span><strong>${post.curtidas}</strong> curtidas</span>
          </div>
          <div class="post-caption">
            <strong>${post.usuario}</strong> ${post.legenda}
          </div>
          <div class="comments">${comentariosHtml}</div>
          <form class="comment-form" onsubmit="addComment(event, ${post.id})">
            <input type="text" placeholder="Adicione um comentário..." required />
            <button type="submit">Publicar</button>
          </form>
        `;

        feedEl.appendChild(postEl);
      });
    }

    function toggleLike(postId) {
      const post = posts.find((p) => p.id === postId);
      if (!post) return;
      post.curtido = !post.curtido;
      post.curtidas += post.curtido ? 1 : -1;
      renderFeed();
    }

    function addComment(event, postId) {
      event.preventDefault();
      const input = event.target.querySelector("input");
      const texto = input.value.trim();
      if (!texto) return;

      const post = posts.find((p) => p.id === postId);
      if (!post) return;

      post.comentarios.push(texto);
      renderFeed();
    }

    renderFeed();
  </script>
</body>
</html>
