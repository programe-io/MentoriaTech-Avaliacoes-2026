function calcularIMC(pesoKg, alturaM) {
      if (pesoKg <= 0 || alturaM <= 0) {
          return "Peso e altura devem ser maiores que zero.";
            }

              const imc = pesoKg / (alturaM * alturaM);
                const imcFormatado = imc.toFixed(2);

                  let classificacao = "";
                    if (imc < 18.5) {
                        classificacao = "Abaixo do peso";
                          } else if (imc < 25) {
                              classificacao = "Peso normal";
                                } else if (imc < 30) {
                                    classificacao = "Sobrepeso";
                                      } else {
                                          classificacao = "Obesidade";
                                            }

                                              return `IMC: ${imcFormatado} (${classificacao})`;
                                              }

                                              // Exemplo de uso:
                                              console.log(calcularIMC(70, 1.75));
}