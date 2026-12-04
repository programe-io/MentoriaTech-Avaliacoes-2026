
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Wallagram 💙</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #eef6ff;
  color: #12345a;
}

header {
  background: linear-gradient(120deg, #0066ff, #00aaff);
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 3px 12px #aaccee;
}

.logo {
  font-size: 27px;
  font-weight: bold;
}

header input {
  padding: 10px;
  border: none;
  border-radius: 20px;
  outline: none;
  width: 200px;
}

.container {
  max-width: 600px;
  margin: 25px auto;
  padding: 10px;
}

.stories {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  background: white;
  padding: 18px;
  border-radius: 15px;
  margin-bottom: 20px;
}

.story {
  text-align: center;
  min-width: 65px;
}

.story img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 3px solid #008cff;
  object-fit: cover;
}

.story p {
  font-size: 12px;
  margin-top: 5px;
}

.post {
  background: white;
  border-radius: 15px;
  margin-bottom: 22px;
  overflow: hidden;
  box-shadow: 0 3px 12px #c8def5;
}

.post-user {
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: bold;
}

.post-user img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.post-photo {
  width: 100%;
  display: block;
}

.actions {
  padding: 15px;
}

.actions button {
  border: none;
  background: none;
  font-size: 25px;
  cursor: pointer;
  margin-right: 12px;
}

.likes {
  font-weight: bold;
  margin-top: 10px;
}

.caption {
  margin-top: 8px;
}

.create {
  background: #007bff;
  color: white;
  border: none;
  border-radius: 25px;
  padding: 13px 22px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  margin-bottom: 20px;
}

.create:hover {
  background: #0055cc;
}

footer {
  text-align: center;
  padding: 25px;
  color: #4080bb;
}
</style>
</head>

<body>

<header>
  <div class="logo">💙 WALLAGRAM</div>
  <input type="search" placeholder="Pesquisar...">
</header>

<div class="container">

  <button class="create" onclick="newPost()">
    ➕ Criar publicação
  </button>

  <div class="stories">
    <div class="story">
      <img src="https://i.pravatar.cc/100?img=12">
      <p>Você</p>
    </div>
    <div class="story">
      <img src="https://i.pravatar.cc/100?img=5">
      <p>Lucas</p>
    </div>
    <div class="story">
      <img src="https://i.pravatar.cc/100?img=9">
      <p>Ana</p>
    </div>
    <div class="story">
      <img src="https://i.pravatar.cc/100?img=15">
      <p>Pedro</p>
    </div>
    <div class="story">
      <img src="https://i.pravatar.cc/100?img=20">
      <p>Maria</p>
    </div>
  </div>

  <div id="feed">

    <div class="post">
      <div class="post-user">
        <img src="https://i.pravatar.cc/100?img=5">
        @lucas
      </div>

      <img class="post-photo"
      src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800">

      <div class="actions">
        <button onclick="like(this)">🤍</button>
        <button onclick="comment()">💬</button>
        <button>📤</button>
        <div class="likes">128 curtidas</div>
        <div class="caption">
          <b>@lucas</b> Aproveitando a vida! 💙
        </div>
      </div>
    </div>

    <div class="post">
      <div class="post-user">
        <img src="https://i.pravatar.cc/100?img=9">
        @ana
      </div>

      <img class="post-photo"
      src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800">

      <div class="actions">
        <button onclick="like(this)">🤍</button>
        <button onclick="comment()">💬</button>
        <button>📤</button>
        <div class="likes">245 curtidas</div>
        <div class="caption">
          <b>@ana</b> Que lugar incrível! ✨
        </div>
      </div>
    </div>

  </div>
</div>

<footer>
  💙 WALLAGRAM — Compartilhe seus momentos.
</footer>

<script>
function like(button) {
  if (button.innerHTML === "🤍") {
    button.innerHTML = "💙";
  } else {
    button.innerHTML = "🤍";
  }
}

function comment() {
  let text = prompt("Escreva seu comentário:");
  if (text) alert("Comentário enviado: " + text);
}

function newPost() {
  let photo = prompt("Cole o link da imagem:");
  if (!photo) return;

  let caption = prompt("Escreva uma legenda:");

  let post = document.createElement("div");
  post.className = "post";

  post.innerHTML = `
    <div class="post-user">
      <img src="https://i.pravatar.cc/100?img=12">
      @voce
    </div>
    <img class="post-photo" src="${photo}">
    <div class="actions">
      <button onclick="like(this)">🤍</button>
      <button onclick="comment()">💬</button>
      <button>📤</button>
      <div class="likes">0 curtidas</div>
      <div class="caption"><b>@voce</b> ${caption || ""}</div>
    </div>
  `;

  document.getElementById("feed").prepend(post);
}
</script>

</body>
</html>
