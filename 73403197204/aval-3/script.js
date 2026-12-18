<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aula 02 - Exemplo 03</title>
</head>

<body>

    <form action="">

        <label for="valor1">Informe o 1º valor:</label>
        <input type="text" name="valor1" id="valor1">
        <br>

        <label for="valor2">Informe o 2º valor:</label>
        <input type="text" name="valor2" id="valor2">
        <br>

        <button type="button" id="botaoSomar">
            Somar Valores
        </button>

    </form>

    <script>

        let num1 = document.getElementById("valor1");
        let num2 = document.getElementById("valor2");

        const btnSomar = document.getElementById("botaoSomar");

        btnSomar.addEventListener("click", () => {

            const resultado = Number(num1.value) + Number(num2.value);

            alert(resultado);

        });

    </script>

</body>
</html>
