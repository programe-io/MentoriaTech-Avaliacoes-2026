<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Princess Tiana Social</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Georgia, serif;
  background: #f1f5e9;
  color: #23432e;
}

header {
  background: linear-gradient(135deg, #064e35, #16804f);
  color: #fff3c4;
  text-align: center;
  padding: 30px;
}

header h1 {
  font-size: 32px;
}

header p {
  margin-top: 8px;
  font-style: italic;
}

.container {
  max-width: 650px;
  margin: 25px auto;
  padding: 15px;
}

.profile {
  background: white;
  padding: 20px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 3px 12px #0001;
  margin-bottom: 20px;
}

.avatar {
  width: 95px;
  height: 95px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #d4af37;
}

.profile h2 {
  margin: 10px;
  color: #087344;
}

.post {
  background: white;
  padding: 18px;
  border-radius: 16px;
  margin-bottom: 20px;
  box-shadow: 0 3px 12px #0001;
}

.post-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
}

.post-header img {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  object-fit: cover;
}

.post-header strong {
  color: #087344;
}

.post p {
  line-height: 1.6;
  margin-bottom: 12px;
}

.post-image {
  width: 100%;
  border-radius: 12px;
  margin-bottom: 12px;
  max-height: 350px;
  object-fit: cover;
}

.actions {
  display: flex;
  gap: 15px;
  margin-top: 10px;
}

button {
  background: #087344;
  color: white;
  border: none;
  padding: 9px 16px;
  border-radius: 20px;
  cursor: pointer;
}

button:hover {
  background: #d4af37;
  color: #173d29;
}

.comment-box {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.comment-box input {
  flex: 1;
  min-width: 0;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 20px;
}

.comments {
  margin-top: 12px;
  font-size: 14px;
}

footer {
  background: #064e35;
  color: #fff3c4;
  text-align: center;
  padding: 20px;
  margin-top: 30px;
}
</style>
</head>

<body>

<header>
  <h1>👑 Princess Tiana</h1>
  <p>"Dreams come true with a little hard work."</p>
</header>

<div class="container">

  <section class="profile">
    <img class="avatar"
      src="imagens/0000596_tiana-a-princesa-e-o-sapo.png"
      alt="Foto de perfil">
    <h2>Princess Tiana 💚</h2>
    <p>🍃 Cozinheira | Sonhadora | Futura dona de restaurante</p>
    <p>📍 Nova Orleans, Louisiana</p>
    <p>✨ Trabalhando para transformar sonhos em realidade!</p>
  </section>

  <div id="feed">

    <article class="post">
      <div class="post-header">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100">
        <div>
          <strong>Princess Tiana 👑</strong><br>
          <small>Há 2 horas</small>
        </div>
      </div>
      <p>
        Bom dia! 💚 Nunca desistam dos seus sonhos.
        Com dedicação, coragem e muito trabalho,
        tudo é possível! ✨
      </p>
      <div class="actions">
        <button onclick="like(this)">❤️ Curtir <span>0</span></button>
        <button onclick="focusComment(this)">💬 Comentar</button>
      </div>
      <div class="comment-box">
        <input placeholder="Escreva um comentário...">
        <button onclick="comment(this)">Enviar</button>
      </div>
      <div class="comments"></div>
    </article>

    <article class="post">
      <div class="post-header">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100">
        <div>
          <strong>Princess Tiana 👑</strong><br>
          <small>Ontem</small>
        </div>
      </div>
      <p>
        Uma receitinha especial saindo da cozinha! 🥞
        Quem aí ama panquecas?
      </p>
      <img class="post-image"
        src="https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800"
        alt="Panquecas">
      <div class="actions">
        <button onclick="like(this)">❤️ Curtir <span>0</span></button>
        <button onclick="focusComment(this)">💬 Comentar</button>
      </div>
      <div class="comment-box">
        <input placeholder="Escreva um comentário...">
        <button onclick="comment(this)">Enviar</button>
      </div>
      <div class="comments"></div>
    </article>

    <article class="post">
      <div class="post-header">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100">
        <div>
          <strong>Princess Tiana 👑</strong><br>
          <small>Há 3 dias</small>
        </div>
      </div>
      <p>
        Um dia meu restaurante estará cheio de pessoas
        felizes, boa comida e muita música! 🎷💚
      </p>
      <div class="actions">
        <button onclick="like(this)">❤️ Curtir <span>0</span></button>
        <button onclick="focusComment(this)">💬 Comentar</button>
      </div>
      <div class="comment-box">
        <input placeholder="Escreva um comentário...">
        <button onclick="comment(this)">Enviar</button>
      </div>
      <div class="comments"></div>
    </article>

  </div>
</div>

<footer>
  <p>🐸 Made with love • Princess Tiana Social 💚</p>
</footer>

<script>
function like(button) {
  const count = button.querySelector("span");
  count.textContent = Number(count.textContent) + 1;
}

function focusComment(button) {
  button.closest(".post")
    .querySelector("input").focus();
}

function comment(button) {
  const post = button.closest(".post");
  const input = post.querySelector("input");
  const comments = post.querySelector(".comments");

  if (input.value.trim() === "") {
    alert("Escreva um comentário!");
    return;
  }

  const p = document.createElement("p");
  p.textContent = "💚 Você: " + input.value;
  comments.appendChild(p);

  input.value = "";
}
</script>

</body>
</html>