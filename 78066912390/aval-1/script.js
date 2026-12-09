
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Transporte Escolar Natiel</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
    scroll-behavior: smooth;
}

body {
    background: #f3f7f2;
    color: #183c2b;
}

header {
    background: #14532d;
    color: white;
    padding: 22px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

.logo {
    font-size: 23px;
    font-weight: bold;
    color: #ffdf00;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 10px;
    font-weight: bold;
}

nav a:hover {
    color: #ffdf00;
}

.hero {
    background: linear-gradient(120deg, #14532d, #228b45);
    color: white;
    text-align: center;
    padding: 85px 20px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 15px;
}

.hero span {
    color: #ffdf00;
}

.hero p {
    font-size: 18px;
    line-height: 1.7;
}

.btn {
    display: inline-block;
    margin-top: 25px;
    background: #ffdf00;
    color: #14532d;
    padding: 13px 25px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: bold;
}

.container {
    max-width: 1050px;
    margin: auto;
    padding: 60px 20px;
}

.titulo {
    text-align: center;
    font-size: 30px;
    margin-bottom: 30px;
}

.titulo span {
    color: #d4a900;
}

.apresentacao {
    background: white;
    padding: 30px;
    border-radius: 14px;
    border-left: 6px solid #ffdf00;
    box-shadow: 0 5px 20px #0001;
    line-height: 1.8;
}

.bus-image {
    width: 100%;
    max-height: 430px;
    object-fit: cover;
    border-radius: 15px;
    margin-top: 20px;
    box-shadow: 0 5px 20px #0002;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 20px;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 14px;
    text-align: center;
    box-shadow: 0 5px 20px #0001;
    transition: .3s;
}

.card:hover {
    transform: translateY(-6px);
}

.icone {
    font-size: 43px;
    margin-bottom: 12px;
}

.card h3 {
    color: #198044;
    margin-bottom: 12px;
}

.galeria {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

.galeria img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    border-radius: 12px;
}

.motorista {
    background: #14532d;
    color: white;
    text-align: center;
    padding: 65px 20px;
}

.motorista h2 {
    color: #ffdf00;
    font-size: 32px;
    margin-bottom: 20px;
}

.motorista p {
    font-size: 18px;
    line-height: 1.8;
}

footer {
    background: #092e19;
    color: white;
    text-align: center;
    padding: 25px;
}

footer span {
    color: #ffdf00;
}

@media(max-width: 600px) {
    header {
        justify-content: center;
        gap: 15px;
    }

    nav {
        text-align: center;
    }

    .hero h1 {
        font-size: 32px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">🚌 NATIEL ESCOLAR</div>

    <nav>
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#onibus">Ônibus</a>
        <a href="#galeria">Galeria</a>
        <a href="#motorista">Motorista</a>
    </nav>
</header>

<section class="hero" id="inicio">
    <h1>Transporte Escolar <span>Natiel</span></h1>

    <p>
        Levando estudantes com responsabilidade,
        dedicação e compromisso com a educação.
    </p>

    <a href="#sobre" class="btn">Conheça nosso transporte</a>
</section>

<section class="container" id="sobre">
    <h2 class="titulo">Sobre o <span>Transporte</span></h2>

    <div class="apresentacao">
        <p>
            Bem-vindo ao Transporte Escolar Natiel!
            Nosso projeto apresenta um ônibus escolar
            com identidade visual verde e amarela,
            pensado para transportar estudantes.
        </p>

        <p>
            O veículo possui duas portas laterais,
            bancos verdes e amarelos e visual moderno.
            Segurança e responsabilidade são fundamentais
            no transporte de estudantes.
        </p>
    </div>
</section>

<section class="container" id="onibus">
    <h2 class="titulo">Nosso <span>Ônibus Escolar</span></h2>

    <img
        class="bus-image"
        src="https://images.unsplash.com/photo-1502243168797-5d3b9c23b8e9?w=1200"
        alt="Ônibus escolar"
        onerror="this.style.display='none'"
    >

    <div class="cards" style="margin-top:25px">

        <div class="card">
            <div class="icone">💚</div>
            <h3>Cor verde</h3>
            <p>Detalhes verdes na identidade visual do veículo.</p>
        </div>

        <div class="card">
            <div class="icone">💛</div>
            <h3>Cor amarela</h3>
            <p>Amarelo nos detalhes e na decoração do ônibus.</p>
        </div>

        <div class="card">
            <div class="icone">🚪</div>
            <h3>Duas portas</h3>
            <p>Projeto visual com duas portas laterais.</p>
        </div>

        <div class="card">
            <div class="icone">💺</div>
            <h3>Bancos</h3>
            <p>Assentos com cores verde e amarelo.</p>
        </div>

    </div>
</section>

<section class="container" id="galeria">
    <h2 class="titulo">Galeria de <span>Ônibus</span></h2>

    <div class="galeria">
        <img src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=700"
             alt="Ônibus em uma estrada">

        <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=700"
             alt="Ônibus de transporte">

        <img src="https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=700"
             alt="Ônibus rodoviário">
    </div>
</section>

<section class="motorista" id="motorista">
    <h2>Motorista Responsável</h2>

    <p>
        🚌 Nome: <strong>NATIEL</strong>
    </p>

    <p>
        Transporte Escolar
    </p>

    <p>
        Dedicação, responsabilidade e amor pelo transporte!
    </p>
</section>

<footer>
    <p>🚌 <span>TRANSPORTE ESCOLAR NATIEL</span></p>
    <p>Projeto pessoal desenvolvido por Natiel 💚💛</p>
    <p>© 2026 - Todos os direitos reservados.</p>