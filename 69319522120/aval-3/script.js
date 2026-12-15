function calcularIMC() {
      const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
          const box = document.getElementById('resultado');
            const valorEl = document.getElementById('valor-imc');
              const classEl = document.getElementById('classificacao');

                if (!peso || !altura || peso <= 0 || altura <= 0) {
                    box.style.display = 'block';
                        valorEl.textContent = '--';
                            classEl.textContent = 'Informe peso e altura válidos.';
                                classEl.style.color = '#dc2626';
                                    return;
                                      }

                                        const imc = peso / (altura * altura);
                                          let classificacao = '';
                                            let cor = '#0d9488';

                                              if (imc < 18.5) {
                                                  classificacao = 'Abaixo do peso';
                                                      cor = '#0284c7';
                                                        } else if (imc < 25) {
                                                            classificacao = 'Peso normal';
                                                                cor = '#059669';
                                                                  } else if (imc < 30) {
                                                                      classificacao = 'Sobrepeso';
                                                                          cor = '#d97706';
                                                                            } else if (imc < 35) {
                                                                                classificacao = 'Obesidade Grau I';
                                                                                    cor = '#ea580c';
                                                                                      } else if (imc < 40) {
                                                                                          classificacao = 'Obesidade Grau II';
                                                                                              cor = '#dc2626';
                                                                                                } else {
                                                                                                    classificacao = 'Obesidade Grau III';
                                                                                                        cor = '#991b1b';
                                                                                                          }

                                                                                                            box.style.display = 'block';
                                                                                                              valorEl.textContent = imc.toFixed(1).replace('.', ',') + ' kg/m²';
                                                                                                                classEl.textContent = classificacao;
                                                                                                                  classEl.style.color = cor;
                                                                                                                  }
                                                                                                                  
}