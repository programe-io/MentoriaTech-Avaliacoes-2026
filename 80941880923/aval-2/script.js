<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Programa em JavaScript</title>
                <style>
                        body {
                                    font-family: Arial;
                                                background-color: #1f2937;
                                                            color: white;
                                                                        text-align: center;
                                                                                    padding: 40px;
                                                                                            }
                                                                                                    button {
                                                                                                                padding: 10px 20px;
                                                                                                                            font-size: 17px;
                                                                                                                                        background-color: #10b981;
                                                                                                                                                    border: none;
                                                                                                                                                                border-radius: 8px;
                                                                                                                                                                            cursor: pointer;
                                                                                                                                                                                    }
                                                                                                                                                                                        </style>
                                                                                                                                                                                        </head>
                                                                                                                                                                                        <body>
                                                                                                                                                                                            <h1>Calculadora de soma</h1>
                                                                                                                                                                                                <p>Digite os dois números:</p>
                                                                                                                                                                                                    <input type="number" id="numero1" placeholder="Primeiro número">
                                                                                                                                                                                                        <br><br>
                                                                                                                                                                                                            <input type="number" id="numero2" placeholder="Segundo número">
                                                                                                                                                                                                                <br><br>
                                                                                                                                                                                                                    <button onclick="somar()">Calcular!</button>
                                                                                                                                                                                                                        <h3 id="resposta"></h3>

                                                                                                                                                                                                                            <script>
                                                                                                                                                                                                                                    function somar(){
                                                                                                                                                                                                                                                let n1 = Number(document.getElementById("numero1").value);
                                                                                                                                                                                                                                                            let n2 = Number(document.getElementById("numero2").value);
                                                                                                                                                                                                                                                                        let resultado = n1 + n2;
                                                                                                                                                                                                                                                                                    document.getElementById("resposta").innerHTML = `O resultado da soma é: ${resultado}`;
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                </script>
                                                                                                                                                                                                                                                                                                </body>
                                                                                                                                                                                                                                                                                                </html>
                                                                                                                                                                                                                                                                                                