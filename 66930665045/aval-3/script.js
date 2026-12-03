
function validarDados(peso, altura) {

    if (peso <= 0 || !Number.isFinite(peso)) {
            throw new Error("Informe um peso válido.");
                }

                    if (altura <= 0 || !Number.isFinite(altura)) {
                            throw new Error("Informe uma altura válida.");
                                }
                                }

                                function calcularIMC() {

                                    try {

                                            let peso = Number(document.getElementById("peso").value);
                                                    let altura = Number(document.getElementById("altura").value);

                                                            validarDados(peso, altura);

                                                                    let imc = peso / (altura * altura);

                                                                            let classificacao = "";

                                                                                    if (imc < 18.5) {
                                                                                                classificacao = "Abaixo do peso";
                                                                                                        }
                                                                                                                else if (imc < 25) {
                                                                                                                            classificacao = "Peso normal";
                                                                                                                                    }
                                                                                                                                            else if (imc < 30) {
                                                                                                                                                        classificacao = "Sobrepeso";
                                                                                                                                                                }
                                                                                                                                                                        else if (imc < 35) {
                                                                                                                                                                                    classificacao = "Obesidade grau I";
                                                                                                                                                                                            }
                                                                                                                                                                                                    else if (imc < 40) {
                                                                                                                                                                                                                classificacao = "Obesidade grau II";
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                else {
                                                                                                                                                                                                                                            classificacao = "Obesidade grau III";
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                            document.getElementById("resultado").innerHTML = `
                                                                                                                                                                                                                                                                        Seu IMC é: <strong>${imc.toFixed(2)}</strong>
                                                                                                                                                                                                                                                                                    <br>
                                                                                                                                                                                                                                                                                                Classificação: <strong>${classificacao}</strong>
                                                                                                                                                                                                                                                                                                        `;

                                                                                                                                                                                                                                                                                                            } catch (erro) {

                                                                                                                                                                                                                                                                                                                    document.getElementById("resultado").textContent = erro.message;

                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        