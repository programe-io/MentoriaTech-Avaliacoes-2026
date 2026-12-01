let tarefas = [];
let proximoCodigo = 0;


function validarDadosDaTarefa(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.length < 5) {
            throw new Error("O título deve ter no mínimo cinco caracteres");
                }

                    if (prioridade < 1 || prioridade > 3) {
                            throw new Error("A prioridade deve estar entre 1 e 3");
                                }
                                }


                                function cadastrarTarefa(titulo, prioridade) {
                                    validarDadosDaTarefa(titulo, prioridade);

                                        proximoCodigo++;

                                            let novaTarefa = {
                                                    codigo: proximoCodigo,
                                                            titulo: titulo,
                                                                    prioridade: prioridade,
                                                                            status: true
                                                                                };

                                                                                    tarefas.push(novaTarefa);

                                                                                        return novaTarefa;
                                                                                        }


                                                                                        function listarTarefas() {
                                                                                            return tarefas;
                                                                                            }


                                                                                            function buscarTarefa(codigo) {
                                                                                                const tarefa = tarefas.find(
                                                                                                        (t) => t.codigo === codigo
                                                                                                            );

                                                                                                                if (!tarefa) {
                                                                                                                        throw new Error("Tarefa não encontrada");
                                                                                                                            }

                                                                                                                                return tarefa;
                                                                                                                                }


                                                                                                                                function concluirTarefa(codigo) {
                                                                                                                                    const tarefa = buscarTarefa(codigo);

                                                                                                                                        if (tarefa.status === false) {
                                                                                                                                                throw new Error("A tarefa já está concluída");
                                                                                                                                                    }

                                                                                                                                                        tarefa.status = false;
                                                                                                                                                        }


                                                                                                                                                        function alterarPrioridade(codigo, novaPrioridade) {
                                                                                                                                                            const tarefa = buscarTarefa(codigo);

                                                                                                                                                                validarDadosDaTarefa(
                                                                                                                                                                        tarefa.titulo,
                                                                                                                                                                                novaPrioridade
                                                                                                                                                                                    );

                                                                                                                                                                                        tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                        }
                                                                                                                                                                                        