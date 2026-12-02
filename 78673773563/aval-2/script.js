<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ToonFeed - Felipe Vieira</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header>
    <div class="logo">TOONFEED!</div>
    <div class="user-badge">
      <div class="avatar-small">😎</div>
      <span id="headerUserName">Felipe Vieira</span>
    </div>
  </header>

  <div class="container">
    <div class="toon-card create-post">
      <div class="create-post-header">
        <div class="avatar-large">😎</div>
        <div>
          <strong id="createUserName" style="font-size: 1.2rem;">Felipe Vieira</strong>
          <div style="font-size: 0.85rem; color: #555;">Pronto para desenhar uma ideia?</div>
        </div>
      </div>

      <textarea id="postText" placeholder="O que está acontecendo no seu universo animado, Felipe Vieira?"></textarea>

      <div class="post-controls">
        <div class="mood-selector" id="moodSelector">
          <button type="button" class="mood-btn active" data-tag="⚡ Ideia Genial">⚡</button>
          <button type="button" class="mood-btn" data-tag="😂 Comédia">😂</button>
          <button type="button" class="mood-btn" data-tag="🎨 Rabiscando">🎨</button>
          <button type="button" class="mood-btn" data-tag="🚀 Aventura">🚀</button>
        </div>
        <button id="publishBtn" class="toon-btn">PUBLICAR! 💥</button>
      </div>
    </div>

    <div id="feed"></div>
  </div>

  <footer></footer>

  <!-- Importação do arquivo JavaScript separado -->
  <script src="script.js"></script>
</body>
</html>
