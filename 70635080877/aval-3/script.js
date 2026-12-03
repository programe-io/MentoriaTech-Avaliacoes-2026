    altura: dados.altura,
        peso: dados.peso,
          };
            pessoas.push(novaPessoa);
            }

            // Desafio da Parte 2: Remover registro
            function removerPessoa(id) {
              pessoas = pessoas.filter((pessoa) => pessoa.id !== id);
                salvar();
                  render();
                  }

                  // ==========================================
                  // MANIPULAÇÃO DO DOM E RENDERIZAÇÃO
                  // ==========================================

                  function criarCelula(texto) {
                    const td = document.createElement('td');
                      td.textContent = texto;
                        return td;
                        }

                        function criarLinha(pessoa) {
                          const tr = document.createElement('tr');
                            tr.dataset.id = pessoa.id;

                              const imc = calcularIMC(pessoa.peso, pessoa.altura);
                                const classificacao = classificarIMC(imc);

                                  tr.appendChild(criarCelula(pessoa.nome));
                                    tr.appendChild(criarCelula(`${pessoa.idade} anos`));
                                      tr.appendChild(criarCelula(`${formatar(pessoa.altura, 2)} m`));
                                        tr.appendChild(criarCelula(`${formatar(pessoa.peso, 1)} KG`));
                                          tr.appendChild(criarCelula(formatar(imc, 1)));

                                            // Coluna Classificação com Selo colorido
                                              const tdClassificacao = document.createElement('td');
                                                const selo = document.createElement('span');
                                                  selo.classList.add('selo', classificacao.classe);
                                                    selo.textContent = classificacao.texto;
                                                      tdClassificacao.appendChild(selo);
                                                        tr.appendChild(tdClassificacao);

                                                          // Coluna Ações (Desafio: Botão Apagar)
                                                            const tdAcoes = document.createElement('td');
                                                              const btnApagar = document.createElement('button');
                                                                btnApagar.type = 'button';
                                                                  btnApagar.classList.add('btn', 'btn-apagar');
                                                                    btnApagar.textContent = 'Apagar';
                                                                      btnApagar.addEventListener('click', () => removerPessoa(pessoa.id));
                                                                        tdAcoes.appendChild(btnApagar);
                                                                          tr.appendChild(tdAcoes);

                                                                            return tr;
                                                                            }

                                                                            function render() {
                                                                              tabelaPessoas.innerHTML = '';

                                                                                if (pessoas.length === 0) {
                                                                                    const tr = document.createElement('tr');
                                                                                        const td = document.createElement('td');
                                                                                            td.colSpan = 7;
                                                                                                td.classList.add('vazio');
                                                                                                    td.textContent = 'Nenhuma pessoa cadastrada ainda';
                                                                                                        tr.appendChild(td);
                                                                                                            tabelaPessoas.appendChild(tr);
                                                                                                                return;
                                                                                                                  }

                                                                                                                    pessoas.forEach((pessoa) => {
                                                                                                                        const linha = criarLinha(pessoa);
                                                                                                                            tabelaPessoas.appendChild(linha);
                                                                                                                              });
                                                                                                                              }

                                                                                                                              // ==========================================
                                                                                                                              // EVENTOS E INICIALIZAÇÃO
                                                                                                                              // ==========================================

                                                                                                                              formPessoa.addEventListener('submit', (e) => {
                                                                                                                                e.preventDefault();

                                                                                                                                  const dados = lerFormulario();
                                                                                                                                    const erro = validarDados(dados);

                                                                                                                                      if (erro !== '') {
                                                                                                                                          mostrarErro(erro);
                                                                                                                                              return;
                                                                                                                                                }

                                                                                                                                                  limparErro();
                                                                                                                                                    adicionarPessoa(dados);
                                                                                                                                                      salvar();
                                                                                                                                                        formPessoa.reset();
                                                                                                                                                          inputNome.focus();
                                                                                                                                                            render();
                                                                                                                                                            });

                                                                                                                                                            btnCancelar.addEventListener('click', () => {
                                                                                                                                                              formPessoa.reset();
                                                                                                                                                                limparErro();
                                                                                                                                                                  inputNome.focus();
                                                                                                                                                                  });

                                                                                                                                                                  // Inicialização da aplicação
                                                                                                                                                                  pessoas = carregarPessoas();
                                                                                                                                                                  ajustarContador();
                                                                                                                                                                  render();