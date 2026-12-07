function calcularIMC() {
      let nome = document.getElementById("nome").value;
        let peso = Number(document.getElementById("peso").value);
          let altura = Number(document.getElementById("altura").value);

            if (!nome || !peso || !altura) {
                alert("Preencha nome, peso e altura!");
                    return;
                      }

                        let imc = peso / (altura * altura);

                          let classificacao = "";
                            if (imc < 18.5) classificacao = "Abaixo do peso";
                              else if (imc < 25) classificacao = "Peso normal";
                                else if (imc < 30) classificacao = "Sobrepeso";
                                  else classificacao = "Obesidade";

                                    document.getElementById("resultado").innerHTML = `
                                        <div class="resultado-nome">Paciente: ${nome}</div>
                                            <div class="resultado-imc">IMC: ${imc.toFixed(2)}</div>
                                                <div>Classificação: ${classificacao}</div>
                                                  `;
                                                  }
}