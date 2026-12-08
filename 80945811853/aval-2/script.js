<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Calculadora de Desconto</title>
    <style>
        body {
            background: linear-gradient(135deg, #00c6ff, #0072ff);
            font-family: Arial;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .card {
            background: white;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            width: 320px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }
        h1 { color: #0072ff; }
        input {
            width: 90%;
            padding: 12px;
            margin: 5px 0;
            border-radius: 10px;
            border: 2px solid #00c6ff;
            font-size: 16px;
            text-align: center;
        }
        button {
            background: #0072ff;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 30px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
        }
        #resultado {
            font-size: 18px;
            font-weight: bold;
            color: #333;
            margin-top: 15px;
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>🛒 Desconto</h1>
        <p>Preço do produto:</p>
        <input type="number" id="preco" placeholder="Ex: 100">
        <p>Desconto (%):</p>
        <input type="number" id="desconto" placeholder="Ex: 20">
        <br><br>
        <button onclick="calcularDesconto()">Calcular</button>
        <p id="resultado"></p>
    </div>

    <script>
        // ALGORITMO DE DESCONTO - OUTRO MODELO
        function calcularDesconto() {
            // 1. ENTRADA
            let preco = Number(document.getElementById("preco").value);
            let desconto = Number(document.getElementById("desconto").value);

            // 2. PROCESSAMENTO
            let valorDesconto = preco * desconto / 100;
            let precoFinal = preco - valorDesconto;

            // 3. SAÍDA
            let msg = "Você economizou: R$ " + valorDesconto + "<br>" +
                      "Preço final: R$ " + precoFinal;

            document.getElementById("resultado").innerHTML = msg;
        }
    </script>
</body>
</html>