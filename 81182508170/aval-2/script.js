<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MiniFeed</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #f4f4f7;
      color: #222;
      font-family: Arial, Helvetica, sans-serif;
    }
    header {
      height: 54px;
      background: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 22px;
      box-shadow: 0 1px 5px #00000012;
    }
    .logo { color: #6734d4; font-size: 21px; font-weight: 800; }
    nav { display: flex; gap: 20px; }
    nav a { color: #333; text-decoration: none; font-size: 14px; }
    nav a:hover { color: #6734d4; }

    main { width: min(100% - 28px, 620px); margin: 22px auto; }
    .card {
      background: #fff;
      border-radius: 13px;
      padding: 15px;
      margin-bottom: 16px;
      box-shadow: 0 2px 12px #17132a0d;
    }
    .composer-top, .post-header {
      display: flex;
      align-items: center;
      gap: 11px;
    }
    .avatar {
      width: 38px; height: 38px; border-radius: 50%;
      display: grid; place-items: center; flex: 0 0 38px;
      background: #6734d4; color: #fff; font-weight: 700;
    }
    .user-info { min-width: 0; }
    .user-info strong { display: block; font-size: 14px; }
    .user-info small { display: block; color: #888; font-size: 12px; margin-top: 3px; }
    .composer-input {
      width: 100%; border: 1px solid #e8e5ef; border-radius: 9px;
      padding: 12px; margin: 13px 0 10px; font: inherit; resize: vertical;
      min-height: 65px; outline-color: #6734d4;
    }
    button {
      border: 0; border-radius: 7px; padding: 9px 15px;
      color: #fff; background: #6734d4; cursor: pointer;
      font-weight: 600; font-size: 13px;
    }
    button:hover { background: #5124b4; }
    .composer-actions { display: flex; justify-content: flex-end; }
    .post-text { font-size: 14px; line-height: 1.5; margin: 13px 0 10px; }
    .post-image {
      display: block; width: 100%; max-height: 570px; object-fit: cover;
      border-radius: 9px; background: #111;
    }
    .image-fallback {
      display: none; min-height: 300px; border-radius: 9px;
      color: #fff; background: radial-gradient(circle at 50% 35%, #315d3e, #101412 68%);
      text-align: center; padding: 50px 20px;
    }
    .image-fallback strong { display: block; font-size: clamp(28px, 7vw, 48px); }
    .post-actions { display: flex; gap: 8px; margin-top: 11px; }
    .post-actions button { padding: 8px 13px; }
    .post-actions button.liked { background: #d83258; }
    .comments { margin-top: 12px; border-top: 1px solid #eee; padding-top: 10px; }
    .comment-list p { font-size: 13px; margin: 7px 0; color: #444; }
    .comment-form { display: flex; gap: 8px; margin-top: 9px; }
    .comment-form input {
      flex: 1; min-width: 0; border: 1px solid #e5e2eb;
      border-radius: 7px; padding: 9px; font: inherit;
    }
    footer { text-align: center; color: #888; font-size: 11px; padding: 18px; }

    @media (max-width: 480px) {
      header { padding: 0 14px; }
      main { width: calc(100% - 20px); margin-top: 14px; }
      .card { padding: 12px; }
    }
  </style>
</head>
<body>
  <header>
    <div class="logo">MiniFeed</div>
    <nav>
      <a href="#">Início</a>
      <a href="#">Perfil</a>
    </nav>
  </header>

  <main>
    <section class="card">
      <div class="composer-top">
        <div class="avatar">J</div>
        <div class="user-info">
          <strong>Jonathan</strong>
          <small>O que você está pensando?</small>
        </div>
      </div>
      <textarea id="newPost" class="composer-input" placeholder="Escreva uma publicação..."></textarea>
      <div class="composer-actions">
        <button id="publishBtn">Publicar</button>
      </div>
    </section>

    <section id="feed">
      <article class="card post">
        <div class="post-header">
          <div class="avatar">M</div>
          <div class="user-info">
            <strong>Maria</strong>
            <small>Há 10 minutos</small>
          </div>
        </div>

        <p class="post-text"><strong>Vingadores: Doomsday já vai sair!</strong> 🍿⚡ Quem está animado para esse encontro épico?</p>

        <!-- Imagem fornecida pelo usuário -->
        <img class="post-image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1l0N8zNKCxha5kgyIjx48pcL-_D2FJwpUzcIVuUheiA&amp;s" alt="Pôster de Vingadores: Doomsday"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
        <div class="image-fallback">
          <strong>AVENGERS<br>DOOMSDAY</strong>
          <p>A imagem não carregou. Verifique sua conexão com a internet.</p>
        </div>

        <div class="post-actions">
          <button class="like-btn" type="button">Curtir</button>
          <button class="comment-toggle" type="button">Comentar</button>
        </div>
        <div class="comments" hidden>
          <div class="comment-list"></div>
          <form class="comment-form">
            <input type="text" placeholder="Escreva um comentário..." aria-label="Comentário">
            <button type="submit">Enviar</button>
          </form>
        </div>
      </article>
    </section>
  </main>

  <footer>MiniFeed - Todos os Direitos Reservados</footer>

  <script>
    // Curtidas
    document.addEventListener('click', function (event) {
      if (event.target.classList.contains('like-btn')) {
        const button = event.target;
        const liked = button.classList.toggle('liked');
        button.textContent = liked ? 'Curtido ♥' : 'Curtir';
      }

      // Mostrar ou esconder a área de comentários
      if (event.target.classList.contains('comment-toggle')) {
        const comments = event.target.closest('.post').querySelector('.comments');
        comments.hidden = !comments.hidden;
      }
    });

    // Adicionar comentários
    document.addEventListener('submit', function (event) {
      if (!event.target.classList.contains('comment-form')) return;
      event.preventDefault();
      const input = event.target.querySelector('input');
      const value = input.value.trim();
      if (!value) return;

      const paragraph = document.createElement('p');
      const name = document.createElement('strong');
      name.textContent = 'Você: ';
      paragraph.append(name, document.createTextNode(value));
      event.target.parentElement.querySelector('.comment-list').appendChild(paragraph);
      input.value = '';
    });

    // Publicar um novo texto no feed
    document.getElementById('publishBtn').addEventListener('click', function () {
      const textarea = document.getElementById('newPost');
      const text = textarea.value.trim();
      if (!text) {
        alert('Digite algo antes de publicar.');
        return;
      }

      const post = document.createElement('article');
      post.className = 'card post';

      const header = document.createElement('div');
      header.className = 'post-header';
      header.innerHTML = '<div class="avatar">J</div><div class="user-info"><strong>Jonathan</strong><small>Agora</small></div>';

      const paragraph = document.createElement('p');
      paragraph.className = 'post-text';
      paragraph.textContent = text;

      const actions = document.createElement('div');
      actions.className = 'post-actions';
      actions.innerHTML = '<button class="like-btn" type="button">Curtir</button><button class="comment-toggle" type="button">Comentar</button>';

      const comments = document.createElement('div');
      comments.className = 'comments';
      comments.hidden = true;
      comments.innerHTML = '<div class="comment-list"></div><form class="comment-form"><input type="text" placeholder="Escreva um comentário..." aria-label="Comentário"><button type="submit">Enviar</button></form>';

      post.append(header, paragraph, actions, comments);
      document.getElementById('feed').prepend(post);
      textarea.value = '';
    });
  </script>
</body>
</html>
