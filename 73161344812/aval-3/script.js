const form = document.getElementById('form-imc');
const divResultado = document.getElementById('resultado');

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // Evita o recarregamento da página

    // 1. Receber os dados do paciente
      const nome = document.getElementById('nome').value.trim();
        const peso = parseFloat(document.getElementById('peso').value);
          const altura = parseFloat(document.getElementById('altura').value);

            // Validação básica
              if (!nome || isNaN(peso) || isNaN(altura) || altura <= 0) {
                  alert('Por favor, preencha todos os campos corretamente.');
                      return;
                        }

                          // 2. Calcular o IMC
                            const imc = peso / (altura * altura);
                              const classificacao = obterClassificacao(imc);

                                // 3. Exibir informações acerca do IMC do paciente
                                  divResultado.innerHTML = `
                                      <p><strong>Paciente:</strong> ${nome}</p>
                                          <p><strong>IMC Calculado:</strong> ${imc.toFixed(2)}</p>
                                              <p><strong>Classificação:</strong> ${classificacao}</p>
                                                `;
                                                  divResultado.classList.remove('oculto');
                                                  });

                                                  function obterClassificacao(imc) {
                                                    if (imc < 18.5) return 'Abaixo do peso';
                                                      if (imc < 25) return 'Peso normal';
                                                        if (imc < 30) return 'Sobrepeso';
                                                          if (imc < 35) return 'Obesidade Grau I';
                                                            if (imc < 40) return 'Obesidade Grau II';
                                                              return 'Obesidade Grau III';
                                                              }
                                                              