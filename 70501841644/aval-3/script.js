
function calcularIMC() {

    // Receber os dados do paciente
        let nome = document.getElementById("nome").value;
            let peso = Number(document.getElementById("peso").value);
                let altura = Number(document.getElementById("altura").value);

                    // Verificar os campos
                        if (nome === "" || peso <= 0 || altura <= 0) {
                                alert("Preencha todos os campos corretamente!");
                                        return;
                                            }

                                                // Calcular o IMC
                                                    let imc = peso / (altura * altura);

                                                        // Classificar o IMC
                                                            let classificacao;

                                                                if (imc < 18.5) {
                                                                        classificacao = "Abaixo do peso";
                                                                            } else if (imc < 25) {
                                                                                    classificacao = "Peso adequado";
                                                                                        } else if (imc < 30) {
                                                                                                classificacao = "Sobrepeso";
                                                                                                    } else {
                                                                                                            classificacao = "Obesidade";
                                                                                                                }

                                                                                                                    // Exibir o resultado
                                                                                                                        document.getElementById("resultado").innerHTML =
                                                                                                                                "Paciente: " + nome +
                                                                                                                                        "<br>Peso: " + peso + " kg" +
                                                                                                                                                "<br>Altura: " + altura + " m" +
                                                                                                                                                        "<br>IMC: " + imc.toFixed(2) +
                                                                                                                                                                "<br>Classificação: " + classificacao;
                                                                                                                                                                }
                                                                                                                                                                