// Simulação de uma requisição assíncrona (API)
const buscarTarefas = () => {
  return new Promise((resolve) => {
      setTimeout(() => {
            resolve([
                    { id: 1, titulo: "Estudar JavaScript", concluida: true, prioridade: "alta" },
                            { id: 2, titulo: "Fazer exercícios de lógica", concluida: false, prioridade: "media" },
                                    { id: 3, titulo: "Revisar código", concluida: false, prioridade: "alta" }
                                          ]);
                                              }, 1000);
                                                });
                                                };

                                                // Classe para gerenciar as tarefas
                                                class GerenciadorTarefas {
                                                  constructor() {
                                                      this.tarefas = [];
                                                        }

                                                          async carregar() {
                                                              console.log("Carregando tarefas...");
                                                                  this.tarefas = await buscarTarefas();
                                                                    }

                                                                      filtrarPorPrioridade(nivel) {
                                                                          return this.tarefas.filter(({ prioridade }) => prioridade === nivel);
                                                                            }

                                                                              concluirTarefa(id) {
                                                                                  const tarefa = this.tarefas.find((t) => t.id === id);
                                                                                      if (tarefa) {
                                                                                            tarefa.concluida = true;
                                                                                                  console.log(`Tarefa "${tarefa.titulo}" marcada como concluída.`);
                                                                                                      }
                                                                                                        }

                                                                                                          resumo() {
                                                                                                              const total = this.tarefas.length;
                                                                                                                  const concluidas = this.tarefas.filter((t) => t.concluida).length;
                                                                                                                      return `Progresso: ${concluidas} de ${total} tarefas concluídas.`;
                                                                                                                        }
                                                                                                                        }

                                                                                                                        // Execução principal
                                                                                                                        (async () => {
                                                                                                                          const app = new GerenciadorTarefas();
                                                                                                                            await app.carregar();

                                                                                                                              console.log("Alta prioridade:", app.filtrarPorPrioridade("alta"));
                                                                                                                                app.concluirTarefa(2);
                                                                                                                                  console.log(app.resumo());
                                                                                                                                  })();
                                                                                                                                  