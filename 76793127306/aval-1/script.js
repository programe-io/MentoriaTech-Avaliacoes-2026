
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Meu Blog</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Meu Blog</h1>

    <h2>Nova publicação</h2>

    <input type="text" id="titulo" placeholder="Título do artigo">

    <textarea id="conteudo" placeholder="Escreva seu artigo"></textarea>

    <button onclick="adicionarPublicacao()">
        Publicar
    </button>

    <h2>Publicações</h2>

    <div id="publicacoes"></div>

    <script src="script.js"></script>
</body>
</html>
