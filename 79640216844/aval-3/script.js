
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SportGram - Esportes</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>⚽ SportGram</h1>
    <nav>
        <a href="#inicio">Início</a>
        <a href="#feed">Publicações</a>
        <a href="#criar">Criar postagem</a>
    </nav>
</header>

<section class="banner" id="inicio">
    <h2>O esporte conecta o mundo!</h2>
    <p>Compartilhe sua paixão pelo esporte.</p>
</section>

<main>
    <section class="criar" id="criar">
        <h2>Criar publicação</h2>

        <input type="text" id="nome" placeholder="Seu nome">

        <select id="categoria">
            <option value="⚽ Futebol">⚽ Futebol</option>
            <option value="🏀 Basquete">🏀 Basquete</option>
            <option value="🏐 Vôlei">🏐 Vôlei</option>
            <option value="🏎️ Automobilismo">🏎️ Automobilismo</option>
        </select>

        <textarea id="texto" placeholder="O que você quer compartilhar?"></textarea>

        <input type="url" id="imagem" placeholder="Cole o link de uma imagem">

        <button id="publicar">Publicar</button>
    </section>

    <section class="feed" id="feed">
        <h2>Publicações esportivas</h2>
        <div id="listaPosts"></div>
    </section>
</main>

<footer>
    <h2>SportGram ⚽</h2>
    <p>Conectando pessoas através do esporte.</p>
    <p>© 2026 SportGram</p>
</footer>

<script src="script.js"></script>
</body>
</html>
