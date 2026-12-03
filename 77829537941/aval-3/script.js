
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>InstaClone</title>
<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  background: #fafafa;
  color: #262626;
  font-family: Arial, sans-serif;
}
header {
  background: white;
  border-bottom: 1px solid #ddd;
  padding: 16px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  position: sticky;
  top: 0;
}
.logo {
  font-family: cursive;
  font-size: 28px;
  font-weight: bold;
}
header input {
  padding: 9px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.container {
  max-width: 600px;
  margin: 25px auto;
}
.stories {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  background: white;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.story {
  text-align: center;
  font-size: 12px;
}
.story img {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 3px solid #e1306c;
  padding: 2px;
  object-fit: cover;
}
.post {
  background: white;
  border: 1px solid #ddd;
  margin-top: 20px;
  border-radius: 8px;
  overflow: hidden;
}
.post-header {
  padding: 13px;
  font-weight: bold;
}
.post img {
  width: 100%;
  display: block;
}
.actions {
  padding: 12px;
  font-size: 25px;
}
.actions button {
  border: none;
  background: none;
  font-size: 25px;
  cursor: pointer;
  margin-right: 10px;
}
.caption {
  padding: 0 13px 15px;
}
.caption p {
  margin-top: 8px;
}
button {
  cursor: pointer;
}
#publish {
  padding: 10px;
  background: #0095f6;
  border: none;
  color: white;
  border-radius: 6px;
}
</style>
</head>
<body>

<header>
  <div class="logo">InstaClone</div>
  <input id="search" placeholder="Pesquisar">
  <button id="publish">+ Publicar</button>
</header>

<div class="container">

<section class="stories">
  <div class="story">
    <img src="https://i.pravatar.cc/100?img=1">
    <p>Seu story</p>
  </div>
  <div class="story">
    <img src="https://i.pravatar.cc/100?img=2">
    <p>Maria</p>
  </div>
  <div class="story">
    <img src="https://i.pravatar.cc/100?img=3">
    <p>Pedro</p>
  </div>
  <div class="story">
    <img src="https://i.pravatar.cc/100?img=4">
    <p>Ana</p>
  </div>
  <div class="story">
    <img src="https://i.pravatar.cc/100?img=5">
    <p>Lucas</p>
  </div>
</section>

<div id="feed">

<article class="post">
  <div class="post-header">maria.silva</div>
  <img src="https://picsum.photos/id/1011/600/500">
  <div class="actions">
    <button class="like">♡</button>
    <button class="comment">💬</button>
    <button>↗</button>
  </div>
  <div class="caption">
    <strong><span class="likes">120</span> curtidas</strong>
    <p><strong>maria.silva</strong> Aproveitando o dia! ☀️</p>
    <input placeholder="Adicione um comentário..." class="comment-input">
  </div>
</article>

<article class="post">
  <div class="post-header">pedro.oficial</div>
  <img src="https://picsum.photos/id/1015/600/500">
  <div class="actions">
    <button class="like">♡</button>
    <button class="comment">💬</button>
    <button>↗</button>
  </div>
  <div class="caption">
    <strong><span class="likes">85</span> curtidas</strong>
    <p><strong>pedro.oficial</strong> Vivendo novas experiências!</p>
    <input placeholder="Adicione um comentário..." class="comment-input">
  </div>
</article>

</div>
</div>

<script>
document.querySelectorAll(".like").forEach(button => {
  button.addEventListener("click", () => {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");
    let total = Number(likes.textContent);

    if (button.textContent === "♡") {
      button.textContent = "❤️";
      total++;
    } else {
      button.textContent = "♡";
      total--;
    }

    likes.textContent = total;
  });
});

document.querySelectorAll(".comment-input").forEach(input => {
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && input.value.trim()) {
      const comment = document.createElement("p");
      comment.textContent = "Você: " + input.value;
      input.closest(".caption").appendChild(comment);
      input.value = "";
    }
  });
});

document.getElementById("publish").onclick = () => {
  const image = prompt("Cole o endereço de uma imagem:");
  if (!image) return;

  const post = document.createElement("article");
  post.className = "post";
  post.innerHTML = `
    <div class="post-header">meu.perfil</div>
    <img src="" alt="Publicação">
    <div class="actions"><button class="like">♡</button></div>
    <div class="caption">
      <strong><span class="likes">0</span> curtidas</strong>
      <p><strong>meu.perfil</strong> Nova publicação!</p>
      <input placeholder="Adicione um comentário..." class="comment-input">
    </div>
  `;

  post.querySelector("img").src = image;
  post.querySelector(".like").onclick = () => {
    const btn = post.querySelector(".like");
    const likes = post.querySelector(".likes");
    const liked = btn.textContent === "❤️";
    btn.textContent = liked ? "♡" : "❤️";
    likes.textContent = Number(likes.textContent) + (liked ? -1 : 1);
  };

  const input = post.querySelector(".comment-input");
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && input.value.trim()) {
      const p = document.createElement("p");
      p.textContent = "Você: " + input.value;
      post.querySelector(".caption").appendChild(p);
      input.value = "";
    }
  });

  document.getElementById("feed").prepend(post);
};
</script>

</body>
</html>
