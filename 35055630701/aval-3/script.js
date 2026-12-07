const botao = document.getElementById("btnCalcular");

botao.addEventListener("click", function () {
  // 1. Receber o Nome, Peso e Altura do Paciente
    const nome = document.getElementById("nome").value.trim();
      const peso = parseFloat(document.getElementById("peso").value);
        const altura = parseFloat(document.getElementById("altura").value);
          const divResultado = document.getElementById("resultado");

            // Validação simples para evitar campos vazios ou inválidos
              if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                  divResultado.innerHTML = "<p style='color: red;'>Preencha todos os campos corretamente!</p>";
                      return;
                        }

                          // 2. Calcular o IMC
                            const imc = peso / (altura * altura);

                              // Definir a faixa de classificação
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

                                                                        // 3. Exibir informações acerca do IMC do Paciente
                                                                          divResultado.innerHTML = `
                                                                              <h3>Resultado do Paciente</h3>
                                                                                  <p><strong>Paciente:</strong> ${nome}</p>
                                                                                      <p><strong>Peso:</strong> ${peso} kg | <strong>Altura:</strong> ${altura} m</p>
                                                                                          <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
                                                                                              <p><strong>Situação:</strong> ${classificacao}</p>
                                                                                                `;
                                                                                                });
                                                                                                