
const formulario = document.getElementById('form-imc');
const campoNome = document.getElementById('nome');
const campoPeso = document.getElementById('peso');
const campoAltura = document.getElementById('altura');
const mensagemErro = document.getElementById('erro');
const areaResultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
    mensagemErro.textContent = '';

      const nome = campoNome.value.trim();
        const peso = Number(campoPeso.value);
          const alturaCm = Number(campoAltura.value);

            if (!nome || !campoPeso.value || !campoAltura.value) {
                mostrarErro('Preencha todos os campos antes de calcular.');
                    return;
                      }

                        if (!Number.isFinite(peso) || peso <= 0 || peso > 500) {
                            mostrarErro('Digite um peso válido, entre 1 e 500 kg.');
                                return;
                                  }

                                    if (!Number.isFinite(alturaCm) || alturaCm < 50 || alturaCm > 250) {
                                        mostrarErro('Digite uma altura válida, entre 50 e 250 cm.');
                                            return;
                                              }

                                                const alturaMetros = alturaCm / 100;
                                                  const imc = peso / (alturaMetros * alturaMetros);
                                                    const resultado = interpretarIMC(imc);

                                                      document.getElementById('nome-resultado').textContent = nome;

                                                        document.getElementById('valor-imc').textContent =
                                                            imc.toFixed(1).replace('.', ',');

                                                              document.getElementById('classificacao').textContent =
                                                                  resultado.titulo;

                                                                    document.getElementById('descricao').textContent =
                                                                        resultado.descricao;

                                                                          areaResultado.hidden = false;

                                                                            areaResultado.scrollIntoView({
                                                                                behavior: 'smooth',
                                                                                    block: 'nearest'
                                                                                      });
                                                                                      });

                                                                                      formulario.addEventListener('reset', function () {
                                                                                        mensagemErro.textContent = '';
                                                                                          areaResultado.hidden = true;
                                                                                          });

                                                                                          function interpretarIMC(imc) {
                                                                                            if (imc < 18.5) {
                                                                                                return {
                                                                                                      titulo: 'Abaixo do peso',
                                                                                                            descricao: 'O resultado está abaixo da faixa de referência considerada adequada para adultos.'
                                                                                                                };
                                                                                                                  }

                                                                                                                    if (imc < 25) {
                                                                                                                        return {
                                                                                                                              titulo: 'Peso adequado',
                                                                                                                                    descricao: 'O resultado está dentro da faixa de referência considerada adequada para adultos.'
                                                                                                                                        };
                                                                                                                                          }

                                                                                                                                            if (imc < 30) {
                                                                                                                                                return {
                                                                                                                                                      titulo: 'Sobrepeso',
                                                                                                                                                            descricao: 'O resultado está na faixa de sobrepeso segundo a classificação geral para adultos.'
                                                                                                                                                                };
                                                                                                                                                                  }

                                                                                                                                                                    if (imc < 35) {
                                                                                                                                                                        return {
                                                                                                                                                                              titulo: 'Obesidade grau I',
                                                                                                                                                                                    descricao: 'O resultado está na faixa de obesidade grau I segundo a classificação geral para adultos.'
                                                                                                                                                                                        };
                                                                                                                                                                                          }

                                                                                                                                                                                            if (imc < 40) {
                                                                                                                                                                                                return {
                                                                                                                                                                                                      titulo: 'Obesidade grau II',
                                                                                                                                                                                                            descricao: 'O resultado está na faixa de obesidade grau II segundo a classificação geral para adultos.'
                                                                                                                                                                                                                };
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                    return {
                                                                                                                                                                                                                        titulo: 'Obesidade grau III',
                                                                                                                                                                                                                            descricao: 'O resultado está na faixa de obesidade grau III segundo a classificação geral para adultos.'
                                                                                                                                                                                                                              };
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                              function mostrarErro(texto) {
                                                                                                                                                                                                                                mensagemErro.textContent = texto;
                                                                                                                                                                                                                                  areaResultado.hidden = true;
                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                  