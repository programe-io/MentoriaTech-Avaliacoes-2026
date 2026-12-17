function calcularIMC() {
      let nome = document.getElementById("nome").value;
        let peso = Number(document.getElementById("peso").value);
          let altura = Number(document.getElementById("altura").value);
            let resultado = document.getElementById("resultado");

              if (nome == "" || peso == 0 || altura == 0) {
                  resultado.innerHTML = "Preencha todos os campos!";
                      return;
                        }

                          let imc = peso / (altura * altura);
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

                                                        resultado.innerHTML = `
                                                            <h3>Paciente: ${nome}</h3>
                                                                <p>Peso: ${peso} kg</p>
                                                                    <p>Altura: ${altura} m</p>
                                                                        <p><strong>IMC: ${imc.toFixed(2)}</strong></p>
                                                                            <p>Classificação: ${classificacao}</p>
                                                                              `;
                                                                              }
}