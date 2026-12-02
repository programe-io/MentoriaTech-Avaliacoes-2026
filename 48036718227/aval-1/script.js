
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Site</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            background: #0f172a;
            color: white;
        }

        header {
            background: #1e293b;
            padding: 20px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        header h1 {
            color: #38bdf8;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin-left: 20px;
        }

        nav a:hover {
            color: #38bdf8;
        }

        .inicio {
            min-height: 80vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 30px;
        }

        .inicio h2 {
            font-size: 45px;
            margin-bottom: 20px;
        }

        .inicio p {
            color: #cbd5e1;
            font-size: 18px;
            margin-bottom: 30px;
        }

        button {
            background: #38bdf8;
            color: #0f172a;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
        }

        button:hover {
            background: #0ea5e9;
        }

        section {
            padding: 60px 8%;
            text-align: center;
        }

        footer {
            background: #1e293b;
            padding: 25px;
            text-align: center;
            color: #94a3b8;
        }
    </style>
</head>

<body>

    <header>
        <h1>MeuSite</h1>

        <nav>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
        </nav>
    </header>

    <main>
        <div class="inicio" id="inicio">
            <h2>Bem-vindo ao meu site!</h2>
            <p>Um espaço moderno criado especialmente para você.</p>
            <button onclick="mostrarMensagem()">
                Saiba mais
            </button>
        </div>

        <section id="sobre">
            <h2>Sobre nós</h2>
            <p>Este é o espaço para apresentar seu projeto, empresa ou ideia.</p>
        </section>

        <section id="contato">
            <h2>Contato</h2>
            <p>Entre em contato conosco!</p>
        </section>
    </main>

    <footer>
        <p>© 2026 MeuSite - Todos os direitos reservados.</p>
    </footer>

    <script>
        function mostrarMensagem() {
            alert("Obrigado por visitar meu site!");
        }
    </script>

</body>
</html>
