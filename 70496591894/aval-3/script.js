<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
        <title>Controle de IMC</title>
        </head>
        <body>

            <h1>Controle de IMC do Paciente</h1>

                <label>Nome do paciente:</label>
                    <input type="text" id="nome" placeholder="Digite seu nome">

                        <br><br>

                            <label>Peso (kg):</label>
                                <input type="number" id="peso" placeholder="Digite seu peso">

                                    <br><br>

                                        <label>Altura (m):</label>
                                            <input type="number" id="altura" step="0.01" placeholder="Digite sua altura">

                                                <br><br>

                                                    <button onclick="calcularIMC()">Calcular IMC</button>

                                                        <h2 id="resultado"></h2>

                                                            <script>
                                                                    function calcularIMC() {

                                                                                // Receber os dados do paciente
                                                                                            let nome = document.getElementById("nome").value;
                                                                                                        let peso = Number(document.getElementById("peso").value);
                                                                                                                    let altura = Number(document.getElementById("altura").value);

                                                                                                                                // Verificar os dados
                                                                                                                                            if (nome === "" || peso <= 0 || altura <= 0) {
                                                                                                                                                            alert("Preencha todos os campos corretamente!");
                                                                                                                                                                            return;
                                                                                                                                                                                        }

                                                                                                                                                                                                    // Calcular o IMC
                                                                                                                                                                                                                let imc = peso / (altura * altura);

                                                                                                                                                                                                                            let classificacao;

                                                                                                                                                                                                                                        // Classificar o IMC (referência para adultos)
                                                                                                                                                                                                                                                    if (imc < 18.5) {
                                                                                                                                                                                                                                                                    classificacao = "Abaixo do peso";
                                                                                                                                                                                                                                                                                } else if (imc < 25) {
                                                                                                                                                                                                                                                                                                classificacao = "Peso normal";
                                                                                                                                                                                                                                                                                                            } else if (imc < 30) {
                                                                                                                                                                                                                                                                                                                            classificacao = "Sobrepeso";
                                                                                                                                                                                                                                                                                                                                        } else if (imc < 35) {
                                                                                                                                                                                                                                                                                                                                                        classificacao = "Obesidade grau I";
                                                                                                                                                                                                                                                                                                                                                                    } else if (imc < 40) {
                                                                                                                                                                                                                                                                                                                                                                                    classificacao = "Obesidade grau II";
                                                                                                                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                                                                                                                                classificacao = "Obesidade grau III";
                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                                        // Exibir as informações
                                                                                                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("resultado").innerHTML =
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "Paciente: " + nome +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "<br>Peso: " + peso + " kg" +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "<br>Altura: " + altura + " m" +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "<br>IMC: " + imc.toFixed(2) +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    "<br>Classificação: " + classificacao;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </script>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </body>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </html>