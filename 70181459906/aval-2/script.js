

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Genius - Jogo da Memória</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>🎮 GENIUS</h1>
        <p>Memorize a sequência e tente acertar!</p>

        <h2 id="nivel">Nível: 0</h2>

        <div class="tabuleiro">
            <button class="cor verde" data-cor="verde"></button>
            <button class="cor vermelho" data-cor="vermelho"></button>
            <button class="cor amarelo" data-cor="amarelo"></button>
            <button class="cor azul" data-cor="azul"></button>
        </div>

        <p id="mensagem">Clique em iniciar para jogar!</p>

        <button id="iniciar">Começar jogo</button>
    </div>

    <script src="script.js"></script>
</body>
</html>
