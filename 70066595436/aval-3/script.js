<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Link Personalizado</title>

    <style>
        body {
            background: linear-gradient(135deg, #090979, #00d4ff);
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .container {
            background: rgba(255, 255, 255, 0.15);
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.4);
            backdrop-filter: blur(10px);
        }

        h1 {
            color: white;
            font-size: 32px;
            text-shadow: 2px 2px 5px black;
        }

        p {
            color: #eee;
            font-size: 16px;
        }

        .botao {
            display: inline-block;
            padding: 15px 30px;
            background: #00ff88;
            color: #000;
            text-decoration: none;
            font-weight: bold;
            border-radius: 30px;
            transition: 0.4s;
            box-shadow: 0 0 15px #00ff88;
        }

        .botao:hover {
            background: #ffffff;
            transform: scale(1.1);
            box-shadow: 0 0 30px #00ff88;
        }
    </style>
</head>

<body>

    <div class="container">
        <h1>🚀 Bem-vindo!</h1>
        <p>Este é um link personalizado com CSS.</p>

        <a href="https://www.google.com"
           class="botao"
           target="_blank">
           CLIQUE AQUI
        </a>
    </div>

</body>
</html>