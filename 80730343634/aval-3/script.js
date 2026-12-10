<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Neymar Jr - Lenda do Futebol</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #064b2b, #071d12);
    color: white;
    transition: 0.4s;
}

header {
    padding: 22px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #052d1c;
    flex-wrap: wrap;
    gap: 15px;
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #f5d328;
}

nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

nav button {
    border: none;
    padding: 11px 16px;
    border-radius: 20px;
    background: #f5d328;
    font-weight: bold;
    cursor: pointer;
}

nav button:hover {
    background: white;
    transform: scale(1.05);
}

.hero {
    max-width: 1150px;
    margin: auto;
    min-height: 80vh;
    padding: 50px 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 55px;
    flex-wrap: wrap;
}

.foto {
    width: 370px;
    max-width: 100%;
    height: 460px;
    object-fit: cover;
    border-radius: 25px;
    border: 3px solid #f5d328;
    box-shadow: 0 15px 40px #0008;
}

.info {
    max-width: 520px;
}

.info h1 {
    font-size: clamp(40px, 7vw, 65px);
    color: #f5d328;
    margin-bottom: 12px;
}

.info h2 {
    margin-bottom: 20px;
}

.info p {
    font-size: 18px;
    line-height: 1.7;
    margin-bottom: 25px;
}

.botoes {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.btn {
    background: #f5d328;
    border: none;
    padding: 14px 20px;
    border-radius: 10px;
    cursor: pointer;
    font-weight: bold;
    font-size: 15px;
    transition: 0.3s;
}

.btn:hover {
    background: white;
    transform: translateY(-4px);
}

#painel {
    display: none;
    margin-top: 25px;
    padding: 22px;
    background: #ffffff18;
    border-left: 5px solid #f5d328;
    border-radius: 12px;
    line-height: 1.8;
}

#painel h2 {
    color: #f5d328;
}

.cards {
    padding: 40px 20px;
    text-align: center;
    background: #031b11;
}

.cards h2 {
    color: #f5d328;
    font-size: 32px;
    margin-bottom: 25px;
}

.card-lista {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
}

.card {
    background: #ffffff12;
    padding: 25px;
    width: 220px;
    border-radius: 15px;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-8px);
}

.card h3 {
    color: #f5d328;
    margin-bottom: 10px;
}

footer {
    text-align: center;
    padding: 25px;
    background: #02150c;
}

.light {
    background: #e8f4eb;
    color: #111;
}

.light header,
.light .cards,
.light footer {
    background: #c8dfce;
}

.light .card,
.light #painel {
    background: #ffffff;
    color: #111;
}

@media(max-width: 700px) {
    header {
        justify-content: center;
    }

    .hero {
        text-align: center;
    }

    .foto {
        height: 350px;
        width: 280px;
    }

    .botoes {
        justify-content: center;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">⚽ NEYMAR JR</div>

    <nav>
        <button onclick="inicio()">Início</button>
        <button onclick="perfil()">Perfil</button>
        <button onclick="trocarTema()">Tema</button>
    </nav>
</header>

<section class="hero">

    <img
      class="foto"
      src="https://commons.wikimedia.org/wiki/Special:FilePath/Neymar_Jr_Portrait_(149008871).jpeg"
      alt="Foto de Neymar Jr."
    >

    <div class="info">
        <h1>NEYMAR JR.</h1>
        <h2>🇧🇷 O menino que encantou o mundo!</h2>

        <p>
            Neymar Jr. é um dos jogadores brasileiros mais
            conhecidos do futebol mundial. Famoso por seus
            dribles, velocidade, criatividade e habilidade
            com a bola.
        </p>

        <div class="botoes">
            <button class="btn" onclick="perfil()">👤 Perfil</button>
            <button class="btn" onclick="titulos()">🏆 Títulos</button>
            <button class="btn" onclick="curiosidades()">🔥 Curiosidades</button>
            <button class="btn" onclick="mensagem()">⭐ Mensagem</button>
        </div>

        <div id="painel"></div>
    </div>
</section>

<section class="cards">
    <h2>CARREIRA DO CRAQUE</h2>

    <div class="card-lista">

        <div class="card">
            <h3>🇧🇷 Brasil</h3>
            <p>Seleção brasileira</p>
        </div>

        <div class="card">
            <h3>⚽ Santos</h3>
            <p>Onde começou a brilhar</p>
        </div>

        <div class="card">
            <h3>🔵 Barcelona</h3>
            <p>Uma carreira histórica</p>
        </div>

        <div class="card">
            <h3>🇫🇷 PSG</h3>
            <p>Uma grande passagem europeia</p>
        </div>

    </div>
</section>

<footer>
    <p>⚽ Site de fã - Neymar Jr.</p>
    <p>Feito com HTML, CSS e JavaScript</p>
</footer>

<script>

const painel = document.getElementById("painel");

function mostrar(conteudo) {
    painel.innerHTML = conteudo;
    painel.style.display = "block";
    painel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function perfil() {
    mostrar(`
        <h2>👤 Perfil do jogador</h2>
        <p><b>Nome:</b> Neymar da Silva Santos Júnior</p>
        <p><b>Nascimento:</b> 5 de fevereiro de 1992</p>
        <p><b>Nacionalidade:</b> Brasileira</p>
        <p><b>Posição:</b> Atacante</p>
        <p><b>Clube:</b> Santos FC</p>
        <p><b>Seleção:</b> Brasil</p>
    `);
}

function titulos() {
    mostrar(`
        <h2>🏆 Grandes conquistas</h2>
        <p>🥇 Medalha de ouro olímpica em 2016.</p>
        <p>🏆 Champions League 2014/15.</p>
        <p>🏆 Libertadores 2011.</p>
        <p>🏆 Copa das Confederações 2013.</p>
        <p>🏆 Diversos títulos nacionais e internacionais.</p>
    `);
}

function curiosidades() {
    mostrar(`
        <h2>🔥 Curiosidades</h2>
        <p>⚽ É conhecido por seus dribles incríveis.</p>
        <p>🌟 Foi revelado pelo Santos.</p>
        <p>🇧🇷 É o maior artilheiro da seleção brasileira masculina segundo a contagem oficial da FIFA.</p>
        <p>🏅 Conquistou o ouro olímpico com o Brasil em 2016.</p>
    `);
}

function mensagem() {
    mostrar(`
        <h2>⭐ Neymar Jr.</h2>
        <p>
        "O talento faz a diferença, mas a dedicação
        transforma sonhos em realidade!"
        </p>
        <h2>🇧🇷 Pra cima, Ney!</h2>
    `);
}

function trocarTema() {
    document.body.classList.toggle("light");
}

function inicio() {
    painel.style.display = "none";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

</script>

</body>