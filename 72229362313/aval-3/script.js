// Pegando os elementos do HTML

const formulario = document.getElementById("imcForm");

const resultado = document.getElementById("resultado");

const erro = document.getElementById("erro");


// Quando o formulário for enviado

formulario.addEventListener("submit", function(event) {

    // Impede o navegador de recarregar a página

        event.preventDefault();


            // Pegando os valores digitados

                const nome =
                        document.getElementById("nome").value.trim();

                            const peso =
                                    Number(document.getElementById("peso").value);

                                        const altura =
                                                Number(document.getElementById("altura").value);


                                                    // Esconde mensagem de erro

                                                        erro.style.display = "none";


                                                            // Verificação dos dados

                                                                if (
                                                                        nome === "" ||
                                                                                peso <= 0 ||
                                                                                        altura <= 0
                                                                                            ) {

                                                                                                    erro.textContent =
                                                                                                                "Preencha corretamente todos os campos.";

                                                                                                                        erro.style.display = "block";

                                                                                                                                resultado.style.display = "none";

                                                                                                                                        return;
                                                                                                                                            }


                                                                                                                                                // Cálculo do IMC

                                                                                                                                                    const imc =
                                                                                                                                                            peso / (altura * altura);


                                                                                                                                                                // Variáveis para classificação

                                                                                                                                                                    let classificacao;

                                                                                                                                                                        let informacao;


                                                                                                                                                                            // Classificação do IMC

                                                                                                                                                                                if (imc < 18.5) {

                                                                                                                                                                                        classificacao =
                                                                                                                                                                                                    "Abaixo do peso";

                                                                                                                                                                                                            informacao =
                                                                                                                                                                                                                        "O resultado está abaixo da faixa de referência para adultos.";

                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                else if (imc < 25) {

                                                                                                                                                                                                                                        classificacao =
                                                                                                                                                                                                                                                    "Peso adequado";

                                                                                                                                                                                                                                                            informacao =
                                                                                                                                                                                                                                                                        "O resultado está na faixa de referência para adultos.";

                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                else if (imc < 30) {

                                                                                                                                                                                                                                                                                        classificacao =
                                                                                                                                                                                                                                                                                                    "Sobrepeso";

                                                                                                                                                                                                                                                                                                            informacao =
                                                                                                                                                                                                                                                                                                                        "O resultado está acima da faixa de referência para adultos.";

                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                else {

                                                                                                                                                                                                                                                                                                                                        classificacao =
                                                                                                                                                                                                                                                                                                                                                    "Obesidade";

                                                                                                                                                                                                                                                                                                                                                            informacao =
                                                                                                                                                                                                                                                                                                                                                                        "O resultado está acima da faixa de referência para adultos.";

                                                                                                                                                                                                                                                                                                                                                                            }


                                                                                                                                                                                                                                                                                                                                                                                // Mostra o nome do paciente

                                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("nomeResultado")
                                                                                                                                                                                                                                                                                                                                                                                            .textContent = nome;


                                                                                                                                                                                                                                                                                                                                                                                                // Mostra o IMC calculado

                                                                                                                                                                                                                                                                                                                                                                                                    document.getElementById("valorImc")
                                                                                                                                                                                                                                                                                                                                                                                                            .textContent =
                                                                                                                                                                                                                                                                                                                                                                                                                    "IMC: " + imc.toFixed(2);


                                                                                                                                                                                                                                                                                                                                                                                                                        // Mostra a classificação

                                                                                                                                                                                                                                                                                                                                                                                                                            document.getElementById("classificacao")
                                                                                                                                                                                                                                                                                                                                                                                                                                    .textContent = classificacao;


                                                                                                                                                                                                                                                                                                                                                                                                                                        // Mostra informações adicionais

                                                                                                                                                                                                                                                                                                                                                                                                                                            document.getElementById("informacao")
                                                                                                                                                                                                                                                                                                                                                                                                                                                    .textContent = informacao;


                                                                                                                                                                                                                                                                                                                                                                                                                                                        // Exibe o resultado

                                                                                                                                                                                                                                                                                                                                                                                                                                                            resultado.style.display = "block";

                                                                                                                                                                                                                                                                                                                                                                                                                                                            });