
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
                            <h1>Controle de IMC</h1>

                                    <form id="formIMC">
                                                <label>Nome do paciente:</label>
                                                            <input type="text" id="nome" required>

                                                                        <label>Peso (kg):</label>
                                                                                    <input type="number" id="peso" step="0.1" required>

                                                                                                <label>Altura (m):</label>
                                                                                                            <input type="number" id="altura" step="0.01" required>

                                                                                                                        <button type="button" onclick="calcularIMC()">
                                                                                                                                        Calcular IMC
                                                                                                                                                    </button>
                                                                                                                                                            </form>

                                                                                                                                                                    <div id="resultado"></div>
                                                                                                                                                                        </div>

                                                                                                                                                                            <script src="script.js"></script>
                                                                                                                                                                            </body>
                                                                                                                                                                            </html>
                                                                                                                                                                            