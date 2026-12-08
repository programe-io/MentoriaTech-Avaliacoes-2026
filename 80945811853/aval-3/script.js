<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Calculadora de IMC</title>
    <style>
        body {
            background: linear-gradient(135deg, #ff9a00, #ff5e00);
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
            width: 330px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }
        h1 { color: #ff5e00; }
        input {
            width: 90%;
            padding: 12px;
            margin: 5px 0;
            border-radius: 10px;
            border: 2px solid #ffb347;
            font-size: 16px;
            text-align: center;
        }
        button {
            background: #ff5e00;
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
        <h1>⚖️ Calculadora de IMC</h1>
        <p>Peso (kg):</p>
        <input type="number" id="peso" placeholder="Ex: 60">
        <p>Altura (m):</p>
        <input type="number" id="altura" placeholder="Ex: 1.65">
        <br><br>
        <button onclick="calcularIMC()">Calcular IMC</button>
        <p id="resultado"></p>
    </div>

    <script>
        // ALGORITMO DE IMC - OUTRO MODELO
        function calcularIMC() {
            // 1. ENTRADA
            let peso = Number(document.getElementById("peso").value);
            let altura = Number(document.getElementById("altura").value);

            // 2. PROCESSAMENTO - fórmula diferente!
            let imc = peso / (altura * altura);
            let imcFormatado = imc.toFixed(1);

            // 3. SAÍDA - com vários IFs encadeados
            let classificacao = "";

            if (imc < 18.5) {
                classificacao = "Abaixo do peso";
            } else if (imc < 25) {
                classificacao = "Peso normal ✅";
            } else if (imc < 30) {
                classificacao = "Sobrepeso";
            } else {
                classificacao = "Obesidade";
            }

            document.getElementById("resultado").innerHTML =
                "Seu IMC é: " + imcFormatado + "<br>" + classificacao;
        }
    </script>
</body>
</html>