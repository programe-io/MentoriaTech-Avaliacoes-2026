
function calcularIMC() {

    let nome = document.getElementById("nome").value;
        let peso = parseFloat(document.getElementById("peso").value);
            let altura = parseFloat(document.getElementById("altura").value);

                if (nome.trim() === "" || isNaN(peso) ||
                        isNaN(altura) || peso <= 0 || altura <= 0) {

                                alert("Preencha todos os campos corretamente!");
                                        return;
                                            }

                                                let imc = peso / (altura * altura);
                                                    let classificacao;

                                                        switch (true) {

                                                                case (imc < 18.5):
                                                                            classificacao = "Abaixo do peso";
                                                                                        break;

                                                                                                case (imc < 25):
                                                                                                            classificacao = "Peso normal";
                                                                                                                        break;

                                                                                                                                case (imc < 30):
                                                                                                                                            classificacao = "Sobrepeso";
                                                                                                                                                        break;

                                                                                                                                                                case (imc < 35):
                                                                                                                                                                            classificacao = "Obesidade grau I";
                                                                                                                                                                                        break;

                                                                                                                                                                                                case (imc < 40):
                                                                                                                                                                                                            classificacao = "Obesidade grau II";
                                                                                                                                                                                                                        break;

                                                                                                                                                                                                                                default:
                                                                                                                                                                                                                                            classificacao = "Obesidade grau III";
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                    document.getElementById("resultado").innerHTML =
                                                                                                                                                                                                                                                            "Paciente: " + nome +
                                                                                                                                                                                                                                                                    "<br>IMC: " + imc.toFixed(2) +
                                                                                                                                                                                                                                                                            "<br>Classificação: " + classificacao;
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            