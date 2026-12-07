
let tarefas = [];
let codigo = 1;

function cadastrarTarefa() {
    let titulo = document.getElementById("titulo").value;
        let prioridade = Number(document.getElementById("prioridade").value);

            if (titulo.trim().length < 5) {
                    alert("O título deve ter no mínimo 5 caracteres!");
                            return;
                                }

                                    if (prioridade < 1 || prioridade > 3) {
                                            alert("A prioridade deve ser entre 1 e 3!");
                                                    return;
                                                        }

                                                            let tarefa = {
                                                                    codigo: codigo,
                                                                            titulo: titulo,
                                                                                    prioridade: prioridade,
                                                                                            concluida: false
                                                                                                };

                                                                                                    tarefas.push(tarefa);
                                                                                                        codigo++;

                                                                                                            document.getElementById("titulo").value = "";

                                                                                                                listarTarefas();
                                                                                                                }

                                                                                                                function listarTarefas() {
                                                                                                                    let lista = document.getElementById("lista");
                                                                                                                        lista.innerHTML = "";

                                                                                                                            tarefas.forEach(function(tarefa) {
                                                                                                                                    let div = document.createElement("div");
                                                                                                                                            div.className = "tarefa";

                                                                                                                                                    div.innerHTML = `
                                                                                                                                                                <strong>Código:</strong> ${tarefa.codigo}<br>
                                                                                                                                                                            <span class="${tarefa.concluida ? 'concluida' : ''}">
                                                                                                                                                                                            <strong>Título:</strong> ${tarefa.titulo}<br>
                                                                                                                                                                                                            <strong>Prioridade:</strong> ${tarefa.prioridade}<br>
                                                                                                                                                                                                                            <strong>Status:</strong> ${tarefa.concluida ? 'Concluída' : 'Pendente'}
                                                                                                                                                                                                                                        </span>

                                                                                                                                                                                                                                                    <div class="acoes">
                                                                                                                                                                                                                                                                    <button onclick="concluirTarefa(${tarefa.codigo})">
                                                                                                                                                                                                                                                                                        Concluir
                                                                                                                                                                                                                                                                                                        </button>

                                                                                                                                                                                                                                                                                                                        <button onclick="alterarPrioridade(${tarefa.codigo})">
                                                                                                                                                                                                                                                                                                                                            Alterar prioridade
                                                                                                                                                                                                                                                                                                                                                            </button>
                                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                                `;

                                                                                                                                                                                                                                                                                                                                                                                        lista.appendChild(div);
                                                                                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                            function concluirTarefa(codigo) {
                                                                                                                                                                                                                                                                                                                                                                                                let tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                                                                                                                                                                                                                                                                                                    tarefa.concluida = true;

                                                                                                                                                                                                                                                                                                                                                                                                        listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                        function alterarPrioridade(codigo) {
                                                                                                                                                                                                                                                                                                                                                                                                            let tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                                                                                                                                                                                                                                                                                                                let novaPrioridade = Number(prompt("Digite a nova prioridade (1, 2 ou 3):"));

                                                                                                                                                                                                                                                                                                                                                                                                                    if (novaPrioridade >= 1 && novaPrioridade <= 3) {
                                                                                                                                                                                                                                                                                                                                                                                                                            tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                                                                                                                                                                                alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                    