// Array que armazena os objetos das tarefas
let tarefas = [];
let proximoCodigo = 1;

// Elementos do DOM
const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagemErro = document.getElementById('mensagem-erro');

// 1. Cadastrar uma nova tarefa (com validações)
function cadastrarTarefa(titulo, prioridade) {
  mensagemErro.textContent = '';
    const tituloLimpo = titulo.trim();
      const prioridadeNum = Number(prioridade);

        // Regra de validação 1: Mínimo de 5 caracteres
          if (tituloLimpo.length < 5) {
              mensagemErro.textContent = 'Erro: O título deve ter no mínimo 5 caracteres.';
                  return;
                    }

                      // Regra de validação 2: Prioridade entre 1 e 3
                        if (prioridadeNum < 1 || prioridadeNum > 3 || isNaN(prioridadeNum)) {
                            mensagemErro.textContent = 'Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).';
                                return;
                                  }

                                    const novaTarefa = {
                                        codigo: proximoCodigo++,
                                            titulo: tituloLimpo,
                                                prioridade: prioridadeNum,
                                                    concluida: false
                                                      };

                                                        tarefas.push(novaTarefa);
                                                          listarTarefas();
                                                            form.reset();
                                                            }

                                                            // 2. Listar as tarefas cadastradas na tela
                                                            function listarTarefas() {
                                                              listaTarefas.innerHTML = '';

                                                                if (tarefas.length === 0) {
                                                                    listaTarefas.innerHTML = '<li>Nenhuma tarefa cadastrada.</li>';
                                                                        return;
                                                                          }

                                                                            tarefas.forEach((tarefa) => {
                                                                                const li = document.createElement('li');
                                                                                    li.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;

                                                                                        const textoStatus = tarefa.concluida ? 'Concluída' : 'Pendente';

                                                                                            li.innerHTML = `
                                                                                                  <div class="info">
                                                                                                          <strong>#${tarefa.codigo}</strong> - ${tarefa.titulo} <br>
                                                                                                                  <small>Status: ${textoStatus}</small>
                                                                                                                        </div>
                                                                                                                              <div class="acoes">
                                                                                                                                      <select onchange="alterarPrioridade(${tarefa.codigo}, this.value)" title="Alterar prioridade">
                                                                                                                                                <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>1 - Alta</option>
                                                                                                                                                          <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>2 - Média</option>
                                                                                                                                                                    <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>3 - Baixa</option>
                                                                                                                                                                            </select>
                                                                                                                                                                                    <button 
                                                                                                                                                                                              class="btn-concluir" 
                                                                                                                                                                                                        onclick="marcarComoConcluida(${tarefa.codigo})"
                                                                                                                                                                                                                  ${tarefa.concluida ? 'disabled' : ''}>
                                                                                                                                                                                                                            ${tarefa.concluida ? 'Concluída' : 'Concluir'}
                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                              `;

                                                                                                                                                                                                                                                  listaTarefas.appendChild(li);
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    // 3. Marcar uma tarefa como concluída
                                                                                                                                                                                                                                                    function marcarComoConcluida(codigo) {
                                                                                                                                                                                                                                                      const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                                                        if (tarefa) {
                                                                                                                                                                                                                                                            tarefa.concluida = true;
                                                                                                                                                                                                                                                                listarTarefas();
                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                  // 4. Alterar a prioridade de uma tarefa
                                                                                                                                                                                                                                                                  function alterarPrioridade(codigo, novaPrioridade) {
                                                                                                                                                                                                                                                                    const prioridadeNum = Number(novaPrioridade);

                                                                                                                                                                                                                                                                      // Validação da nova prioridade
                                                                                                                                                                                                                                                                        if (prioridadeNum < 1 || prioridadeNum > 3) {
                                                                                                                                                                                                                                                                            alert('Prioridade inválida! Escolha entre 1 e 3.');
                                                                                                                                                                                                                                                                                listarTarefas();
                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                        const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                                                                                          if (tarefa) {
                                                                                                                                                                                                                                                                                              tarefa.prioridade = prioridadeNum;
                                                                                                                                                                                                                                                                                                  listarTarefas();
                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                    // Evento de envio do formulário
                                                                                                                                                                                                                                                                                                    form.addEventListener('submit', (evento) => {
                                                                                                                                                                                                                                                                                                      evento.preventDefault();
                                                                                                                                                                                                                                                                                                        cadastrarTarefa(inputTitulo.value, selectPrioridade.value);
                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                        // Inicializa a lista vazia ao carregar
                                                                                                                                                                                                                                                                                                        listarTarefas();
                                                                                                                                                                                                                                                                                                        