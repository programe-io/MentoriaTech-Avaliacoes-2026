
function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();
        let idade = Number(document.getElementById("idade").value);
            let peso = Number(document.getElementById("peso").value);
                let altura = Number(document.getElementById("altura").value);

                    let resultado = document.getElementById("resultado");

                        if (
                                nome === "" ||
                                        !Number.isFinite(idade) ||
                                                !Number.isFinite(peso) ||
                                                        !Number.isFinite(altura) ||
                                                                idade <= 0 ||
                                                                        peso <= 0 ||
                                                                                altura <= 0
                                                                                    ) {
                                                                                            resultado.innerHTML = "Preencha todos os campos corretamente!";
                                                                                                    return;
                                                                                                        }

                                                                                                            let imc = peso / (altura * altura);

                                                                                                                let classificacao = "";

                                                                                                                    if (idade < 20) {
                                                                                                                            classificacao =
                                                                                                                                    "Para avaliar seu IMC, é necessário considerar sua idade e sexo nas curvas de crescimento.";
                                                                                                                                        } else if (imc < 18.5) {
                                                                                                                                                classificacao = "Abaixo do peso";
                                                                                                                                                    } else if (imc < 25) {
                                                                                                                                                            classificacao = "Peso dentro da faixa adequada";
                                                                                                                                                                } else if (imc < 30) {
                                                                                                                                                                        classificacao = "Acima da faixa adequada";
                                                                                                                                                                            } else {
                                                                                                                                                                                    classificacao = "IMC elevado";
                                                                                                                                                                                        }

                                                                                                                                                                                            resultado.innerHTML =
                                                                                                                                                                                                    "<h3>Resultado do cálculo</h3>" +
                                                                                                                                                                                                            "Nome: " + nome + "<br>" +
                                                                                                                                                                                                                    "Idade: " + idade + " anos<br>" +
                                                                                                                                                                                                                            "Peso: " + peso + " kg<br>" +
                                                                                                                                                                                                                                    "Altura: " + altura + " m<br>" +
                                                                                                                                                                                                                                            "IMC: " + imc.toFixed(2) + "<br>" +
                                                                                                                                                                                                                                                    "<br><strong>Classificação:</strong><br>" +
                                                                                                                                                                                                                                                            classificacao;
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            function limparCampos() {

                                                                                                                                                                                                                                                                document.getElementById("nome").value = "";
                                                                                                                                                                                                                                                                    document.getElementById("idade").value = "";
                                                                                                                                                                                                                                                                        document.getElementById("peso").value = "";
                                                                                                                                                                                                                                                                            document.getElementById("altura").value = "";
                                                                                                                                                                                                                                                                                document.getElementById("resultado").innerHTML = "";

                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                