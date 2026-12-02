<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notas & Acordes | Blog de Música por Mannuella Aparecida</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>🎧 Notas & Acordes</h1>
        <p>O universo da música sob o olhar de <strong>Mannuella Aparecida</strong></p>
    </header>

    <nav>
        <a href="#inicio">Início</a>
        <a href="#resenhas">Resenhas</a>
        <a href="#playlists">Playlists</a>
        <a href="#sobre">Sobre Mim</a>
    </nav>

    <div class="container" id="inicio">
        <main>
            <article class="post" id="resenhas">
                <span class="post-tag">Resenha de Álbum</span>
                <h2>Os Melhores Lançamentos do Mês que Você Precisa Ouvir</h2>
                <p class="post-meta">Publicado por Mannuella Aparecida • 02 de Dezembro de 2026</p>
                <p>
                    A cena musical continua surpreendendo com misturas inovadoras de ritmos. Neste post, separei os álbuns e EPs mais marcantes das últimas semanas.
                </p>
                <p class="texto-completo" style="display: none; margin-top: 10px;">
                    Entre os destaques estão produções independentes que resgatam sintetizadores dos anos 80 combinados com letras intimistas. Vale a pena ouvir do início ao fim no modo aleatório desativado!
                </p>
                <div class="post-actions">
                    <a href="#" class="read-more">Ler artigo completo →</a>
                    <button class="btn-like">❤️ Curtir (<span class="like-count">12</span>)</button>
                </div>
            </article>

            <article class="post">
                <span class="post-tag">Curiosidades</span>
                <h2>Como o Vinil Voltou a Conquistar a Nova Geração</h2>
                <p class="post-meta">Publicado por Mannuella Aparecida • 28 de Novembro de 2026</p>
                <p>
                    Mesmo na era do streaming instantâneo, os discos de vinil batem recordes de vendas em todo o mundo.
                </p>
                <p class="texto-completo" style="display: none; margin-top: 10px;">
                    O ritual de tirar o disco da capa, colocar a agulha e apreciar a arte gráfica em tamanho grande cria uma conexão emocional que o digital não substitui.
                </p>
                <div class="post-actions">
                    <a href="#" class="read-more">Ler artigo completo →</a>
                    <button class="btn-like">❤️ Curtir (<span class="like-count">8</span>)</button>
                </div>
            </article>
        </main>

        <aside id="sobre">
            <div class="author-box">
                <h3>Sobre a Autora</h3>
                <p>
                    Olá! Eu sou a <strong>Mannuella Aparecida</strong>, apaixonada por música, descobertas sonoras e boas histórias por trás de cada canção.
                </p>
            </div>

            <div class="playlist-box" id="playlists">
                <h3>🎵 Top 5 da Semana</h3>
                <input type="text" id="busca-musica" placeholder="Filtrar música na lista...">
                <ul id="lista-playlist">
                    <li>1. Midnight City - M83</li>
                    <li>2. Dreams - Fleetwood Mac</li>
                    <li>3. The Less I Know The Better - Tame Impala</li>
                    <li>4. Evidências - Chitãozinho & Xororó</li>
                    <li>5. Blinding Lights - The Weeknd</li>
                </ul>

                <form id="form-musica" style="margin-top: 15px;">
                    <input type="text" id="nova-musica" placeholder="Sugerir uma música..." required>
                    <button type="submit">Adicionar</button>
                </form>
            </div>
        </aside>
    </div>

    <footer>
        <p>&copy; <span id="ano-atual">2026</span> Notas & Acordes. Desenvolvido e escrito por <span>Mannuella Aparecida</span>.</p>
    </footer>

    <!-- Conectando o arquivo JavaScript -->
    <script src="script.js"></script>
</body>
</html>
