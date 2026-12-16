
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora de IMC</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f0f4f8;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .container {
            background: white;
            padding: 30px;
            border-radius: 12px;
            width: 350px;
            box-shadow: 0 4px 15px #0002;
        }

        h2 {
            text-align: center;
            color: #2563eb;
        }

        input {
            width: 100%;
            padding: 12px;
            margin: 8px 0 15px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 6px;
        }

        button {
            width: 100%;
            padding: 12px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 16px;
        }

        button:hover {
            background: #1d4ed8;
        }

        #resultado {
            margin-top: 20px;
            padding: 15px;
            border-radius: 8px;
            background: #eff6ff;
            display: none;
        }
    </style>
</head>

<body>

<div class="container">

    <h2>Calculadora de IMC</h2>

    <label>Nome do Paciente:</label>
    <input type="text" id="nome" placeholder="Digite o nome">

    <label>Peso (kg):</label>
    <input type="number" id="peso" placeholder="Ex: 70" step="0.1">

    <label>Altura (metros):</label>
    <input type="number" id="altura" placeholder="Ex: 1.75" step="0.01">

    <button onclick="calcularIMC()">Calcular IMC</button>

    <div id="resultado"></div>

</div>

<script>
    function calcularIMC() {

        const nome = document.getElementById("nome").value.trim();
        const peso = parseFloat(document.getElementById("peso").value);
        const altura = parseFloat(document.getElementById("altura").value);

        if (nome === "" || isNaN(peso) || isNaN(altura)
            || peso <= 0 || altura <= 0) {

            alert("Preencha todos os campos corretamente!");
            return;
        }

        // Cálculo do IMC
        const imc = peso / (altura * altura);

        let classificacao = "";
        let informacao = "";

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
            informacao = "O resultado indica peso abaixo da faixa de referência para adultos.";
        }
        else if (imc < 25) {
            classificacao = "Peso adequado";
            informacao = "O resultado está na faixa de referência de IMC para adultos.";
        }
        else if (imc < 30) {
            classificacao = "Sobrepeso";
            informacao = "O resultado indica IMC na faixa de sobrepeso para adultos.";
        }
        else if (imc < 35) {
            classificacao = "Obesidade grau I";
            informacao = "O resultado indica IMC na faixa de obesidade grau I.";
        }
        else if (imc < 40) {
            classificacao = "Obesidade grau II";
            informacao = "O resultado indica IMC na faixa de obesidade grau II.";
        }
        else {
            classificacao = "Obesidade grau III";
            informacao = "O resultado indica IMC na faixa de obesidade grau III.";
        }

        // Exibição do resultado
        const resultado = document.getElementById("resultado");

        resultado.style.display = "block";

        resultado.innerHTML = `
            <h3>Resultado do Paciente</h3>

            <p><strong>Nome:</strong> ${nome.replace(/[&<>"']/g, c => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            })[c])}</p>

            <p><strong>Peso:</strong> ${peso} kg</p>

            <p><strong>Altura:</strong> ${altura} m</p>

            <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>

            <p><strong>Classificação:</strong> ${classificacao}</p>

            <p>${informacao}</p>

            <small>
                O IMC é um indicador de triagem e não substitui
                uma avaliação individual feita por profissional de saúde.
            </small>
        `;
    }
</script>

</body>
</html>
