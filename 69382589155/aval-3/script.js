document.addEventListener('DOMContentLoaded', () => {
      // 1. Seleção dos elementos do HTML
        const formCep = document.getElementById('form-cep');
          const inputCep = document.getElementById('input-cep');
            const mensagemStatus = document.getElementById('mensagem-status');
              const resultadoCard = document.getElementById('resultado-card');

                const resLogradouro = document.getElementById('res-logradouro');
                  const resBairro = document.getElementById('res-bairro');
                    const resCidade = document.getElementById('res-cidade');
                      const resDdd = document.getElementById('res-ddd');

                        const btnCopiar = document.getElementById('btn-copiar');
                          const listaHistorico = document.getElementById('lista-historico');

                            // Carrega o histórico salvo (máximo de 5 CEPs)
                              let historico = JSON.parse(localStorage.getItem('historico_ceps')) || [];

                                // 2. Máscara automática no campo de CEP (00000-000)
                                  inputCep.addEventListener('input', (evento) => {
                                      let valor = evento.target.value.replace(/\D/g, '');
                                          if (valor.length > 5) {
                                                valor = valor.slice(0, 5) + '-' + valor.slice(5, 8);
                                                    }
                                                        evento.target.value = valor;
                                                          });

                                                            // 3. Função assíncrona para consultar a API do ViaCEP
                                                              async function buscarCep(cepDigitado) {
                                                                  const cepLimpo = cepDigitado.replace(/\D/g, '');

                                                                      if (cepLimpo.length !== 8) {
                                                                            mostrarStatus('Digite um CEP válido com 8 números.', true);
                                                                                  resultadoCard.hidden = true;
                                                                                        return;
                                                                                            }

                                                                                                mostrarStatus('Buscando endereço...', false);
                                                                                                    resultadoCard.hidden = true;

                                                                                                        try {
                                                                                                              const resposta = await fetch(`https://viacep.com.br{cepLimpo}/json/`);
                                                                                                                    if (!resposta.ok) throw new Error('Falha na conexão com o servidor.');

                                                                                                                          const dados = await resposta.json();

                                                                                                                                if (dados.erro) {
                                                                                                                                        mostrarStatus('CEP não encontrado na base de dados.', true);
                                                                                                                                                return;
                                                                                                                                                      }

                                                                                                                                                            // Preenche os dados no cartão (trata campos vazios de CEPs únicos)
                                                                                                                                                                  resLogradouro.textContent = dados.logradouro || 'CEP único (sem rua específica)';
                                                                                                                                                                        resBairro.textContent = dados.bairro || 'Centro / Área geral';
                                                                                                                                                                              resCidade.textContent = `${dados.localidade} - ${dados.uf}`;
                                                                                                                                                                                    resDdd.textContent = `(${dados.ddd})`;

                                                                                                                                                                                          mostrarStatus('', false);
                                                                                                                                                                                                resultadoCard.hidden = false;
                                                                                                                                                                                                      btnCopiar.textContent = 'Copiar endereço';

                                                                                                                                                                                                            salvarNoHistorico(dados.cep);
                                                                                                                                                                                                                } catch (erro) {
                                                                                                                                                                                                                      mostrarStatus('Erro ao consultar o CEP. Verifique sua internet.', true);
                                                                                                                                                                                                                          }
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                              // 4. Exibe mensagens de carregamento ou erro
                                                                                                                                                                                                                                function mostrarStatus(texto, isErro) {
                                                                                                                                                                                                                                    mensagemStatus.textContent = texto;
                                                                                                                                                                                                                                        mensagemStatus.classList.toggle('erro', isErro);
                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                            // 5. Gerencia o histórico recente
                                                                                                                                                                                                                                              function salvarNoHistorico(cepFormatado) {
                                                                                                                                                                                                                                                  historico = historico.filter(item => item !== cepFormatado);
                                                                                                                                                                                                                                                      historico.unshift(cepFormatado);
                                                                                                                                                                                                                                                          if (historico.length > 5) historico.pop();

                                                                                                                                                                                                                                                              localStorage.setItem('historico_ceps', JSON.stringify(historico));
                                                                                                                                                                                                                                                                  renderizarHistorico();
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                      function renderizarHistorico() {
                                                                                                                                                                                                                                                                          listaHistorico.innerHTML = '';

                                                                                                                                                                                                                                                                              historico.forEach(cep => {
                                                                                                                                                                                                                                                                                    const li = document.createElement('li');
                                                                                                                                                                                                                                                                                          li.textContent = cep;
                                                                                                                                                                                                                                                                                                li.title = 'Clique para buscar novamente';
                                                                                                                                                                                                                                                                                                      li.addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                              inputCep.value = cep;
                                                                                                                                                                                                                                                                                                                      buscarCep(cep);
                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                  listaHistorico.appendChild(li);
                                                                                                                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                          // 6. Botão de copiar endereço completo
                                                                                                                                                                                                                                                                                                                                            btnCopiar.addEventListener('click', async () => {
                                                                                                                                                                                                                                                                                                                                                const textoEndereco = `${resLogradouro.textContent}, ${resBairro.textContent} - ${resCidade.textContent} (CEP: ${inputCep.value})`;

                                                                                                                                                                                                                                                                                                                                                    try {
                                                                                                                                                                                                                                                                                                                                                          await navigator.clipboard.writeText(textoEndereco);
                                                                                                                                                                                                                                                                                                                                                                btnCopiar.textContent = '✓ Endereço copiado!';
                                                                                                                                                                                                                                                                                                                                                                      setTimeout(() => {
                                                                                                                                                                                                                                                                                                                                                                              btnCopiar.textContent = 'Copiar endereço';
                                                                                                                                                                                                                                                                                                                                                                                    }, 2000);
                                                                                                                                                                                                                                                                                                                                                                                        } catch {
                                                                                                                                                                                                                                                                                                                                                                                              alert('Não foi possível copiar automaticamente.');
                                                                                                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                                                                      // 7. Evento de envio do formulário
                                                                                                                                                                                                                                                                                                                                                                                                        formCep.addEventListener('submit', (evento) => {
                                                                                                                                                                                                                                                                                                                                                                                                            evento.preventDefault();
                                                                                                                                                                                                                                                                                                                                                                                                                buscarCep(inputCep.value);
                                                                                                                                                                                                                                                                                                                                                                                                                  });

                                                                                                                                                                                                                                                                                                                                                                                                                    // Inicializa o histórico na tela
                                                                                                                                                                                                                                                                                                                                                                                                                      renderizarHistorico();
                                                                                                                                                                                                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                                                                                                                                                                                                      
})