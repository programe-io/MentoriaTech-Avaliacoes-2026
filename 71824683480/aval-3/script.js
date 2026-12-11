let itensIMC = [];
let selecionado = -1;

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
      if (imc < 30) return "Sobrepeso";
        if (imc < 35) return "Obesidade grau I";
          if (imc < 40) return "Obesidade grau II";
            return "Obesidade grau III";
            }

            function adicionarIMC() {
              const nome = document.getElementById("nome").value.trim();
                const peso = parseFloat(document.getElementById("peso").value);
                  const altura = parseFloat(document.getElementById("altura").value);

                    if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                        return;
                          }

                            const imc = (peso / (altura * altura)).toFixed(2);
                              const classificacao = classificarIMC(parseFloat(imc));

                                itensIMC.push({ nome, peso, altura, imc, classificacao });
                                  limparCampos();
                                    mostrarLista();
                                    }

                                    function atualizarIMC() {
                                      if (selecionado === -1) return;

                                        const nome = document.getElementById("nome").value.trim();
                                          const peso = parseFloat(document.getElementById("peso").value);
                                            const altura = parseFloat(document.getElementById("altura").value);

                                              if (!nome || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                                                  return;
                                                    }

                                                      const imc = (peso / (altura * altura)).toFixed(2);
                                                        const classificacao = classificarIMC(parseFloat(imc));

                                                          itensIMC[selecionado] = { nome, peso, altura, imc, classificacao };
                                                            selecionado = -1;
                                                              limparCampos();
                                                                mostrarLista();
                                                                }

                                                                function excluirIMC() {
                                                                  if (selecionado === -1) return;

                                                                    itensIMC.splice(selecionado, 1);
                                                                      selecionado = -1;
                                                                        limparCampos();
                                                                          mostrarLista();
                                                                          }

                                                                          function limparCampos() {
                                                                            document.getElementById("nome").value = "";
                                                                              document.getElementById("peso").value = "";
                                                                                document.getElementById("altura").value = "";
                                                                                }

                                                                                function mostrarLista() {
                                                                                  const lista = document.getElementById("lista-imc");
                                                                                    lista.innerHTML = "";

                                                                                      itensIMC.forEach((item, index) => {
                                                                                          const li = document.createElement("li");
                                                                                              li.textContent = `${item.nome} - Peso: ${item.peso}kg | Altura: ${item.altura}m | IMC: ${item.imc} (${item.classificacao})`;
                                                                                                  if (index === selecionado) {
                                                                                                        li.classList.add("selecionado");
                                                                                                            }
                                                                                                                li.onclick = () => {
                                                                                                                      selecionado = index;
                                                                                                                            document.getElementById("nome").value = item.nome;
                                                                                                                                  document.getElementById("peso").value = item.peso;
                                                                                                                                        document.getElementById("altura").value = item.altura;
                                                                                                                                              mostrarLista();
                                                                                                                                                  };
                                                                                                                                                      lista.appendChild(li);
                                                                                                                                                        });
                                                                                                                                                        }
                                                                                                                                                        