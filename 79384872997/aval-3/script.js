!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Calculadora JavaScript</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #e9eef5;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        \}

        .calculadora {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 5px 15px #999;
            width: 300px;
            text-align: center;
        \}

        input, select, button {
            width: 100%;
            padding: 12px;
            margin: 8px 0;
            box-sizing: border-box;
        \}

        button {
            background: #007bff;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
        \}

        button:hover {
            background: #0056b3;
        \}

        #resultado {
            font-size: 20px;
            color: #008000;
            font-weight: bold;
        \}
    </style>
</head>

<body>

    <div class="calculadora">

        <h2>Minha Calculadora</h2>

        <input type="number" id="numero1" placeholder="Primeiro número">

        <select id="operacao">
            <option value="+">Adição (+)</option>
            <option value="-">Subtração (-)</option>
            <option value="*">Multiplicação (*)</option>
            <option value="/">Divisão (/)</option>
        </select>

        <input type="number" id="numero2" placeholder="Segundo número">

        <button onclick="calcular()">Calcular</button>

        <p id="resultado">Resultado: </p>

    </div>

    <script>
        function calcular() {

            let n1 = parseFloat(document.getElementById("numero1").value);
            let n2 = parseFloat(document.getElementById("numero2").value);

            let operacao = document.getElementById("operacao").value;

            let resultado;

            if (isNaN(n1) || isNaN(n2)) {
                resultado = "Digite os dois números!";
            \} 
            else {
                switch (operacao) {

                    case "+":
                        resultado = n1 + n2;
                        break;

                    case "-":
                        resultado = n1 - n2;
                        break;

                    case "*":
                        resultado = n1 * n2;
                        break;

                    case "/":
                        resultado = n2 !== 0
                            ? n1 / n2
                            : "Não é possível dividir por zero!";
                        break;
                \}
            \}

            document.getElementById("resultado").innerHTML =
                "Resultado: " + resultado;
        \}
    </script>

</body>
</html>$0