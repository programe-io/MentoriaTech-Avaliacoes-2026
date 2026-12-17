
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog do Andreson</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>Blog do Andreson</h1>
    <p>Compartilhando ideias e conhecimentos</p>
</header>

<nav>
    <a href="#inicio">Início</a>
    <a href="#publicacoes">Publicações</a>
    <a href="#sobre">Sobre</a>
</nav>

<section class="banner" id="inicio">
    <h2>Bem-vindo ao Blog do Andreson!</h2>
    <p>Explore conteúdos, novidades e curiosidades.</p>
</section>

<section class="publicar">
    <h2>Criar nova publicação</h2>

    <input type="text" id="titulo" placeholder="Digite o título">

    <textarea id="descricao"
    placeholder="Escreva seu conteúdo"></textarea>

    <input type="url" id="imagem"
    placeholder="Link da imagem (opcional)">

    <button onclick="publicar()">Publicar artigo</button>
</section>

<section id="publicacoes">
    <h2>Últimas publicações</h2>
    <div id="listaPosts" class="posts"></div>
</section>

<section id="sobre">
    <h2>Sobre o Blog</h2>
    <p>
        O Blog do Andreson é um espaço dedicado
        ao compartilhamento de informações,
        conhecimentos e novidades.
    </p>
</section>

<footer>
    <p>© 2026 Blog do Andreson</p>
</footer>

<script src="script.js"></script>

</body>
</html>
