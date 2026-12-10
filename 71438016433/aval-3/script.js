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


                                                                                                                                                /