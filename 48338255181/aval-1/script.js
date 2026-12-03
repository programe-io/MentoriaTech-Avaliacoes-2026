
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML, CSS e JavaScript</title>

    <style>
        body {
            background: linear-gradient(135deg, #141e30, #243b55);
            font-family: Arial, sans-serif;
            color: white;
            text-align: center;
            margin: 0;
            padding: 50px 20px;
        }

        h1 {
            color: #00d4ff;
            font-size: 40px;
        }

        p {
            font-size: 20px;
        }

        button {
            background-color: #00d4ff;
            color: #141e30;
            border: none;
            padding: 15px 30px;
            border-radius: 10px;
            font-size: 18px;
            cursor: pointer;
            transition: 0.3s;
        }

        button:hover {
            background-color: white;
            transform: scale(1.1);
        }
    </style>
</head>

<body>

    <h1>Bem-vindo ao HTML!</h1>

    <p id="mensagem">
        Esta é minha primeira página com HTML, CSS e JavaScript.
    </p>

    <button onclick="mudarMensagem()">
        Clique aqui!
    </button>

    <script>
        function mudarMensagem() {
            document.getElementById("mensagem").innerHTML =
                "Parabéns! Você está aprendendo JavaScript! 🚀";

            document.body.style.background =
                "linear-gradient(135deg, #11998e, #38ef7d)";
        }
    </script>

</body>
</html>
