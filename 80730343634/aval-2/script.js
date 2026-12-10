<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lamine Yamal | Football Star</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #071b42, #8b102c);
    color: white;
    min-height: 100vh;
    transition: 0.4s;
}

header {
    padding: 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(0,0,0,0.35);
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #ffcf35;
}

nav button {
    padding: 10px 16px;
    margin: 4px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    font-weight: bold;
    background: #ffcf35;
    color: #111;
}

nav button:hover {
    transform: scale(1.08);
    background: white;
}

.container {
    max-width: 1100px;
    margin: auto;
    padding: 50px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 50px;
    flex-wrap: wrap;
}

.photo {
    width: 350px;
    max-width: 100%;
    border-radius: 25px;
    box-shadow: 0 10px 35px rgba(0,0,0,0.5);
    transition: 0.4s;
}

.photo:hover {
    transform: scale(1.04);
}

.content {
    max-width: 500px;
}

.content h1 {
    font-size: 52px;
    margin-bottom: 15px;
    color: #ffcf35;
}

.content h2 {
    margin-bottom: 20px;
    font-size: 23px;
}

.content p {
    font-size: 17px;
    line-height: 1.7;
    margin-bottom: 20px;
}

.buttons {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

.action {
    border: none;
    border-radius: 10px;
    padding: 14px 20px;
    background: #ffcf35;
    color: #111;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.action:hover {
    background: white;
    transform: translateY(-4px);
}

#resultado {
    margin-top: 25px;
    padding: 20px;
    border-radius: 12px;
    background: rgba(0,0,0,0.35);
    display: none;
    line-height: 1.7;
}

footer {
    text-align: center;
    padding: 25px;
    background: rgba(0,0,0,0.4);
    margin-top: 30px;
}

.light {
    background: linear-gradient(135deg, #e9e9e9, #aab9df);
    color: #111;
}

.light header,
.light footer {
    background: rgba(255,255,255,0.7);
}

.light #resultado {
    background: rgba(255,255,255,0.7);
}

@media(max-width: 700px) {
    header {
        flex-direction: column;
        gap: 15px;
    }

    .content h1 {
        font-size: 38px;
    }

    .container {
        text-align: center;
    }

    .buttons {
        justify-content: center;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">⚽ FOOTBALL STAR</div>

    <nav>
        <button onclick="inicio()">Início</button>
        <button onclick="sobre()">Sobre</button>
        <button onclick="tema()">Mudar tema</button>
    </nav>
</header>

<main class="container">

    <img
        class="photo"
        src="https://commons.wikimedia.org/wiki/Special:FilePath/Lamine_Yamal_in_2025.jpg"
        alt="Lamine Yamal"
    >

    <section class="content">

        <h1>LAMINE YAMAL</h1>

        <h2>⭐ A nova geração do futebol</h2>

        <p>
            Lamine Yamal é um dos grandes talentos do futebol mundial.
            Com velocidade, habilidade e criatividade, encanta os
            torcedores dentro de campo.
        </p>

        <div class="buttons">

            <button class="action" onclick="sobre()">
                Sobre o jogador
            </button>

            <button class="action" onclick="curiosidades()">
                Curiosidades
            </button>

            <button class="action" onclick="mensagem()">
                Mensagem especial
            </button>

        </div>

        <div id="resultado"></div>

    </section>
</main>

<footer>
    <p>⚽ Site criado para fãs de Lamine Yamal</p>
    <p>Visitas nesta sessão: <span id="visitas">0</span></p>
</footer>

<script>

let contador = 0;

function mostrar(texto) {
    const caixa = document.getElementById("resultado");

    caixa.style.display = "block";
    caixa.innerHTML = texto;

    contador++;
    document.getElementById("visitas").textContent = contador;
}

function sobre() {
    mostrar(`
        <h2>🏆 Sobre Lamine Yamal</h2>
        <p><strong>Nome:</strong> Lamine Yamal Nasraoui Ebana</p>
        <p><strong>Nascimento:</strong> 13 de julho de 2007</p>
        <p><strong>Clube:</strong> FC Barcelona</p>
        <p><strong>Posição:</strong> Atacante / Ponta-direita</p>
        <p><strong>Seleção:</strong> Espanha</p>
    `);
}

function curiosidades() {
    mostrar(`
        <h2>🔥 Curiosidades</h2>
        <p>⚽ É conhecido por seu drible e criatividade.</p>
        <p>🏆 Conquistou a Eurocopa de 2024 com a Espanha.</p>
        <p>⭐ Recebeu o prêmio Golden Boy em 2024.</p>
        <p>🔵🔴 É jogador do Barcelona.</p>
    `);
}

function mensagem() {
    mostrar(`
        <h2>👑 Lamine Yamal!</h2>
        <p>O talento abre portas, mas a dedicação constrói uma lenda!</p>
        <p>🔥 O futuro do futebol está em boas mãos!</p>
    `);
}

function tema() {
    document.body.classList.toggle("light");
}

function inicio() {
    document.getElementById("resultado").style.display = "none";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

</script>

</body>
</html>