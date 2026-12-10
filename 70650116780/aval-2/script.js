
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const lista = document.getElementById("lista");
const btCadastrar = document.getElementById("btCadastrar");

let tarefas = [];
let codigo = 1;

// Cadastrar tarefa
btCadastrar.onclick = function() {

    let nome = titulo.value.trim();
        let prioridadeValor = Number(prioridade.value);

            if (nome.length < 5) {
                    alert("O título deve ter no mínimo 5 caracteres!");
                            return;
                                }

                                    if (prioridadeValor < 1 || prioridadeValor > 3) {
                                            alert("A prioridade deve ser entre 1 e 3!");
                                                    return;
                                                        }

                                                            let novaTarefa = {
                                                                    codigo: codigo,
                                                                            titulo: nome,
                                                                                    prioridade: prioridadeValor,
                                                                                            concluida: false
                                                                                                };

                                                                                                    tarefas.push(novaTarefa);

                                                                                                        codigo++;

                                                                                                            titulo.value = "";
                                                                                                                prioridade.value = "1";

                                                                                                                    listarTarefas();
                                                                                                                    };

                                                                                                                    // Listar tarefas
                                                                                                                    function listarTarefas() {

                                                                                                                        lista.innerHTML = "";

                                                                                                                            if (tarefas.length === 0) {
                                                                                                                                    lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
                                                                                                                                            return;
                                                                                                                                                }

                                                                                                                                                    tarefas.forEach(function(tarefa) {

                                                                                                                                                            let status = tarefa.concluida
                                                                                                                                                                        ? "Concluída"
                                                                                                                                                                                    : "Pendente";

                                                                                                                                                                                            let div = document.createElement("div");
                                                                                                                                                                                                    div.className = "tarefa";

                                                                                                                                                                                                            div.innerHTML = `
                                                                                                                                                                                                                        <h3>${tarefa.titulo}</h3>
                                                                                                                                                                                                                                    <p>Código: ${tarefa.codigo}</p>
                                                                                                                                                                                                                                                <p>Prioridade: ${tarefa.prioridade}</p>
                                                                                                                                                                                                                                                            <p>Status: ${status}</p>

                                                                                                                                                                                                                                                                        <button onclick="concluirTarefa(${tarefa.codigo})">
                                                                                                                                                                                                                                                                                        Concluir tarefa
                                                                                                                                                                                                                                                                                                    </button>

                                                                                                                                                                                                                                                                                                                <button onclick="alterarPrioridade(${tarefa.codigo})">
                                                                                                                                                                                                                                                                                                                                Alterar prioridade
                                                                                                                                                                                                                                                                                                                                            </button>
                                                                                                                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                                                                                                                            lista.appendChild(div);
                                                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                // Marcar tarefa como concluída
                                                                                                                                                                                                                                                                                                                                                                function concluirTarefa(codigoTarefa) {

                                                                                                                                                                                                                                                                                                                                                                    let tarefa = tarefas.find(function(item) {
                                                                                                                                                                                                                                                                                                                                                                            return item.codigo === codigoTarefa;
                                                                                                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                                                                                                    if (tarefa) {
                                                                                                                                                                                                                                                                                                                                                                                            tarefa.concluida = true;
                                                                                                                                                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                        // Alterar prioridade
                                                                                                                                                                                                                                                                                                                                                                                                        function alterarPrioridade(codigoTarefa) {

                                                                                                                                                                                                                                                                                                                                                                                                            let tarefa = tarefas.find(function(item) {
                                                                                                                                                                                                                                                                                                                                                                                                                    return item.codigo === codigoTarefa;
                                                                                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                                                                            if (tarefa) {

                                                                                                                                                                                                                                                                                                                                                                                                                                    let novaPrioridade = Number(
                                                                                                                                                                                                                                                                                                                                                                                                                                                prompt("Digite a nova prioridade (1, 2 ou 3):")
                                                                                                                                                                                                                                                                                                                                                                                                                                                        );

                                                                                                                                                                                                                                                                                                                                                                                                                                                                if (![1, 2, 3].includes(novaPrioridade)) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            alert("Prioridade inválida! Digite 1, 2 ou 3.");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        tarefa.prioridade = novaPrioridade;

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    // Mostrar lista inicialmente
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    