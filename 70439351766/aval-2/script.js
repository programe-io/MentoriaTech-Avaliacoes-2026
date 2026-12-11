// Array de objetos para armazenar as tarefas
let tarefas = [];
let proximoCodigo = 1;

// Seleção dos elementos do DOM
const formTarefa = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo-tarefa');
const selectPrioridade = document.getElementById('prioridade-tarefa');
const divErro = document.getElementById('mensagem-erro');
const listaTarefasElement = document.getElementById('lista-tarefas');

// Função auxiliar para retornar a descrição textual da prioridade
function obterTextoPrioridade(prioridade) {
  switch (prioridade) {
      case 1:
            return 'Alta';
                case 2:
                      return 'Média';
                          case 3:
                                return 'Baixa';
                                    default:
                                          return 'Desconhecida';
                                            }
                                            }

                                            // Função para exibir ou limpar mensagens de erro
                                            function exibirErro(mensagem) {
                                              if (mensagem) {
                                                  divErro.textContent = mensagem;
                                                      divErro.classList.add('ativo');
                                                        } else {
                                                            divErro.textContent = '';
                                                                divErro.classList.remove('ativo');
                                                                  }
                                                                  }

                                                                  // Função para validar os dados da tarefa
                                                                  function validarDados(titulo, prioridade) {
                                                                    if (!titulo || titulo.trim().length < 5) {
                                                                        return 'Erro: O título da tarefa deve possuir no mínimo 5 caracteres.';
                                                                          }

                                                                            if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
                                                                                return 'Erro: Selecione uma prioridade válida entre 1 (Alta), 2 (Média) e 3 (Baixa).';
                                                                                  }

                                                                                    return null;
                                                                                    }

                                                                                    // Função para cadastrar uma nova tarefa
                                                                                    function cadastrarTarefa(titulo, prioridade) {
                                                                                      const erro = validarDados(titulo, prioridade);

                                                                                        if (erro) {
                                                                                            exibirErro(erro);
                                                                                                return false;
                                                                                                  }

                                                                                                    exibirErro(null);

                                                                                                      const novaTarefa = {
                                                                                                          codigo: proximoCodigo++,
                                                                                                              titulo: titulo.trim(),
                                                                                                                  prioridade: Number(prioridade),
                                                                                                                      concluida: false
                                                                                                                        };

                                                                                                                          tarefas.push(novaTarefa);
                                                                                                                            render();
                                                                                                                              return true;
                                                                                                                              }

                                                                                                                              // Função para marcar uma tarefa como concluída
                                                                                                                              function concluirTarefa(codigo) {
                                                                                                                                const tarefa = tarefas.find(item => item.codigo === codigo);

                                                                                                                                  if (tarefa && !tarefa.concluida) {
                                                                                                                                      tarefa.concluida = true;
                                                                                                                                          render();
                                                                                                                                            }
                                                                                                                                            }

                                                                                                                                            // Função para alterar a prioridade de uma tarefa (cicla entre 1, 2 e 3)
                                                                                                                                            function alterarPrioridade(codigo) {
                                                                                                                                              const tarefa = tarefas.find(item => item.codigo === codigo);

                                                                                                                                                if (tarefa) {
                                                                                                                                                    // Se for 1 vai para 2, se for 2 vai para 3, se for 3 volta para 1
                                                                                                                                                        const novaPrioridade = tarefa.prioridade >= 3 ? 1 : tarefa.prioridade + 1;

                                                                                                                                                            if (novaPrioridade >= 1 && novaPrioridade <= 3) {
                                                                                                                                                                  tarefa.prioridade = novaPrioridade;
                                                                                                                                                                        render();
                                                                                                                                                                            } else {
                                                                                                                                                                                  exibirErro('Erro: A prioridade deve estar entre 1 e 3.');
                                                                                                                                                                                      }
                                                                                                                                                                                        }
                                                                                                                                                                                        }

                                                                                                                                                                                        // Função responsável por listar/atualizar todas as tarefas na tela
                                                                                                                                                                                        function render() {
                                                                                                                                                                                          listaTarefasElement.innerHTML = '';

                                                                                                                                                                                            if (tarefas.length === 0) {
                                                                                                                                                                                                const itemVazio = document.createElement('li');
                                                                                                                                                                                                    itemVazio.className = 'mensagem-vazia';
                                                                                                                                                                                                        itemVazio.textContent = 'Nenhuma tarefa cadastrada no momento.';
                                                                                                                                                                                                            listaTarefasElement.appendChild(itemVazio);
                                                                                                                                                                                                                return;
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                    tarefas.forEach(tarefa => {
                                                                                                                                                                                                                        const li = document.createElement('li');
                                                                                                                                                                                                                            li.className = `tarefa-item prioridade-${tarefa.prioridade} ${tarefa.concluida ? 'concluida' : ''}`;

                                                                                                                                                                                                                                // Bloco de informações da tarefa
                                                                                                                                                                                                                                    const divInfo = document.createElement('div');
                                                                                                                                                                                                                                        divInfo.className = 'tarefa-info';

                                                                                                                                                                                                                                            const divCabecalho = document.createElement('div');
                                                                                                                                                                                                                                                divCabecalho.className = 'tarefa-cabecalho';

                                                                                                                                                                                                                                                    const spanCodigo = document.createElement('span');
                                                                                                                                                                                                                                                        spanCodigo.className = 'tarefa-codigo';
                                                                                                                                                                                                                                                            spanCodigo.textContent = `#${tarefa.codigo}`;

                                                                                                                                                                                                                                                                const spanPrioridade = document.createElement('span');
                                                                                                                                                                                                                                                                    spanPrioridade.className = `badge-prioridade badge-${tarefa.prioridade}`;
                                                                                                                                                                                                                                                                        spanPrioridade.textContent = `Prioridade ${tarefa.prioridade} (${obterTextoPrioridade(tarefa.prioridade)})`;

                                                                                                                                                                                                                                                                            const spanStatus = document.createElement('span');
                                                                                                                                                                                                                                                                                spanStatus.className = 'badge-status';
                                                                                                                                                                                                                                                                                    spanStatus.textContent = tarefa.concluida ? 'Concluída' : 'Pendente';

                                                                                                                                                                                                                                                                                        divCabecalho.appendChild(spanCodigo);
                                                                                                                                                                                                                                                                                            divCabecalho.appendChild(spanPrioridade);
                                                                                                                                                                                                                                                                                                divCabecalho.appendChild(spanStatus);

                                                                                                                                                                                                                                                                                                    const spanTitulo = document.createElement('span');
                                                                                                                                                                                                                                                                                                        spanTitulo.className = 'tarefa-titulo';
                                                                                                                                                                                                                                                                                                            spanTitulo.textContent = tarefa.titulo;

                                                                                                                                                                                                                                                                                                                divInfo.appendChild(divCabecalho);
                                                                                                                                                                                                                                                                                                                    divInfo.appendChild(spanTitulo);

                                                                                                                                                                                                                                                                                                                        // Bloco de botões de ação
                                                                                                                                                                                                                                                                                                                            const divAcoes = document.createElement('div');
                                                                                                                                                                                                                                                                                                                                divAcoes.className = 'tarefa-acoes';

                                                                                                                                                                                                                                                                                                                                    const btnConcluir = document.createElement('button');
                                                                                                                                                                                                                                                                                                                                        btnConcluir.type = 'button';
                                                                                                                                                                                                                                                                                                                                            btnConcluir.className = 'btn-acao btn-concluir';
                                                                                                                                                                                                                                                                                                                                                btnConcluir.textContent = tarefa.concluida ? 'Concluída' : 'Concluir';
                                                                                                                                                                                                                                                                                                                                                    btnConcluir.disabled = tarefa.concluida;
                                                                                                                                                                                                                                                                                                                                                        btnConcluir.addEventListener('click', () => concluirTarefa(tarefa.codigo));

                                                                                                                                                                                                                                                                                                                                                            const btnPrioridade = document.createElement('button');
                                                                                                                                                                                                                                                                                                                                                                btnPrioridade.type = 'button';
                                                                                                                                                                                                                                                                                                                                                                    btnPrioridade.className = 'btn-acao btn-prioridade';
                                                                                                                                                                                                                                                                                                                                                                        btnPrioridade.textContent = 'Alterar Prioridade';
                                                                                                                                                                                                                                                                                                                                                                            btnPrioridade.addEventListener('click', () => alterarPrioridade(tarefa.codigo));

                                                                                                                                                                                                                                                                                                                                                                                divAcoes.appendChild(btnConcluir);
                                                                                                                                                                                                                                                                                                                                                                                    divAcoes.appendChild(btnPrioridade);

                                                                                                                                                                                                                                                                                                                                                                                        li.appendChild(divInfo);
                                                                                                                                                                                                                                                                                                                                                                                            li.appendChild(divAcoes);
                                                                                                                                                                                                                                                                                                                                                                                                listaTarefasElement.appendChild(li);
                                                                                                                                                                                                                                                                                                                                                                                                  });
                                                                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                                                                  // Evento de envio do formulário
                                                                                                                                                                                                                                                                                                                                                                                                  formTarefa.addEventListener('submit', function (event) {
                                                                                                                                                                                                                                                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                                                                                                                                                                                                                                                      const titulo = inputTitulo.value;
                                                                                                                                                                                                                                                                                                                                                                                                        const prioridade = Number(selectPrioridade.value);

                                                                                                                                                                                                                                                                                                                                                                                                          const sucesso = cadastrarTarefa(titulo, prioridade);

                                                                                                                                                                                                                                                                                                                                                                                                            if (sucesso) {
                                                                                                                                                                                                                                                                                                                                                                                                                formTarefa.reset();
                                                                                                                                                                                                                                                                                                                                                                                                                    inputTitulo.focus();
                                                                                                                                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                                                                                                                                                                                                      // Inicializa a listagem na carga da página
                                                                                                                                                                                                                                                                                                                                                                                                                      render();
                                                                                                                                                                                                                                                                                                                                                                                                                      