// Lista (Array) de Tarefas
let tarefas = [];

function validarTarefa(titulo, prioridade){
    if(titulo.length < 5){
            throw new Error("O título deve ter no mínimo cinco caracteres");
                }

                    if(prioridade < 1 || prioridade > 3){
                            throw new Error("A prioridade deve ser um valor entre 1 e 3");
                                }
                                }

                                // Cadastrar uma nova tarefa
                                function cadastrarTarefa(titulo, prioridade){
                                    validarTarefa(titulo, prioridade);

                                        let novaTarefa = {
                                                "codigo": tarefas.length + 1,
                                                        "titulo": titulo,
                                                                "prioridade": prioridade,
                                                                        "concluida": false
                                                                            }

                                                                                tarefas.push(novaTarefa);
                                                                                }

                                                                                // Listar as tarefas cadastradas
                                                                                function listarTarefas(){
                                                                                    console.log(tarefas);
                                                                                    }

                                                                                    // Marcar uma tarefa como concluída
                                                                                    function concluirTarefa(codigoTarefa){
                                                                                        const tarefa = tarefas.find(t => t.codigo === codigoTarefa);

                                                                                            if(tarefa){
                                                                                                    tarefa.concluida = true;
                                                                                                        }
                                                                                                            else{
                                                                                                                    throw new Error("Tarefa não encontrada");
                                                                                                                        }
                                                                                                                        }

                                                                                                                        // Alterar a prioridade de uma tarefa
                                                                                                                        function atualizarPrioridade(codigoTarefa, novaPrioridade){
                                                                                                                            if(novaPrioridade < 1 || novaPrioridade > 3){
                                                                                                                                    throw new Error("A prioridade deve ser um valor entre 1 e 3");
                                                                                                                                        }

                                                                                                                                            const tarefa = tarefas.find(t => t.codigo === codigoTarefa);

                                                                                                                                                if(tarefa){
                                                                                                                                                        tarefa.prioridade = novaPrioridade;
                                                                                                                                                            }
                                                                                                                                                                else{
                                                                                                                                                                        throw new Error("Tarefa não encontrada");
                                                                                                                                                                            }
                                                                                                                                                                            }


                                                                                                                                                                            // ------------------------
                                                                                                                                                                            // Testando as funções

                                                                                                                                                                            listarTarefas();

                                                                                                                                                                            cadastrarTarefa("Estudar JavaScript", 1);
                                                                                                                                                                            cadastrarTarefa("Fazer atividade", 2);
                                                                                                                                                                            cadastrarTarefa("Organizar quarto", 3);

                                                                                                                                                                            listarTarefas();

                                                                                                                                                                            concluirTarefa(1);

                                                                                                                                                                            listarTarefas();

                                                                                                                                                                            atualizarPrioridade(2, 1);

                                                                                                                                                                            listarTarefas();