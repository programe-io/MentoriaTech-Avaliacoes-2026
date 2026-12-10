function calcularIMC() {
      const nome = prompt("Nome do paciente:");
        const peso = parseFloat(prompt("Peso (kg):"));
          const altura = parseFloat(prompt("Altura (m):"));

            const imc = peso / (altura * altura);

              let classificacao;
                if (imc < 18.5) classificacao = "Abaixo do peso";
                  else if (imc < 25) classificacao = "Peso normal";
                    else if (imc < 30) classificacao = "Sobrepeso";
                      else classificacao = "Obesidade";

                        console.log(`Paciente: ${nome}`);
                          console.log(`IMC: ${imc.toFixed(1)}`);
                            console.log(`Classificação: ${classificacao}`);
                            }   
}