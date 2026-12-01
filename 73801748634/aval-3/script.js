const form = document.getElementById('form-imc');
const divResultado = document.getElementById('resultado');

// Função para classificar o IMC
function classificarIMC(imc) {
  if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 24.9) return 'Peso normal';
      if (imc < 29.9) return 'Sobrepeso';
        if (imc < 34.9) return 'Obesidade Grau I';
          if (imc < 39.9) return 'Obesidade Grau II';
            return 'Obesidade Grau III (Mórbida)';
            }

            form.addEventListener('submit', function(event) {
              // Evita que a página recarregue ao enviar o formulário
                event.preventDefault();

                  // 1. Receber os valores dos campos
                    const nome = document.getElementById('nome').value.trim();
                      const peso = parseFloat(document.getElementById('peso').value);
                        const altura = parseFloat(document.getElementById('altura').value);

                          // Validação básica
                            if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                                alert('Por favor, preencha todos os campos com valores válidos.');
                                    return;
                                      }

                                        // 2. Calcular o IMC
                                          const imc = peso / (altura * altura);
                                            const classificacao = classificarIMC(imc);

                                              // 3. Exibir informações acerca do IMC do Paciente
                                                divResultado.innerHTML = `
                                                    <p><strong>Paciente:</strong> ${nome}</p>
                                                        <p><strong>Peso:</strong> ${peso} kg | <strong>Altura:</strong> ${altura} m</p>
                                                            <p><strong>IMC:</strong> <span class="destaque-imc">${imc.toFixed(2)}</span></p>
                                                                <p><strong>Classificação:</strong> ${classificacao}</p>
                                                                  `;

                                                                    // Mostra a caixa de resultado
                                                                      divResultado.classList.remove('oculto');
                                                                      });
                                                                      