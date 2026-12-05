
function calcularIMC() {

    let nome = document.getElementById("nome").value;
        let peso = parseFloat(document.getElementById("peso").value);
            let altura = parseFloat(document.getElementById("altura").value);

                let resultado = document.getElementById("resultado");

                    if (nome.trim() === "" || peso <= 0 || altura <= 0 ||
                            !Number.isFinite(peso) || !Number.isFinite(altura)) {

                                    resultado.innerHTML = "Preencha todos os campos corretamente!";
                                            return;
                                                }

                                                    let imc = peso / (altura * altura);

                                                        let classificacao = "";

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

                                                                                                                                        resultado.innerHTML = `
                                                                                                                                                <h3>Resultado do paciente</h3>
                                                                                                                                                        <p>Nome: ${nome}</p>
                                                                                                                                                                <p>IMC: ${imc.toFixed(2)}</p>
                                                                                                                                                                        <p>Classificação: ${classificacao}</p>
                                                                                                                                                                            `;
                                                                                                                                                                            }
                                                                                                                                                                            