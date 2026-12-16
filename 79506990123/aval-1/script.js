<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Com JavaScript</title>
    <style>
        body {
            background-color: #2c3e50;
            font-family: Arial, sans-serif;
    <html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contador</title>
    <style>
        body {
            background-color: #222;
            font-family: Arial, sans-serif;
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        \}

        h1 {
            color: #fff;
        \}

        #numero {
            font-size: 80px;
            color: #00ff88;
        \}

        button {
            padding: 12px 25px;
            margin: 10px;
            font-size: 18px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        \}

        #mais {
            background-color: #27ae60;
            color: white;
        \}

        #menos {
            background-color: #e74c3c;
            color: white;
        \}
    </style>
</head>
<body>
    <h1>Contador</h1>
    <div id="numero">0</div>
    <button id="mais">+</button>
    <button id="menos">-</button>

    <script>
        let contador = 0;
        const numero = document.getElementById('numero');
        const mais = document.getElementById('mais');
        const menos = document.getElementById('menos');

        mais.addEventListener('click', function() {
            contador++;
            numero.textContent = contador;
        \});

        menos.addEventListener('click', function() {
            contador--;
            numero.textContent = contador;
        \});
    </script>
</body>
</html>
$0        height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        \}

        h1 {
            color: white;
        \}

        #botao {
            padding: 15px 30px;
            font-size: 18px;
            border: none;
            border-radius: 8px;
            background-color: #3498db;
            color: white;
            cursor: pointer;
        \}

        #botao:hover {
            background-color: #2980b9;
        \}

        #resultado {
            color: #2ecc71;
            font-size: 22px;
            margin-top: 20px;
        \}
    </style>
</head>
<body>
    <h1>Clique no botão abaixo!</h1>
    <button id="botao">Clique Aqui</button>
    <div id="resultado"></div>

    <script>
        const botao = document.getElementById('botao');
        const resultado = document.getElementById('resultado');

        botao.addEventListener('click', function() {
            resultado.textContent = '🎉 Você clicou no botão! Funcionou!';
        \});
    </script>
</body>
</html>
$0