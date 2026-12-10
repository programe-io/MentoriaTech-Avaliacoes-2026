const form = document.getElementById("form");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
  }

  // Calcular o IMC
  function calcularImc(peso, altura) {
    return peso / (altura * altura);
    }

    // Classificar o IMC
    function classificarImc(imc) {
      if (imc < 18.5) return "Abaixo do peso";
        if (imc < 25) return "Peso normal";
          if (imc < 30) return "Sobrepeso";
            if (imc < 35) return "Obesidade grau I";
              if (imc < 40) return "Obesidade grau II";
                return "Obesidade grau III";
                }

                // Definir a cor do resultado conforme a faixa
                function corDoResultado(imc) {
                  if (imc >= 18.5 && imc < 25) return "";
                    if (imc < 18.5 || imc < 30) return "alerta";
                      return "perigo";
                      }

                      // Receber os dados e exibir as informações
                      form.addEventListener("submit", function (evento) {
                        evento.preventDefault();

                          const nome = document.getElementById("nome").value.trim();
                            const peso = Number(document.getElementById("peso").value);
                              let altura = Number(document.getElementById("altura").value);

                                // Se digitar a altura em centímetros (ex: 175), converte para metros
                                  if (altura > 3) {
                                      altura = altura / 100;
                                        }

                                          if (nome === "") {
                                              mostrarMensagem("Digite o nome do paciente.");
                                                  resultado.hidden = true;
                                                      return;
                                                        }

                                                          if (peso <= 0 || altura <= 0) {
                                                              mostrarMensagem("Digite um peso e uma altura válidos.");
                                                                  resultado.hidden = true;
                                                                      return;
                                                                        }

                                                                          const imc = calcularImc(peso, altura);
                                                                            const classificacao = classificarImc(imc);

                                                                              document.getElementById("resNome").textContent = nome;
                                                                                document.getElementById("resPeso").textContent = peso.toFixed(1);
                                                                                  document.getElementById("resAltura").textContent = altura.toFixed(2);
                                                                                    document.getElementById("resImc").textContent = imc.toFixed(2);
                                                                                      document.getElementById("resClasse").textContent = classificacao;

                                                                                        resultado.className = "resultado " + corDoResultado(imc);
                                                                                          resultado.hidden = false;
                                                                                            mostrarMensagem("");
                                                                                            });