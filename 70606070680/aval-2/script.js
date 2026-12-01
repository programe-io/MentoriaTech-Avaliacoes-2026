const tarefas = [];
let codigo = 0;

// Validar dados
function validar(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.trim().length < 5)
            throw new Error("Título deve ter no mínimo 5 caracteres!");
                if (![1, 2, 3].includes(prioridade))
                        throw new Error("Prioridade deve ser 1, 2 ou 3!");
                        }

                        // Cadastrar tarefa
                        function cadastrar(titulo, prioridade) {
                            validar(titulo, prioridade);
                                tarefas.push({
                                        codigo: ++codigo,
                                                titulo: titulo.trim(),
                                                        prioridade,
                                                                status: true
                                                                    });
                                                                        console.log("Tarefa cadastrada!");
                                                                        }

                                                                        // Listar tarefas
                                                                        function listar() {
                                                                            if (!tarefas.length) return console.log("Nenhuma tarefa cadastrada!");
                                                                                tarefas.forEach(t => console.log(
                                                                                        `Código: ${t.codigo} | Título: ${t.titulo} | Prioridade: ${t.prioridade} | Status: ${t.status ? "Em andamento" : "Concluída"}`
                                                                                            ));
                                                                                            }

                                                                                            // Buscar tarefa
                                                                                            function buscar(codigo) {
                                                                                                const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                    if (!tarefa) throw new Error("Tarefa não encontrada!");
                                                                                                        return tarefa;
                                                                                                        }

                                                                                                        // Concluir tarefa
                                                                                                        function concluir(codigo) {
                                                                                                            const tarefa = buscar(codigo);
                                                                                                                if (!tarefa.status) throw new Error("Tarefa já concluída!");
                                                                                                                    tarefa.status = false;
                                                                                                                        console.log("Tarefa concluída!");
                                                                                                                        }

                                                                                                                        // Alterar prioridade
                                                                                                                        function alterar(codigo, prioridade) {
                                                                                                                            validar("Tarefa válida", prioridade);
                                                                                                                                buscar(codigo).prioridade = prioridade;
                                                                                                                                    console.log("Prioridade alterada!");
                                                                                                                                    }

                                                                                                                                    // Menu principal
                                                                                                                                    async function menu() {
                                                                                                                                        const rl = require("readline").createInterface({
                                                                                                                                                input: process.stdin,
                                                                                                                                                        output: process.stdout
                                                                                                                                                            });
                                                                                                                                                                const perguntar = msg => new Promise(resolve => rl.question(msg, resolve));
                                                                                                                                                                    let opcao;

                                                                                                                                                                        do {
                                                                                                                                                                                console.log(`
                                                                                                                                                                                ===== GERENCIADOR DE TAREFAS =====
                                                                                                                                                                                1 - Cadastrar
                                                                                                                                                                                2 - Listar
                                                                                                                                                                                3 - Concluir
                                                                                                                                                                                4 - Alterar prioridade
                                                                                                                                                                                0 - Sair
                                                                                                                                                                                `);

                                                                                                                                                                                        opcao = await perguntar("Escolha: ");
                                                                                                                                                                                                try {
                                                                                                                                                                                                            if (opcao === "1") {
                                                                                                                                                                                                                            cadastrar(
                                                                                                                                                                                                                                                await perguntar("Título: "),
                                                                                                                                                                                                                                                                    Number(await perguntar("Prioridade (1-Alta, 2-Média, 3-Baixa): "))
                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                } else if (opcao === "2") {
                                                                                                                                                                                                                                                                                                                listar();
                                                                                                                                                                                                                                                                                                                            } else if (opcao === "3") {
                                                                                                                                                                                                                                                                                                                                            concluir(Number(await perguntar("Código: ")));
                                                                                                                                                                                                                                                                                                                                                        } else if (opcao === "4") {
                                                                                                                                                                                                                                                                                                                                                                        alterar(
                                                                                                                                                                                                                                                                                                                                                                                            Number(await perguntar("Código: ")),
                                                                                                                                                                                                                                                                                                                                                                                                                Number(await perguntar("Nova prioridade (1 a 3): "))
                                                                                                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                                                                                                            } else if (opcao === "0") {
                                                                                                                                                                                                                                                                                                                                                                                                                                                            console.log("Sistema encerrado!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        console.log("Opção inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            } catch (erro) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        console.log("ERRO: " + erro.message);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    } while (opcao !== "0");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        rl.close();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        menu();