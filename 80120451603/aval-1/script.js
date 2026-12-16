
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Com JavaScript</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        \}

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea, #764ba2);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        \}

        .card {
            background-color: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            text-align: center;
            width: 350px;
        \}

        h1 {
            color: #333;
            margin-bottom: 15px;
        \}

        p {
            color: #666;
            margin-bottom: 25px;
        \}

        button {
            padding: 12px 30px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 30px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
        \}

        button:hover {
            transform: scale(1.1);
        \}
    </style>
</head>
<body>
    <div class="card">
        <h1>🚀 Olá!</h1>
        <p id="texto">Clique no botão!</p>
        <button onclick="mudarTexto()">Clique aqui</button>
    </div>

    <script>
        function mudarTexto() {
            document.getElementById('texto').innerHTML = '🎉 Você clicou! Funcionou!';
        \}
    </script>
</body>
</html>
Ao clicar no botão, o JavaScript muda o texto automaticamente! 😄



$0