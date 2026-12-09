
<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechZone - Tecnologia</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header>
        <div class="logo">TechZone</div>

        <nav>
            <a href="#inicio">Início</a>
            <a href="#produtos">Produtos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
        </nav>

        <button id="modoBtn">🌙 Modo escuro</button>
    </header>

    <section class="banner" id="inicio">
        <h1>O futuro da tecnologia começa aqui!</h1>
        <p>Descubra novidades, equipamentos e acessórios tecnológicos.</p>
        <button onclick="mostrarMensagem()">Conheça mais</button>
    </section>

    <section class="produtos" id="produtos">
        <h2>Nossos produtos</h2>

        <input
            type="text"
            id="pesquisa"
            placeholder="Pesquisar produto..."
        >

        <div class="container">

            <div class="card">
                <div class="imagem">⌨️</div>
                <h3>Teclado Gamer</h3>
                <p>Teclado mecânico com iluminação RGB.</p>
                <span>R$ 250,00</span>
                <button onclick="comprar('Teclado Gamer')">
                    Ver produto
                </button>
            </div>

            <div class="card">
                <div class="imagem">🖱️</div>
                <h3>Mouse Gamer</h3>
                <p>Precisão e conforto para seus jogos.</p>
                <span>R$ 150,00</span>
                <button onclick="comprar('Mouse Gamer')">
                    Ver produto
                </button>
            </div>

            <div class="card">
                <div class="imagem">🎧</div>
                <h3>Headset Gamer</h3>
                <p>Áudio de qualidade e microfone integrado.</p>
                <span>R$ 180,00</span>
                <button onclick="comprar('Headset Gamer')">
                    Ver produto
                </button>
            </div>

            <div class="card">
                <div class="imagem">🖥️</div>
                <h3>Monitor</h3>
                <p>Imagem nítida para trabalho e diversão.</p>
                <span>R$ 900,00</span>
                <button onclick="comprar('Monitor')">
                    Ver produto
                </button>
            </div>

        </div>
    </section>

    <section class="sobre" id="sobre">
        <h2>Sobre a TechZone</h2>
        <p>
            Somos uma loja dedicada à tecnologia,
            oferecendo produtos modernos e de qualidade
            para todos os apaixonados por inovação.
        </p>
    </section>

    <section class="contato" id="contato">
        <h2>Entre em contato</h2>

        <form id="formulario">
            <input type="text" id="nome"
                placeholder="Digite seu nome" required>

            <input type="email" id="email"
                placeholder="Digite seu e-mail" required>

            <textarea id="mensagem"
                placeholder="Digite sua mensagem" required></textarea>

            <button type="submit">Enviar mensagem</button>
        </form>

        <p id="resultado"></p>
    </section>

    <footer>
        <p>© 2026 TechZone - Todos os direitos reservados.</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>
