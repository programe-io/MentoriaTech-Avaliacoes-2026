<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Blog Pessoal</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header class="navbar">
        <div class="container nav-content">
            <h1 class="logo">Diário<span>Digital</span></h1>
            <nav class="nav-actions">
                <button id="btn-novo-post" class="btn-primary">+ Novo Post</button>
                <button id="theme-toggle" class="btn-icon" title="Alternar tema">🌙</button>
            </nav>
        </div>
    </header>

    <section class="hero">
        <div class="container">
            <h2>Bem-vindo ao meu espaço na web</h2>
            <p>Compartilhando ideias sobre tecnologia, viagens, livros e o cotidiano.</p>
            
            <div class="filtros" id="filtros-container">
                <button class="filtro-btn active" data-categoria="Todos">Todos</button>
                <button class="filtro-btn" data-categoria="Tecnologia">Tecnologia</button>
                <button class="filtro-btn" data-categoria="Viagens">Viagens</button>
                <button class="filtro-btn" data-categoria="Cotidiano">Cotidiano</button>
            </div>
        </div>
    </section>

    <main class="container">
        <div class="posts-grid" id="posts-container">
            <!-- Os posts serão inseridos aqui pelo JavaScript -->
        </div>
    </main>

    <!-- Modal para ler o post completo -->
    <div id="modal-leitura" class="modal">
        <div class="modal-content">
            <span class="close-btn" id="close-leitura">&times;</span>
            <span id="leitura-categoria" class="badge"></span>
            <h2 id="leitura-titulo"></h2>
            <p id="leitura-data" class="post-date"></p>
            <div id="leitura-texto" class="leitura-corpo"></div>
        </div>
    </div>

    <!-- Modal para criar um novo post -->
    <div id="modal-novo" class="modal">
        <div class="modal-content">
            <span class="close-btn" id="close-novo">&times;</span>
            <h2>Escrever Novo Artigo</h2>
            <form id="form-novo-post">
                <div class="form-group">
                    <label for="titulo">Título</label>
                    <input type="text" id="titulo" required placeholder="Ex: Minha viagem ao Nordeste">
                </div>
                <div class="form-group">
                    <label for="categoria">Categoria</label>
                    <select id="categoria" required>
                        <option value="Tecnologia">Tecnologia</option>
                        <option value="Viagens">Viagens</option>
                        <option value="Cotidiano">Cotidiano</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="resumo">Resumo curto</label>
                    <input type="text" id="resumo" required placeholder="Uma frase sobre o artigo...">
                </div>
                <div class="form-group">
                    <label for="conteudo">Conteúdo completo</label>
                    <textarea id="conteudo" rows="6" required placeholder="Escreva seu texto aqui..."></textarea>
                </div>
                <button type="submit" class="btn-primary w-100">Publicar Post</button>
            </form>
        </div>
    </div>

    <footer>
        <div class="container">
            <p>&copy; 2026 Meu Blog Pessoal. Feito com HTML, CSS e JavaScript.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
