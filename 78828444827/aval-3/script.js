const formulario = document.querySelector("#form-quiz");
const resultado = document.querySelector("#resultado");
const respostasCorretas = {
  q1: "a",
    q2: "b",
      q3: "a",
        q4: "b"
        };

        formulario.addEventListener("submit", function (evento) {
          evento.preventDefault();

            let pontos = 0;
              let respondidas = 0;

                for (const pergunta in respostasCorretas) {
                    const marcada = formulario.querySelector(`input[name="${pergunta}"]:checked`);

                        if (marcada) {
                              respondidas++;
                                    if (marcada.value === respostasCorretas[pergunta]) {
                                            pontos++;
                                                  }
                                                      }
                                                        }

                                                          if (respondidas < 4) {
                                                              resultado.textContent = `Você respondeu ${respondidas} de 4 perguntas. Responda todas antes de corrigir.`;
                                                                  resultado.classList.add("visivel");
                                                                      return;
                                                                        }

                                                                          resultado.textContent = `Você acertou ${pontos} de 4 questões! ${
                                                                              pontos === 4 ? "Excelente trabalho!" :
                                                                                  pontos >= 2 ? "Bom esforço! Revise os assuntos e tente novamente." :
                                                                                      "Continue estudando. Você pode refazer o teste!"
                                                                                        }`;
                                                                                          resultado.classList.add("visivel");
                                                                                          });

                                                                                          formulario.addEventListener("reset", function () {
                                                                                            resultado.textContent = "";
                                                                                              resultado.classList.remove("visivel");
                                                                                              });
                                                                                              