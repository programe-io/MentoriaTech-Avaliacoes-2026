
function calcularIMC() {

    let nome = document.getElementById("nome").value.trim();
        let peso = Number(document.getElementById("peso").value);
            let altura = Number(document.getElementById("altura").value);

                if (nome === "" || peso <= 0 || altura <= 0 ||
                        document.getElementById("peso").value === "" ||
                                document.getElementById("altura").value === "") {

                                        alert("Preencha todos os campos corretamente!");
                                                return;
                                                    }

                                                        let imc = peso / (altura * altura);

                                                            let classificacao;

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

                                                                                                                                            document.getElementById("resultado").innerHTML = `
                                                                                                                                                    <h3>Resultado da Anamnese</h3>

                                                                                                                                                            <strong>Paciente:</strong> ${nome}<br>
                                                                                                                                                                    <strong>Peso:</strong> ${peso} kg<br>
                                                                                                                                                                            <strong>Altura:</strong> ${altura} m<br>
                                                                                                                                                                                    <strong>IMC:</strong> ${imc.toFixed(2)}<br>
                                                                                                                                                                                            <strong>Classificação:</strong> ${classificacao}
                                                                                                                                                                                                `;
                                                                                                                                                                                                }
                                                                                                                                                                                                