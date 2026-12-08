const form = document.getElementById("form-imc");
const resultadoSection = document.getElementById("resultado");
const resNome = document.getElementById("res-nome");
const resImc = document.getElementById("res-imc");
const resClassificacao = document.getElementById("res-classificacao");
const resOrientacao = document.getElementById("res-orientacao");
const tabelaPacientes = document.getElementById("tabela-pacientes");
const btnLimpar = document.getElementById("btn-limpar");

const registros = [];

function classificarIMC(imc) {
  if (imc < 18.5) {
      return {
            texto: "Abaixo do peso",
                  classe: "baixo",
                        orientacao: "IMC abaixo da faixa considerada adequada. Recomenda-se avaliação nutricional."
                            };
                              } else if (imc < 25) {
                                  return {
                                        texto: "Peso normal",
                                              classe: "normal",
                                                    orientacao: "IMC dentro da faixa considerada saudável para adultos."
                                                        };
                                                          } else if (imc < 30) {
                                                              return {
                                                                    texto: "Sobrepeso",
                                                                          classe: "sobrepeso",
                                                                                orientacao: "Atenção à rotina alimentar e à prática regular de atividades físicas."
                                                                                    };
                                                                                      } else if (imc < 35) {
                                                                                          return {
                                                                                                texto: "Obesidade Grau I",
                                                                                                      classe: "obesidade",
                                                                                                            orientacao: "Recomenda-se acompanhamento médico e nutricional."
                                                                                                                };
                                                                                                                  } else if (imc < 40) {
                                                                                                                      return {
                                                                                                                            texto: "Obesidade Grau II",
                                                                                                                                  classe: "obesidade",
                                                                                                                                        orientacao: "Risco aumentado à saúde. Procure orientação profissional."
                                                                                                                                            };
                                                                                                                                              } else {
                                                                                                                                                  return {
                                                                                                                                                        texto: "Obesidade Grau III",
                                                                                                                                                              classe: "obesidade",
                                                                                                                                                                    orientacao: "Risco elevado à saúde. Acompanhamento médico especializado é fundamental."
                                                                                                                                                                        };
                                                                                                                                                                          }
                                                                                                                                                                          }

                                                                                                                                                                          function atualizarTabela() {
                                                                                                                                                                            if (registros.length === 0) {
                                                                                                                                                                                tabelaPacientes.innerHTML = `
                                                                                                                                                                                      <tr>
                                                                                                                                                                                              <td colspan="5" class="vazio">Nenhum registro ainda.</td>
                                                                                                                                                                                                    </tr>
                                                                                                                                                                                                        `;
                                                                                                                                                                                                            return;
                                                                                                                                                                                                              }

                                                                                                                                                                                                                tabelaPacientes.innerHTML = registros
                                                                                                                                                                                                                    .map(
                                                                                                                                                                                                                          (item) => `
                                                                                                                                                                                                                                <tr>
                                                                                                                                                                                                                                        <td>${item.nome}</td>
                                                                                                                                                                                                                                                <td>${item.peso.toFixed(1)} kg</td>
                                                                                                                                                                                                                                                        <td>${item.altura.toFixed(2)} m</td>
                                                                                                                                                                                                                                                                <td><strong>${item.imc.toFixed(2)}</strong></td>
                                                                                                                                                                                                                                                                        <td><span class="badge ${item.classe}">${item.classificacao}</span></td>
                                                                                                                                                                                                                                                                              </tr>
                                                                                                                                                                                                                                                                                  `
                                                                                                                                                                                                                                                                                      )
                                                                                                                                                                                                                                                                                          .join("");
                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                          form.addEventListener("submit", (event) => {
                                                                                                                                                                                                                                                                                            event.preventDefault();

                                                                                                                                                                                                                                                                                              const nome = document.getElementById("nome").value.trim();
                                                                                                                                                                                                                                                                                                const peso = parseFloat(document.getElementById("peso").value);
                                                                                                                                                                                                                                                                                                  const altura = parseFloat(document.getElementById("altura").value);

                                                                                                                                                                                                                                                                                                    if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                                                                                                                                                                                                                                                                                                        alert("Preencha corretamente o nome, o peso e a altura do paciente.");
                                                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                                                const imc = peso / (altura * altura);
                                                                                                                                                                                                                                                                                                                  const info = classificarIMC(imc);

                                                                                                                                                                                                                                                                                                                    resNome.textContent = nome;
                                                                                                                                                                                                                                                                                                                      resImc.textContent = imc.toFixed(2);
                                                                                                                                                                                                                                                                                                                        resClassificacao.textContent = info.texto;
                                                                                                                                                                                                                                                                                                                          resClassificacao.className = `badge ${info.classe}`;
                                                                                                                                                                                                                                                                                                                            resOrientacao.textContent = info.orientacao;
                                                                                                                                                                                                                                                                                                                              resultadoSection.classList.remove("oculto");

                                                                                                                                                                                                                                                                                                                                registros.unshift({
                                                                                                                                                                                                                                                                                                                                    nome,
                                                                                                                                                                                                                                                                                                                                        peso,
                                                                                                                                                                                                                                                                                                                                            altura,
                                                                                                                                                                                                                                                                                                                                                imc,
                                                                                                                                                                                                                                                                                                                                                    classificacao: info.texto,
                                                                                                                                                                                                                                                                                                                                                        classe: info.classe
                                                                                                                                                                                                                                                                                                                                                          });

                                                                                                                                                                                                                                                                                                                                                            atualizarTabela();
                                                                                                                                                                                                                                                                                                                                                              form.reset();
                                                                                                                                                                                                                                                                                                                                                                document.getElementById("nome").focus();
                                                                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                                                                btnLimpar.addEventListener("click", () => {
                                                                                                                                                                                                                                                                                                                                                                  registros.length = 0;
                                                                                                                                                                                                                                                                                                                                                                    resultadoSection.classList.add("oculto");
                                                                                                                                                                                                                                                                                                                                                                      atualizarTabela();
                                                                                                                                                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                                                                                                                                                      