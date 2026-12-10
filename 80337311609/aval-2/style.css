<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mini Feed Social</title>
    <style>
        :root {
            --bg-color: #f0f2f5;
            --card-bg: #ffffff;
            --primary: #1877f2;
            --primary-hover: #166fe5;
            --text-main: #1c1e21;
            --text-muted: #65676b;
            --border: #dddfe2;
            --danger: #e41e3f;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        body {
            background-color: var(--bg-color);
            color: var(--text-main);
            padding-bottom: 40px;
        }

        header {
            background-color: var(--card-bg);
            padding: 15px 20px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
            position: sticky;
            top: 0;
            z-index: 100;
            text-align: center;
        }

        header h1 {
            color: var(--primary);
            font-size: 1.5rem;
        }

        .container {
            max-width: 600px;
            margin: 20px auto;
            padding: 0 15px;
        }

        /* Caixa de Criação de Post */
        .create-post {
            background: var(--card-bg);
            border-radius: 8px;
            padding: 16px;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
        }

        .create-post input,
        .create-post textarea {
            width: 100%;
            border: 1px solid var(--border);
            border-radius: 6px;
            padding: 10px;
            margin-bottom: 10px;
            font-size: 0.95rem;
            outline: none;
        }

        .create-post input:focus,
        .create-post textarea:focus {
            border-color: var(--primary);
        }

        .create-post textarea {
            resize: vertical;
            min-height: 80px;
        }

        .btn-publish {
            background-color: var(--primary);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-weight: bold;
            cursor: pointer;
            width: 100%;
            font-size: 1rem;
            transition: background 0.2s;
        }

        .btn-publish:hover {
            background-color: var(--primary-hover);
        }

        /* Cartão de Postagem */
        .post {
            background: var(--card-bg);
            border-radius: 8px;
            padding: 16px;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
            margin-bottom: 16px;
        }

        .post-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: var(--primary);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1.1rem;
            text-transform: uppercase;
        }

        .user-details h3 {
            font-size: 0.95rem;
        }

        .user-details span {
            font-size: 0.8rem;
            color: var(--text-muted);
        }

        .btn-delete {
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            font-size: 0.85rem;
        }

        .btn-delete:hover {
            color: var(--danger);
        }

        .post-content {
            font-size: 1rem;
            line-height: 1.4;
            margin-bottom: 12px;
            white-space: pre-wrap;
        }

        .post-image {
            width: 100%;
            max-height: 400px;
            object-fit: cover;
            border-radius: 6px;
            margin-bottom: 12px;
        }

        /* Ações (Curtir / Comentar) */
        .post-actions {
            display: flex;
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
            padding: 6px 0;
            margin-bottom: 12px;
        }

        .action-btn {
            flex: 1;
            background: none;
            border: none;
            padding: 8px;
            color: var(--text-muted);
            font-weight: 600;
            cursor: pointer;
            border-radius: 4px;
            transition: background 0.2s;
        }

        .action-btn:hover {
            background-color: var(--bg-color);
        }

        .action-btn.liked {
            color: var(--primary);
        }

        /* Área de Comentários */
        .comments-section {
            font-size: 0.9rem;
        }

        .comment-list {
            margin-bottom: 10px;
        }

        .comment-item {
            background-color: var(--bg-color);
            padding: 8px 12px;
            border-radius: 12px;
            margin-bottom: 6px;
        }

        .comment-item strong {
            font-size: 0.85rem;
            display: block;
            margin-bottom: 2px;
        }

        .comment-form {
            display: flex;
            gap: 8px;
        }

        .comment-form input {
            flex: 1;
            border: 1px solid var(--border);
            border-radius: 20px;
            padding: 8px 14px;
            outline: none;
            font-size: 0.85rem;
        }

        .comment-form button {
            background-color: var(--primary);
            color: white;
            border: none;
            border-radius: 20px;
            padding: 0 16px;
            font-weight: bold;
            cursor: pointer;
            font-size: 0.85rem;
        }
    </style>
</head>
<body>

    <header>
        <h1>MiniFeed</h1>
    </header>

    <div class="container">
        <!-- Formulário de Nova Postagem -->
        <div class="create-post">
            <input type="text" id="authorInput" placeholder="Seu nome (ex: Maria Silva)" required>
            <textarea id="contentInput" placeholder="No que você está pensando?"></textarea>
            <input type="url" id="imageInput" placeholder="URL de uma imagem (opcional)">
            <button class="btn-publish" onclick="createPost()">Publicar</button>
        </div>

        <!-- Lista de Postagens -->
        <div id="feed"></div>
    </div>

    <script>
        // Dados iniciais de exemplo caso o localStorage esteja vazio
        const defaultPosts = [
            {
                id: 1,
                author: "Ana Clara",
                time: "Há 2 horas",
                content: "Acabei de finalizar meu primeiro projeto front-end! Muito feliz com o resultado.",
                image: "",
                likes: 5,
                isLiked: false,
                comments: [
                    { author: "João Pedro", text: "Parabéns! Ficou muito bom!" }
                ]
            }
        ];

        // Carrega posts salvos ou usa os padrões
        let posts = JSON.parse(localStorage.getItem('miniFeedPosts')) || defaultPosts;

        function savePosts() {
            localStorage.setItem('miniFeedPosts', JSON.stringify(posts));
        }

        function renderFeed() {
            const feedElement = document.getElementById('feed');
            feedElement.innerHTML = '';

            posts.forEach(post => {
                const initial = post.author.charAt(0);
                const imageHtml = post.image ? `<img src="${post.image}" alt="Imagem do post" class="post-image" onerror="this.style.display='none'">` : '';
                
                const commentsHtml = post.comments.map(c => `
                    <div class="comment-item">
                        <strong>${escapeHTML(c.author)}</strong>
                        <span>${escapeHTML(c.text)}</span>
                    </div>
                `).join('');

                const postElement = document.createElement('div');
                postElement.className = 'post';
                postElement.innerHTML = `
                    <div class="post-header">
                        <div class="user-info">
                            <div class="avatar">${escapeHTML(initial)}</div>
                            <div class="user-details">
                                <h3>${escapeHTML(post.author)}</h3>
                                <span>${post.time}</span>
                            </div>
                        </div>
                        <button class="btn-delete" onclick="deletePost(${post.id})">Excluir</button>
                    </div>
                    <div class="post-content">${escapeHTML(post.content)}</div>
                    ${imageHtml}
                    <div class="post-actions">
                        <button class="action-btn ${post.isLiked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
                            👍 Curtir (${post.likes})
                        </button>
                        <button class="action-btn" onclick="focusComment(${post.id})">
                            💬 Comentar (${post.comments.length})
                        </button>
                    </div>
                    <div class="comments-section">
                        <div class="comment-list">${commentsHtml}</div>
                        <form class="comment-form" onsubmit="addComment(event, ${post.id})">
                            <input type="text" id="comment-input-${post.id}" placeholder="Escreva um comentário..." required>
                            <button type="submit">Enviar</button>