<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Clone Instagram — MPB Atual</title>
  <!-- Ícones Boxicons -->
  <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet">
  <!-- Arquivo CSS próprio -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Cabeçalho fixo -->
  <header class="header">
    <div class="header-container">
      <h1 class="logo">Instagram</h1>

      <div class="search-box">
        <i class="bx bx-search"></i>
        <input type="text" id="searchInput" placeholder="Buscar artistas em alta na MPB...">
      </div>

      <button class="menu-btn" id="menuBtn" aria-label="Abrir menu">
        <i class="bx bx-menu"></i>
      </button>
    </div>
  </header>

  <!-- Conteúdo principal -->
  <main class="main-container">
    <div class="layout-flex">

      <!-- Coluna do Feed -->
      <div class="feed-column">

        <!-- Seção de Stories -->
        <section class="stories-card">
          <div class="stories-list" id="storiesList">
            <!-- Stories renderizados via JavaScript -->
          </div>
        </section>

        <!-- Container onde os posts são renderizados via JavaScript -->
        <div id="feedContainer"></div>

      </div>

      <!-- Barra Lateral (Ranking Mais Tocados) -->
      <aside class="sidebar">
        <div class="sidebar-card">
          <div class="profile-summary">
            <div class="profile-badge">TOP<br>MPB</div>
            <div>
              <p class="author-username">top.mpb.brasil</p>
              <p class="sidebar-sub">As mais tocadas da atualidade</p>
            </div>
          </div>

          <div class="sidebar-header">
            <span>Em alta nas paradas</span>
            <span class="see-all" id="resetFilterBtn">Mostrar todos</span>
          </div>

          <ul class="trending-list">
            <li>
              <div>
                <p class="song-title">1. Caju — Liniker</p>
                <p class="song-plays">Top 1 MPB Contemporânea</p>
              </div>
              <span class="play-link" data-artist="liniker">Filtrar</span>
            </li>
            <li>
              <div>
                <p class="song-title">2. Idiota — Jão</p>
                <p class="song-plays">Mais de 200M de streams</p>
              </div>
              <span class="play-link" data-artist="jao">Filtrar</span>
            </li>
            <li>
              <div>
                <p class="song-title">3. Depois — Marisa Monte</p>
                <p class="song-plays">Clássico sempre em alta</p>
              </div>
              <span class="play-link" data-artist="marisa">Filtrar</span>
            </li>
          </ul>
        </div>
      </aside>

    </div>
  </main>

  <!-- Modal para visualizar Story -->
  <div class="story-modal hidden" id="storyModal">
    <div class="story-modal-content">
      <div class="story-modal-header">
        <div class="story-modal-user">
          <img id="modalAvatar" src="" alt="Avatar">
          <span id="modalUsername">Artista</span>
        </div>
        <button id="closeStoryBtn" class="close-modal-btn">&times;</button>
      </div>
      <img id="modalImage" class="story-modal-img" src="" alt="Story">
      <p id="modalCaption" class="story-modal-caption"></p>
    </div>
  </div>

  <!-- Arquivo JavaScript -->
  <script src="script.js"></script>
</body>
</html>