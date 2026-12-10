let pacientes = JSON.parse(localStorage.getItem("imc")) || [];

const form = document.getElementById("form-imc");
const lista = document.getElementById("lista");

form.addEventListener("submit", function(event) {
  event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
      let peso = Number(document.getElementById("peso").value);
        let altura = Number(document.getElementById("altura").value);
          let erro = document.getElementById("erro");

            // Validação
              if (nome == "" || peso <= 0 || altura <= 0) {
                  erro.textContent = "Preencha nome, peso e altura corretamente!";
                      return;
                        }

                          erro.textContent = "";

                            // Calcular o IMC
                              let imc = peso / (altura * altura);
                                let classificacao = "";

                                  if (imc < 18.5) classificacao = "Abaixo do peso";
                                    else if (imc < 25) classificacao = "Peso normal";
                                      else if (imc < 30) classificacao = "Sobrepeso";
                                        else if (imc < 35) classificacao = "Obesidade Grau I";
                                          else if (imc < 40) classificacao = "Obesidade Grau II";
                                            else classificacao = "Obesidade Grau III";

                                              // Exibir informações acerca do IMC do Paciente
                                                let resultado = document.getElementById("resultado");
                                                  resultado.classList.remove("escondido");
                                                    resultado.innerHTML = `
                                                        <p>Paciente: <strong>${nome}</strong></p>
                                                            <p>Seu IMC é: <strong>${imc.toFixed(2)}</strong></p>
                                                                <p>Classificação: <strong>${classificacao}</strong></p>
                                                                  `;

                                                                    pacientes.push({ nome, peso, altura, imc: imc.toFixed(2), classificacao });
                                                                      salvarERenderizar();
                                                                        form.reset();
                                                                        });

                                                                        function salvarERenderizar() {
                                                                          localStorage.setItem("imc", JSON.stringify(pacientes));
                                                                            lista.innerHTML = "";
                                                                              document.getElementById("vazio").style.display = pacientes.length == 0 ? "block" : "none";

                                                                                pacientes.forEach(p => {
                                                                                    lista.innerHTML += `<tr>
                                                                                          <td>${p.nome}</td>
                                                                                                <td>${p.peso} kg</td>
                                                                                                      <td>${p.altura} m</td>
                                                                                                            <td>${p.imc}</td>
                                                                                                                  <td>${p.classificacao}</td>
                                                                                                                      </tr>`;
                                                                                                                        });
                                                                                                                        }

                                                                                                                        salvarERenderizar();