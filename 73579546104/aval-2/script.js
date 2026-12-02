<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chess Arena</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <div class="logo">♟ CHESS ARENA</div>
    <nav>
        <a href="#inicio">Início</a>
        <a href="#desafios">Desafios</a>
        <a href="#jogo">Jogar</a>
        <a href="#ranking">Ranking</a>
    </nav>
</header>

<section class="hero" id="inicio">
    <div class="hero-content">
        <span class="tag">PLATAFORMA DE XADREZ</span>
        <h1>DOMINE O TABULEIRO.<br><span>VENÇA O JOGO.</span></h1>
        <p>Desenvolva suas estratégias, complete desafios e torne-se um mestre do xadrez.</p>
        <a href="#jogo" class="botao">COMEÇAR A JOGAR</a>
    </div>

    <div class="hero-icon">♛</div>
</section>

<main>

<section class="dashboard">
    <div class="stat">
        <span>⭐</span>
        <h2 id="pontos">0</h2>
        <p>Pontuação</p>
    </div>

    <div class="stat">
        <span>🏆</span>
        <h2 id="vitorias">0</h2>
        <p>Vitórias</p>
    </div>

    <div class="stat">
        <span>🎯</span>
        <h2 id="nivel">1</h2>
        <p>Nível</p>
    </div>
</section>

<section id="desafios">
    <h2 class="titulo">CENTRAL DE DESAFIOS</h2>

    <div class="cards">
        <div class="card">
            <span>♙</span>
            <h3>Iniciante</h3>
            <p>Aprenda os fundamentos do xadrez.</p>
            <button onclick="iniciarDesafio('Iniciante')">Iniciar</button>
        </div>

        <div class="card">
            <span>♞</span>
            <h3>Intermediário</h3>
            <p>Desenvolva estratégias e raciocínio.</p>
            <button onclick="iniciarDesafio('Intermediário')">Iniciar</button>
        </div>

        <div class="card">
            <span>♛</span>
            <h3>Avançado</h3>
            <p>Teste suas habilidades estratégicas.</p>
            <button onclick="iniciarDesafio('Avançado')">Iniciar</button>
        </div>
    </div>
</section>

<section id="jogo">
    <h2 class="titulo">ÁREA DE TREINAMENTO</h2>

    <div class="game-panel">
        <div class="game-info">
            <h3>PARTIDA DE TREINAMENTO</h3>
            <p id="status">Escolha uma casa para começar.</p>
            <div class="timer" id="cronometro">05:00</div>
            <button onclick="iniciarJogo()">Iniciar partida</button>
            <button onclick="reiniciarJogo()">Reiniciar</button>
        </div>

        <div id="tabuleiro"></div>
    </div>
</section>

<section id="ranking">
    <h2 class="titulo">RANKING DE JOGADORES</h2>

    <div class="ranking">
        <div>🥇 Jogador Alpha <span>2500 XP</span></div>
        <div>🥈 Mestre Chess <span>2100 XP</span></div>
        <div>🥉 Rei do Tabuleiro <span>1800 XP</span></div>
        <div>⭐ Você <span id="xpRanking">0 XP</span></div>
    </div>
</section>

</main>

<footer>
    <h3>♟ CHESS ARENA</h3>
    <p>Projeto acadêmico de desenvolvimento web.</p>
    <p>HTML • CSS • JavaScript</p>
</footer>

<script src="script.js"></script>
</body>
</html>