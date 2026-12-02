<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hangar do Ernandes | Blog de Jatos e Aviação</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <div class="header-content">
            <span class="badge">MACH 2.0 • AVIAÇÃO EXECUTIVA E MILITAR</span>
            <h1>Hangar do <span>Ernandes</span></h1>
            <p>Engenharia aeronáutica, caças supersônicos, jatos executivos e histórias acima das nuvens.</p>
        </div>
    </header>

    <nav>
        <button class="filtro-btn ativo" data-categoria="todos">Todos</button>
        <button class="filtro-btn" data-categoria="Cacas">Caças & Militares</button>
        <button class="filtro-btn" data-categoria="Executivos">Jatos Executivos</button>
        <button class="filtro-btn" data-categoria="Tecnologia">Propulsão & Tech</button>
    </nav>

    <div class="container">
        <!-- Lista de Posts Renderizada via JavaScript -->
        <main id="lista-posts"></main>

        <!-- Barra Lateral -->
        <aside>
            <div class="widget">
                <h3>Comandante Ernandes</h3>
                <img src="https://unsplash.com" alt="Jato no céu" class="sobre-img">
                <p>Bem-vindo ao meu diário de bordo! Sou o <strong>Ernandes</strong>, entusiasta da aviação a jato, aerodinâmica e velocidade extrema. Aqui compartilho análises técnicas e curiosidades dos céus.</p>
            </div>

            <div class="widget">
                <h3>Novo Relatório de Voo</h3>
                <form id="form-post">
                    <input type="text" id="titulo" placeholder="Título do artigo" required>
                    <select id="categoria" required>
                        <option value="Cacas">Caças & Militares</option>
                        <option value="Executivos">Jatos Executivos</option>
                        <option value="Tecnologia">Propulsão & Tech</option>
                    </select>
                    <textarea id="resumo" rows="3" placeholder="Resumo do post..." required></textarea>
                    <textarea id="conteudo" rows="4" placeholder="Texto completo do artigo..." required></textarea>
                    <button type="submit" class="btn-publicar">Publicar no Blog</button>
                </form>
            </div>
        </aside>
    </div>

    <!-- Modal para leitura completa -->
    <div id="modal-artigo" class="modal">
        <div class="modal-box">
            <span id="fechar-modal" class="fechar">&times;</span>
            <div id="modal-meta" class="post-meta"></div>
            <h2 id="modal-titulo"></h2>
            <p id="modal-texto"></p>
        </div>
    </div>

    <footer>
        <p>&copy; 2026 Hangar do Ernandes — Voando alto na velocidade do som.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
