
document.body.innerHTML = `
<header>
  <div class="header-content">
    <h1>Mini Feed</h1>
    <nav aria-label="Menu principal">
      <a href="#inicio">Início</a>
      <a href="#perfil">Perfil</a>
    </nav>
  </div>
</header>

<main>
  <section class="card nova-publicacao" id="perfil">
    <div class="user">
      <div class="avatar">L</div>
      <div class="info">
        <strong>Letícia</strong>
        <span>O que você está pensando?</span>
      </div>
    </div>
    <button type="button">Publicar</button>
  </section>

  <section id="inicio">
    <h2>Publicações</h2>

    <article class="card post">
      <div class="post-header">
        <div class="avatar">L</div>
        <div class="info">
          <strong>Letícia</strong>
          <span>há 10 minutos</span>
        </div>
      </div>

      <p class="post-text">
        No meu tempo livre, gosto de ouvir música.
        Ela está presente em vários momentos do meu dia
        e é uma forma de relaxar e me divertir.
      </p>

      <img class="post-image"
        src="COLE_AQUI_O_LINK_DA_IMAGEM_DA_MUSICA"
        alt="Imagem relacionada à música">

      <div class="post-actions">
        <button type="button">Curtir</button>
        <button type="button">Comentar</button>
      </div>
    </article>

    <article class="card post">
      <div class="post-header">
        <div class="avatar">L</div>
        <div class="info">
          <strong>Letícia</strong>
          <span>há 1 hora</span>
        </div>
      </div>

      <p class="post-text">
        Um dos meus filmes favoritos é La La Land.
        Gosto muito da história, da música e de como
        o filme mostra a importância de acreditar nos sonhos.
      </p>

      <img class="post-image"
        src="COLE_AQUI_O_LINK_DA_IMAGEM_DO_FILME"
        alt="Cartaz do filme La La Land">

      <div class="post-actions">
        <button type="button">Curtir</button>
        <button type="button">Comentar</button>
      </div>
    </article>
  </section>
</main>

<footer>
  <p>Mini Feed © Todos os direitos reservados.
  Feito por <strong>Letícia</strong>.</p>
</footer>
`;

document.title = "Mini Feed";

document.body.style.cssText = `
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f1f4fa;
  color: #1d2940;
  font: 1rem/1.55 Arial, sans-serif;
  overflow-wrap: anywhere;
  margin: 0;
`;

const estilo = document.createElement("style");

estilo.textContent = `
  * {
    box-sizing: border-box;
  }

  header {
    background: white;
    border-bottom: 1px solid #d9e2f0;
  }

  .header-content {
    max-width: 960px;
    margin: auto;
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .85rem;
  }

  h1 {
    color: #2249bb;
    font-size: 1.65rem;
  }

  nav {
    display: flex;
    gap: .85rem;
  }

  nav a {
    color: #334466;
    font-weight: bold;
    text-decoration: none;
  }

  nav a:hover {
    color: #2249bb;
    text-decoration: underline;
  }

  main {
    flex: 1;
    width: 100%;
    max-width: 680px;
    margin: 0 auto;
    padding: 1.6rem 1rem;
  }

  .card {
    background: white;
    border: 1px solid #e1e7f1;
    border-radius: 1rem;
    box-shadow: 0 5px 18px rgba(29, 41, 64, .06);
    padding: 1.1rem;
    margin-bottom: 1rem;
  }

  .nova-publicacao {
    border-top: 4px solid #2249bb;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .85rem;
  }

  .user, .post-header {
    display: flex;
    align-items: center;
    gap: .85rem;
  }

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 2.7rem;
    height: 2.7rem;
    border-radius: 50%;
    color: white;
    background: #2249bb;
    font-weight: bold;
  }

  .info span {
    display: block;
    color: #53637d;
    font-size: .875rem;
  }

  h2 {
    margin-bottom: .7rem;
    font-size: 1.2rem;
  }

  .post-text {
    margin: .85rem 0;
  }

  .post-image {
    display: block;
    width: 100%;
    max-width: 600px;
    aspect-ratio: 2 / 1;
    object-fit: cover;
    border-radius: .75rem;
    background: #e4ebfb;
  }

  .post-actions {
    display: flex;
    align-items: center;
    gap: .85rem;
    margin-top: .9rem;
    flex-wrap: wrap;
  }

  button {
    border: 0;
    border-radius: .6rem;
    background: #2249bb;
    color: white;
    padding: .65rem 1rem;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }

  .post-actions button {
    background: #e8efff;
    color: #183889;
  }

  button:hover {
    opacity: .82;
  }

  footer {
    text-align: center;
    padding: 1.15rem;
    background: #172744;
    color: white;
    font-size: .9rem;
  }
`;

document.head.appendChild(estilo);
