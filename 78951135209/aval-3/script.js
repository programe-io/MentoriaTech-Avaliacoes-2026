class GestorDeTarefas {
      constructor() {
          this.tarefas = [];
            }

              // Adiciona uma nova tarefa com ID único e data de criação
                adicionar(titulo, prioridade = 'média') {
                    const novaTarefa = {
                          id: Date.now() + Math.floor(Math.random() * 1000),
                                titulo,
                                      prioridade,
                                            concluida: false,
                                                  criadaEm: new Date().toLocaleDateString('pt-PT')
                                                      };

                                                          this.tarefas.push(novaTarefa);
                                                              return novaTarefa;
                                                                }

                                                                  // Alterna o estado de conclusão de uma tarefa pelo ID
                                                                    alternarEstado(id) {
                                                                        const tarefa = this.tarefas.find(t => t.id === id);
                                                                            if (!tarefa) {
                                                                                  throw new Error(`Tarefa com ID ${id} não encontrada.`);
                                                                                      }
                                                                                          tarefa.concluida = !tarefa.concluida;
                                                                                              return tarefa;
                                                                                                }

                                                                                                  // Filtra tarefas por estado ou prioridade
                                                                                                    filtrar({ concluida = null, prioridade = null } = {}) {
                                                                                                        return this.tarefas.filter(tarefa => {
                                                                                                              const correspondeEstado = concluida === null || tarefa.concluida === concluida;
                                                                                                                    const correspondePrioridade = prioridade === null || tarefa.prioridade === prioridade;
                                                                                                                          return correspondeEstado && correspondePrioridade;
                                                                                                                              });
                                                                                                                                }

                                                                                                                                  // Calcula estatísticas utilizando reduce
                                                                                                                                    obterEstatisticas() {
                                                                                                                                        return this.tarefas.reduce(
                                                                                                                                              (acc, tarefa) => {
                                                                                                                                                      acc.total++;
                                                                                                                                                              tarefa.concluida ? acc.concluidas++ : acc.pendentes++;
                                                                                                                                                                      return acc;
                                                                                                                                                                            },
                                                                                                                                                                                  { total: 0, concluidas: 0, pendentes: 0 }
                                                                                                                                                                                      );
                                                                                                                                                                                        }

                                                                                                                                                                                          // Simula o envio dos dados para uma API externa
                                                                                                                                                                                            async sincronizarComServidor() {
                                                                                                                                                                                                console.log('A sincronizar dados...');
                                                                                                                                                                                                    return new Promise((resolve)
                                                                                                                                                                                                    
}