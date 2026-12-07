
// Selecionar o formulário
const form = document.getElementById("formIMC");

// Selecionar a área de resultado
const resultado = document.getElementById("resultado");

const dadosResultado = document.getElementById("dadosResultado");

const mensagem = resultado.querySelector(".mensagem");


// Evento para calcular o IMC
form.addEventListener("submit", function(event) {

    event.preventDefault();

        // Receber os dados do paciente
            let nome = document.getElementById("nome").value.trim();

                let peso = document.getElementById("peso").valueAsNumber;

                    let altura = document.getElementById("altura").valueAsNumber;


                        // Validar o nome
                            if (nome === "") {

                                    alert("Informe o nome do paciente!");
                                            return;

                                                }


                                                    // Validar o peso
                                                        if (!Number.isFinite(peso) || peso <= 0) {

                                                                alert("Informe um peso válido!");
                                                                        return;

                                                                            }


                                                                                // Validar a altura
                                                                                    if (!Number.isFinite(altura) || altura <= 0) {

                                                                                            alert("Informe uma altura válida!");
                                                                                                    return;

                                                                                                        }


                                                                                                            // Calcular o IMC
                                                                                                                let imc = peso / (altura * altura);


                                                                                                                    // Verificar a classificação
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


                                                                                                                                                                                                        // Exibir os resultados
                                                                                                                                                                                                            mensagem.hidden = true;

                                                                                                                                                                                                                dadosResultado.hidden = false;


                                                                                                                                                                                                                    // Mostrar o nome
                                                                                                                                                                                                                        document.getElementById("nomeResultado").textContent =
                                                                                                                                                                                                                                "Paciente: " + nome;


                                                                                                                                                                                                                                    // Mostrar o IMC
                                                                                                                                                                                                                                        document.getElementById("valorIMC").textContent =
                                                                                                                                                                                                                                                imc.toFixed(2);


                                                                                                                                                                                                                                                    // Mostrar a classificação
                                                                                                                                                                                                                                                        document.getElementById("classificacao").textContent =
                                                                                                                                                                                                                                                                classificacao;


                                                                                                                                                                                                                                                                    // Mostrar informações adicionais
                                                                                                                                                                                                                                                                        document.getElementById("detalhes").textContent =
                                                                                                                                                                                                                                                                                "Peso: " + peso + " kg | Altura: " + altura + " m";


                                                                                                                                                                                                                                                                                });


                                                                                                                                                                                                                                                                                // Evento para limpar os campos
                                                                                                                                                                                                                                                                                form.addEventListener("reset", function() {

                                                                                                                                                                                                                                                                                    mensagem.hidden = false;

                                                                                                                                                                                                                                                                                        dadosResultado.hidden = true;

                                                                                                                                                                                                                                                                                            document.getElementById("valorIMC").textContent = "0.00";

                                                                                                                                                                                                                                                                                                document.getElementById("nomeResultado").textContent = "";

                                                                                                                                                                                                                                                                                                    document.getElementById("classificacao").textContent = "";

                                                                                                                                                                                                                                                                                                        document.getElementById("detalhes").textContent = "";

                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                        