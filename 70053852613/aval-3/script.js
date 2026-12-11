
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Controle de IMC</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">

        <h1>🏥 Controle de IMC</h1>
        <p>Calcule seu Índice de Massa Corporal</p>

        <div class="formulario">

            <label>Nome do Paciente:</label>
            <input type="text" id="nome" placeholder="Digite seu nome">

            <label>Peso (kg):</label>
            <input type="number" id="peso" placeholder="Ex: 70">

            <label>Altura (metros):</label>
            <input type="number" id="altura" step="0.01" placeholder="Ex: 1.75">

            <button onclick="calcularIMC()">Calcular IMC</button>

        </div>

        <div id="resultado"></div>

    </div>

    <script src="script.js"></script>

</body>
</html>
