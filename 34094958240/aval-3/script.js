function calcularIMC() {
      const nome = document.getElementById("nome").value.trim();
        const peso = parseFloat(document.getElementById("peso").value);
          let altura = parseFloat(document.getElementById("altura").value);

            const infoPaciente = document.getElementById("infoPaciente");
              const valorIMC = document.getElementById("valorIMC");
                const classificacaoIMC = document.getElementById("classificacaoIMC");
                  const orientacaoIMC = document.getElementById("orientacaoIMC");

                    if (!nome || isNaN(peso) || peso <= 0 || isNaN(altura) || altura <= 0) {
                        infoPaciente.textContent = "Atenção: preencha o nome, o peso (kg) e a altura com valores válidos.";
                            valorIMC.textContent = "";
                                classificacaoIMC.textContent = "";
                                    orientacaoIMC.textContent = "";
                                        return;
                                          }

                                            // Caso o usuário digite a altura em centímetros (ex: 175), converte para metros (1.75)
                                              if (altura > 3) {
                                                  altura = altura / 100;
                                                    }

                                                      const imc = peso / (altura * altura);
                                                        const imcFormatado = imc.toFixed(2).replace(".", ",");

                                                          let classificacao = "";
                                                            let orientacao = "";

                                                              if (imc < 18.5) {
                                                                  classificacao = "Abaixo do peso";
                                                                      orientacao = "Faixa abaixo de 18,5. Vale acompanhar a alimentação e o estado nutricional.";
                                                                        } else if (imc < 25) {
                                                                            classificacao = "Peso normal";
                                                                                orientacao = "Faixa entre 18,5 e 24,9. Indicador dentro da faixa usual de referência.";
                                                                                  } else if (imc < 30) {
                                                                                      classificacao = "Sobrepeso";
                                                                                          orientacao = "Faixa entre 25,0 e 29,9. Atenção aos hábitos alimentares e prática de atividade física.";
                                                                                            } else if (imc < 35) {
                                                                                                classificacao = "Obesidade grau I";
                                                                                                    orientacao = "Faixa entre 30,0 e 34,9. Recomenda-se avaliação profissional de saúde.";
                                                                                                      } else if (imc < 40) {
                                                                                                          classificacao = "Obesidade grau II";
                                                                                                              orientacao = "Faixa entre 35,0 e 39,9. Recomenda-se acompanhamento multiprofissional.";
                                                                                                                } else {
                                                                                                                    classificacao = "Obesidade grau III";
                                                                                                                        orientacao = "Faixa a partir de 40,0. Recomenda-se acompanhamento médico e nutricional prioritário.";
                                                                                                                          }

                                                                                                                            infoPaciente.textContent = `Paciente: ${nome} | Peso: ${peso.toFixed(1).replace(".", ",")} kg | Altura: ${altura.toFixed(2).replace(".", ",")} m`;
                                                                                                                              valorIMC.textContent = `IMC: ${imcFormatado}`;
                                                                                                                                classificacaoIMC.textContent = `Classificação: ${classificacao}`;
                                                                                                                                  orientacaoIMC.textContent = orientacao;
                                                                                                                                  }
                                                                                                                                  
}