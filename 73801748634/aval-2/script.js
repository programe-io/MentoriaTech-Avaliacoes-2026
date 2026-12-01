// Lista que armazena os objetos de tarefas
let tarefas = [];
let proximoCodigo = 1;

// Função para cadastrar nova tarefa com validações
function cadastrarTarefa() {
  const inputTitulo = document.getElementById("titulo");
    const selectPrioridade = document.getElementById("prioridade");
      const msgErro = document.getElementById("mensagem-erro");

        const titulo = inputTitulo.value.trim();
          const prioridade = Number(selectPrioridade.value);

            // Regra de validação 1: Título com no mínimo 5 caracteres
              if (titulo.length < 5) {
                  msgErro.textContent = "Erro: O título deve ter no mínimo 5 caracteres.";
                      return;
                        }

                          // Regra de validação 2: Prioridade entre 1 (alta) e 3 (baixa)
                            if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
                                msgErro.textContent = "Erro: A prioridade deve ser um valor entre 1 e 3.";
                                    return;
                                      }

                                        // Limpa mensagem de erro caso passe nas validações
                                          msgErro.textContent = "";

                                            // Criação do objeto da tarefa
                                              const novaTarefa = {
                                                  codigo: proximoCodigo++,
                                                      titulo: titulo,
                                                          prioridade: prioridade,
                                                              concluida: false
                                                                };

                                                                  tarefas.push(novaTarefa);
                                                                    inputTitulo.value = ""; // Limpa o campo

                                                                      listarTarefas();
                                                                      }

                                                                      // Função para listar todas as tarefas cadastradas na tela
                                                                      function listarTarefas() {
                                                                        const lista = document.getElementById("lista-tarefas");
                                                                          lista.innerHTML = "";

                                                                            if (tarefas.length === 0) {
                                                                                lista.innerHTML = "<li>Nenhuma tarefa cadastrada ainda.</li>";
                                                                                    return;
                                                                                      }

                                                                                        tarefas.forEach((tarefa) => {
                                                                                            const item = document.createElement("li");
                                                                                                const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";
                                                                                                    const classeConcluida = tarefa.concluida ? "concluida" : "";

                                                                                                        item.innerHTML = `
                                                                                                              <div class="${classeConcluida}">
                                                                                                                      <strong>#${tarefa.codigo} - ${tarefa.titulo}</strong><br>
                                                                                                                              Prioridade: ${tarefa.prioridade} (${descricaoPrioridade(tarefa.prioridade)}) | 
                                                                                                                                      Status: <strong>${statusTexto}</strong>
                                                                                                                                            </div>
                                                                                                                                                  <div class="acoes">
                                                                                                                                                          <button class="btn-acao" onclick="marcarComoConcluida(${tarefa.codigo})">
                                                                                                                                                                    ${tarefa.concluida ? "Concluída ✔" : "Marcar como Concluída"}
                                                                                                                                                                            </button>
                                                                                                                                                                                    <button class="btn-acao" onclick="alterarPrioridade(${tarefa.codigo})">
                                                                                                                                                                                              Alterar Prioridade
                                                                                                                                                                                                      </button>
                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                `;

                                                                                                                                                                                                                    lista.appendChild(item);
                                                                                                                                                                                                                      });
                                                                                                                                                                                                                      }

                                                                                                                                                                                                                      // Função para marcar uma tarefa como concluída pelo código
                                                                                                                                                                                                                      function marcarComoConcluida(codigo) {
                                                                                                                                                                                                                        const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                          if (tarefa) {
                                                                                                                                                                                                                              tarefa.concluida = true;
                                                                                                                                                                                                                                  listarTarefas();
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    // Função para alterar a prioridade validando entre 1 e 3
                                                                                                                                                                                                                                    function alterarPrioridade(codigo) {
                                                                                                                                                                                                                                      const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                                        if (!tarefa) return;

                                                                                                                                                                                                                                          const entrada = prompt(`Digite a nova prioridade para "${tarefa.titulo}" (1 = Alta, 2 = Média, 3 = Baixa):`);
                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                              if (entrada === null) return; // Usuário cancelou

                                                                                                                                                                                                                                                const novaPrioridade = Number(entrada);

                                                                                                                                                                                                                                                  // Validação da nova prioridade
                                                                                                                                                                                                                                                    if (isNaN(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
                                                                                                                                                                                                                                                        alert("Prioridade inválida! Informe um número inteiro entre 1 (alta) e 3 (baixa).");
                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                                                                                                  listarTarefas();
                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                  // Auxiliar para exibir o texto da prioridade
                                                                                                                                                                                                                                                                  function descricaoPrioridade(valor) {
                                                                                                                                                                                                                                                                    if (valor === 1) return "Alta";
                                                                                                                                                                                                                                                                      if (valor === 2) return "Média";
                                                                                                                                                                                                                                                                        return "Baixa";
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        // Inicializa a listagem ao carregar
                                                                                                                                                                                                                                                                        listarTarefas();
                                                                                                                                                                                                                                                                        