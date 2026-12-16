<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exemplo JavaScript</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        \}
        .caixa {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            text-align: center;
        \}
        button {
            padding: 10px 20px;
            font-size: 16px;
            cursor: pointer;
            background-color: #3498db;
            color: white;
            border: none;
            border-radius: 5px;
        \}
        button:hover {
            background-color: #2980b9;
        \}
    </style>
</head>
<body>
    <div class="caixa">
        <h1>Contador</h1>
        <p id="numero">0</p>
        <button onclick="somar()">+ Somar</button>
        <button onclick="subtrair()">- Subtrair</button>
    </div>

    <script>
        let contador = 0;

        function somar() {
            contador++;
            document.getElementById("numero").textContent = contador;
        \}

        function subtrair() {
            contador--;
            document.getElementById("numero").textContent = contador;
        \}
    </script>
</body>
</html>
$0