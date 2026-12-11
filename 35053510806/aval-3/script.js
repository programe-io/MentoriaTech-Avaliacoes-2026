function calcularIMC() {
      let nome = document.getElementById("nome").value;
        let peso = Number(document.getElementById("peso").value);
          let altura = Number(document.getElementById("altura").value);
            let resultado = document.getElementById("resultado");

              if (nome == "" || peso <= 0 || altura <= 0) {
                  resultado.innerText = "Preencha nome, peso e altura corretamente.";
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
                                                } else if (imc < 35) {
                                                    classificacao = "Obesidade grau I";
                                                      } else if (imc < 40) {
                                                          classificacao = "Obesidade grau II";
                                                            } else {
                                                                classificacao = "Obesidade grau III";
                                                                  }

                                                                    resultado.innerText = "Paciente: " + nome +
                                                                        "\nPeso: " + peso + " kg" +
                                                                            "\nAltura: " + altura + " m" +
                                                                                "\nIMC: " + imc.toFixed(2) +
                                                                                    "\nClassificação: " + classificacao;
                                                                                    }

                                                                                    function limpar() {
                                                                                      document.getElementById("nome").value = "";
                                                                                        document.getElementById("peso").value = "";
                                                                                          document.getElementById("altura").value = "";
                                                                                            document.getElementById("resultado").innerText = "";
                                                                                            }
}