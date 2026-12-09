<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Instagram Clone</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
</head>
<body>

    <!-- Menu lateral -->
    <aside class="sidebar">
        <h1 class="logo">Instagram</h1>

        <nav>
            <a href="#"><span>⌂</span> Página inicial</a>
            <a href="#"><span>⌕</span> Pesquisa</a>
            <a href="#"><span>◉</span> Explorar</a>
            <a href="#"><span>▶️</span> Reels</a>
            <a href="#"><span>♡</span> Mensagens</a>
            <a href="#"><span>♧</span> Notificações</a>
            <a href="#" id="newPost"><span>⊕</span> Criar publicação</a>
            <a href="#"><span>☻</span> Perfil</a>
        </nav>
    </aside>

    <!-- Conteúdo principal -->
    <main class="container">

        <!-- Stories -->
        <section class="stories" id="stories">
            <div class="story">
                <img src="https://i.pravatar.cc/100?img=12">
                <p>Seu story</p>
            </div>
            <div class="story">
                <img src="https://i.pravatar.cc/100?img=32">
                <p>mariana</p>
            </div>
            <div class="story">
                <img src="https://i.pravatar.cc/100?img=45">
                <p>pedro</p>
            </div>
            <div class="story">
                <img src="https://i.pravatar.cc/100?img=22">
                <p>carolina</p>
            </div>
            <div class="story">
                <img src="https://i.pravatar.cc/100?img=15">
                <p>lucas</p>
            </div>
        </section>

        <!-- Publicações -->
        <section class="feed" id="feed">

            <article class="post">
                <div class="post-header">
                    <img src="https://i.pravatar.cc/100?img=32">
                    <strong>mariana_oficial</strong>
                    <span>•••</span>
                </div>

                <img class="post-image"
                     src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
                     alt="Paisagem de montanhas">

                <div class="post-actions">
                    <button class="like">♡</button>
                    <button class="comment-icon">♧</button>
                    <button>➤</button>
                    <button class="save">♧</button>
                </div>

                <p class="likes">1.245 curtidas</p>
                <p><strong>mariana_oficial</strong> Que lugar maravilhoso! ❤️</p>
                <p class="comments">Ver todos os 35 comentários</p>

                <div class="comment-box">
                    <input type="text" placeholder="Adicione um comentário...">
                    <button class="send-comment">Publicar</button>
                </div>
            </article>

        </section>
    </main>

    <!-- Perfil e sugestões -->
    <aside class="suggestions">
        <div class="my-profile">
            <img src="https://i.pravatar.cc/100?img=12">
            <div>
                <strong>meu_perfil</strong>
                <p>Meu Instagram</p>
            </div>
            <a href="#">Mudar</a>
        </div>

        <h4>Sugestões para você</h4>

        <div class="suggestion">
            <img src="https://i.pravatar.cc/100?img=20">
            <strong>joao_silva</strong>
            <button>Seguir</button>
        </div>

        <div class="suggestion">
            <img src="https://i.pravatar.cc/100?img=25">
            <strong>ana_lima</strong>
            <button>Seguir</button>
        </div>
    </aside>

    <!-- Janela para criar publicação -->
    <div class="modal" id="modal">
        <div class="modal-content">
            <button class="close" id="closeModal">×</button>
            <h2>Criar publicação</h2>

            <input type="text" id="username"
                   placeholder="Nome do usuário">

            <input type="text" id="imageUrl"
                   placeholder="URL da imagem">

            <textarea id="caption"
                      placeholder="Escreva uma legenda..."></textarea>

            <button id="publish">Compartilhar</button>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>