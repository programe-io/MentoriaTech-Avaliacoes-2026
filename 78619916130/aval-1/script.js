<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MiniFeed</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Barra de Navegação Superior -->
  <header class="navbar">
    <div class="logo">MiniFeed</div>
    <nav class="nav-links">
      <a href="#">Inicio</a>
      <a href="#">Perfil</a>
    </nav>
  </header>

  <!-- Container Central do Feed -->
  <main class="feed-container">

    <!-- Card de Criar Publicação -->
    <section class="card create-post">
      <div class="user-info">
        <div class="avatar">J</div>
        <div class="input-area">
          <strong>Jonathan</strong>
          <input type="text" id="post-input" placeholder="O que voce esta pensando?">
        </div>
      </div>
      <button class="btn-purple" id="btn-publicar">Publicar</button>
    </section>

    <!-- Lista de Postagens (Preenchida via JS) -->
    <div id="feed-list"></div>

    <!-- Rodapé -->
    <footer>
      MiniFeed - Todos os Direitos Reservados - 2026
    </footer>

  </main>

  <script src="script.js"></script>
</body>
</html>