// Lista para armazenar as tarefas cadastradas
let tarefas = [];
let proximoCodigo = 1;

// 1. Cadastrar uma nova tarefa (com validações)
function cadastrarTarefa(titulo, prioridade) {
    // Validação: título com no mínimo 5 caracteres
        if (!titulo || titulo.trim().length < 5) {
                console.log("Erro: O título deve ter no mínimo 5 caracteres.");
                        return;
                            }

                                // Validação: prioridade entre 1 (alta) e 3 (baixa)
                                    if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
                                            console.log("Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
                                                    return;
                                                        }

                                                            const novaTarefa = {
                                                                    codigo: proximoCodigo++,
                                                                            titulo: titulo.trim(),
                                                                                    prioridade: prioridade,
                                                                                            concluida: false
                                                                                                };

                                                                                                    tarefas.push(novaTarefa);
                                                                                                        console.log(`Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
                                                                                                        }

                                                                                                        // 2. Listar as tarefas cadastradas
                                                                                                        function listarTarefas() {
                                                                                                            console.log("\n--- LISTA DE TAREFAS ---");

                                                                                                                if (tarefas.length === 0) {
                                                                                                                        console.log("Nenhuma tarefa cadastrada.");
                                                                                                                                return;
                                                                                                                                    }

                                                                                                                                        tarefas.forEach(tarefa => {
                                                                                                                                                const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";
                                                                                                                                                        console.log(`Código: ${tarefa.codigo} | Título: ${tarefa.titulo} | Prioridade: ${tarefa.prioridade} | Status: ${statusTexto}`);
                                                                                                                                                            });
                                                                                                                                                                console.log("------------------------\n");
                                                                                                                                                                }

                                                                                                                                                                // 3. Marcar uma tarefa como concluída
                                                                                                                                                                function concluirTarefa(codigo) {
                                                                                                                                                                    const tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                                                                        if (!tarefa) {
                                                                                                                                                                                console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
                                                                                                                                                                                        return;
                                                                                                                                                                                            }

                                                                                                                                                                                                tarefa.concluida = true;
                                                                                                                                                                                                    console.log(`Tarefa "${tarefa.titulo}" marcada como concluída!`);
                                                                                                                                                                                                    }

                                                                                                                                                                                                    // 4. Alterar a prioridade de uma tarefa
                                                                                                                                                                                                    function alterarPrioridade(codigo, novaPrioridade) {
                                                                                                                                                                                                        // Validação da nova prioridade
                                                                                                                                                                                                            if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
                                                                                                                                                                                                                    console.log("Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                    const tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                                                                                                                                        if (!tarefa) {
                                                                                                                                                                                                                                                console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                                                                                                    console.log(`Prioridade da tarefa "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    // ==========================================
                                                                                                                                                                                                                                                                    // TESTANDO O SISTEMA
                                                                                                                                                                                                                                                                    // ==========================================

                                                                                                                                                                                                                                                                    // Tentativas inválidas (para testar as regras de validação)
                                                                                                                                                                                                                                                                    cadastrarTarefa("Ler", 1);              // Erro: menos de 5 caracteres
                                                                                                                                                                                                                                                                    cadastrarTarefa("Estudar JS", 5);       // Erro: prioridade fora de 1 a 3

                                                                                                                                                                                                                                                                    // Cadastros válidos
                                                                                                                                                                                                                                                                    cadastrarTarefa("Estudar JavaScript", 1);
                                                                                                                                                                                                                                                                    cadastrarTarefa("Fazer exercícios da mentoria", 2);
                                                                                                                                                                                                                                                                    cadastrarTarefa("Revisar código HTML", 3);

                                                                                                                                                                                                                                                                    // Listando tarefas
                                                                                                                                                                                                                                                                    listarTarefas();

                                                                                                                                                                                                                                                                    // Marcando tarefa como concluída
                                                                                                                                                                                                                                                                    concluirTarefa(1);

                                                                                                                                                                                                                                                                    // Alterando prioridade
                                                                                                                                                                                                                                                                    alterarPrioridade(3, 1);

                                                                                                                                                                                                                                                                    // Listando novamente para ver as alterações
                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                    