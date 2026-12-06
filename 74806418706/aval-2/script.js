// Lista para armazenar as tarefas
let tarefas = [];
let proximoCodigo = 1;

// Função auxiliar para validar a prioridade (entre 1 e 3)
function validarPrioridade(prioridade) {
  return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
  }

  // 1. Cadastrar uma nova tarefa
  function cadastrarTarefa(titulo, prioridade) {
    // Regra de validação: Título com no mínimo 5 caracteres
      if (!titulo || titulo.trim().length < 5) {
          console.log("❌ Erro: O título deve ter no mínimo 5 caracteres.");
              return;
                }

                  // Regra de validação: Prioridade entre 1 (alta) e 3 (baixa)
                    if (!validarPrioridade(prioridade)) {
                        console.log("❌ Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
                            return;
                              }

                                const novaTarefa = {
                                    codigo: proximoCodigo++,
                                        titulo: titulo.trim(),
                                            prioridade: prioridade,
                                                concluida: false
                                                  };

                                                    tarefas.push(novaTarefa);
                                                      console.log(`✅ Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
                                                      }

                                                      // 2. Listar as tarefas cadastradas
                                                      function listarTarefas() {
                                                        console.log("\n--- LISTA DE TAREFAS ---");
                                                          
                                                            if (tarefas.length === 0) {
                                                                console.log("Nenhuma tarefa cadastrada.");
                                                                    return;
                                                                      }

                                                                        const niveisPrioridade = { 1: "Alta", 2: "Média", 3: "Baixa" };

                                                                          tarefas.forEach(tarefa => {
                                                                              const status = tarefa.concluida ? "[Concluída]" : "[Pendente]";
                                                                                  console.log(
                                                                                        `Código: ${tarefa.codigo} | ${status} | Título: ${tarefa.titulo} | Prioridade: ${tarefa.prioridade} (${niveisPrioridade[tarefa.prioridade]})`
                                                                                            );
                                                                                              });
                                                                                                console.log("------------------------\n");
                                                                                                }

                                                                                                // 3. Marcar uma tarefa como concluída
                                                                                                function concluirTarefa(codigo) {
                                                                                                  const tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                    if (!tarefa) {
                                                                                                        console.log(`❌ Erro: Tarefa com código ${codigo} não encontrada.`);
                                                                                                            return;
                                                                                                              }

                                                                                                                tarefa.concluida = true;
                                                                                                                  console.log(`✅ Tarefa "${tarefa.titulo}" marcada como concluída.`);
                                                                                                                  }

                                                                                                                  // 4. Alterar a prioridade de uma tarefa
                                                                                                                  function alterarPrioridade(codigo, novaPrioridade) {
                                                                                                                    const tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                      if (!tarefa) {
                                                                                                                          console.log(`❌ Erro: Tarefa com código ${codigo} não encontrada.`);
                                                                                                                              return;
                                                                                                                                }

                                                                                                                                  // Regra de validação da nova prioridade
                                                                                                                                    if (!validarPrioridade(novaPrioridade)) {
                                                                                                                                        console.log("❌ Erro: A nova prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
                                                                                                                                            return;
                                                                                                                                              }

                                                                                                                                                tarefa.prioridade = novaPrioridade;
                                                                                                                                                  console.log(`✅ Prioridade da tarefa "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
                                                                                                                                                  }

                                                                                                                                                  // ==========================================
                                                                                                                                                  // TESTANDO O ALGORITMO
                                                                                                                                                  // ==========================================

                                                                                                                                                  // Testando validações com erro:
                                                                                                                                                  cadastrarTarefa("Ler", 1);              // Erro: menos de 5 caracteres
                                                                                                                                                  cadastrarTarefa("Estudar JS", 5);     // Erro: prioridade inválida

                                                                                                                                                  // Cadastrando tarefas válidas:
                                                                                                                                                  cadastrarTarefa("Estudar JavaScript", 1);
                                                                                                                                                  cadastrarTarefa("Fazer exercícios", 2);
                                                                                                                                                  cadastrarTarefa("Organizar mesa", 3);

                                                                                                                                                  // Listando tarefas:
                                                                                                                                                  listarTarefas();

                                                                                                                                                  // Concluindo a tarefa de código 1:
                                                                                                                                                  concluirTarefa(1);

                                                                                                                                                  // Alterando a prioridade da tarefa de código 3 para 1 (Alta):
                                                                                                                                                  alterarPrioridade(3, 1);

                                                                                                                                                  // Listando novamente para ver as alterações:
                                                                                                                                                  listarTarefas();
                                                                                                                                                  