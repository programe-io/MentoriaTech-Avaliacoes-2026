const tarefas = [];
let proximoCodigo = 1;

function cadastrarTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
      console.log("Erro: título deve ter no mínimo 5 caracteres.");
          return;
            }
              if (prioridade < 1 || prioridade > 3) {
                  console.log("Erro: prioridade deve ser entre 1 (alta) e 3 (baixa).");
                      return;
                        }
                          tarefas.push({
                              codigo: proximoCodigo++,
                                  titulo,
                                      prioridade,
                                          concluida: false
                                            });
                                            }

                                            function listarTarefas() {
                                              if (tarefas.length === 0) {
                                                  console.log("Nenhuma tarefa cadastrada.");
                                                      return;
                                                        }
                                                          const labels = { 1: "Alta", 2: "Média", 3: "Baixa" };
                                                            tarefas.forEach(t =>
                                                                console.log(
                                                                      `#${t.codigo} | ${t.titulo} | Prio: ${labels[t.prioridade]} | ${t.concluida ? "Concluída" : "Pendente"}`
                                                                          )
                                                                            );
                                                                            }

                                                                            function concluirTarefa(codigo) {
                                                                              const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                if (tarefa) tarefa.concluida = true;
                                                                                  else console.log("Tarefa não encontrada.");
                                                                                  }

                                                                                  function alterarPrioridade(codigo, novaPrioridade) {
                                                                                    if (novaPrioridade < 1 || novaPrioridade > 3) {
                                                                                        console.log("Erro: prioridade deve ser entre 1 e 3.");
                                                                                            return;
                                                                                              }
                                                                                                const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                  if (tarefa) tarefa.prioridade = novaPrioridade;
                                                                                                    else console.log("Tarefa não encontrada.");
                                                                                                    }

                                                                                                    // Exemplo de uso:
                                                                                                    cadastrarTarefa("Estudar JS", 1);
                                                                                                    cadastrarTarefa("Fazer login", 2);
                                                                                                    cadastrarTarefa("Reunião", 3);
                                                                                                    concluirTarefa(1);
                                                                                                    alterarPrioridade(2, 1);
                                                                                                    listarTarefas();   