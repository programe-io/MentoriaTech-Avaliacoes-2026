// Exemplo de código funcional em JavaScript (ES6+)
function calcularDesconto(precoOriginal, percentualDesconto) {
  if (precoOriginal < 0 || percentualDesconto < 0 || percentualDesconto > 100) {
      return "Valores inválidos inseridos.";
        }

          const valorDesconto = precoOriginal * (percentualDesconto / 100);
            const precoFinal = precoOriginal - valorDesconto;

              return {
                  original: `R$ ${precoOriginal.toFixed(2)}`,
                      desconto: `R$ ${valorDesconto.toFixed(2)}`,
                          final: `R$ ${precoFinal.toFixed(2)}`
                            };
                            }

                            // Executando e exibindo o resultado no console
                            const resultado = calcularDesconto(150, 20);
                            console.log("Resumo da compra:", resultado);
                            