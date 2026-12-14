const formulario = document.getElementById("form-imc");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
      const peso = Number(document.getElementById("peso").value);
        const altura = Number(document.getElementById("altura").value);

          if (!nome || peso <= 0 || altura <= 0) {
              resultado.textContent = "Preencha os campos com valores válidos.";
                  return;
                    }

                      const imc = peso / (altura * altura);

                        let faixa;

                          if (imc < 18.5) {
                              faixa = "Abaixo de 18,5";
                                } else if (imc < 25) {
                                    faixa = "De 18,5 a 24,9";
                                      } else if (imc < 30) {
                                          faixa = "De 25 a 29,9";
                                            } else {
                                                faixa = "30 ou mais";
                                                  }

                                                    resultado.innerHTML = `
                                                        <strong>Paciente:</strong> \({escaparHTML(nome)}<br>
                                                            <strong>IMC:</strong> \){imc.toFixed(1)}<br>
                                                                <strong>Faixa de referência para adultos:</strong> ${faixa}
                                                                  `;
                                                                  });

                                                                  function escaparHTML(texto) {
                                                                    const elemento = document.createElement("span");
                                                                      elemento.textContent = texto;
                                                                        return elemento.innerHTML;
                                                                        }