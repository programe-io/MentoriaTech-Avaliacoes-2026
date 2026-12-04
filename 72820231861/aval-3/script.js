
let tarefas = [];

function cadastrarTarefa() {
    let titulo = document.getElementById("titulo").value.trim();
        let prioridade = Number(document.getElementById("prioridade").value);

            if (titulo.length < 5) {
                    alert("O título deve ter no mínimo 5 caracteres!");
                            return;
                                }

                                    if (prioridade < 1 || prioridade > 3) {
                                            alert("A prioridade deve ser entre 1 e 3!");
                                                    return;
                                                        }

                                                            let tarefa = {
                                                                    titulo: titulo,
                                                                            prioridade: prioridade,
                                                                                    concluida: false
                                                                                        };

                                                                                            tarefas.push(tarefa);

                                                                                                document.getElementById("titulo").value = "";

                                                                                                    listarTarefas();
                                                                                                    }

                                                                                                    function listarTarefas() {
                                                                                                        let lista = document.getElementById("lista");
                                                                                                            lista.innerHTML = "";

                                                                                                                tarefas.forEach((tarefa, index) => {
                                                                                                                        let div = document.createElement("div");
                                                                                                                                div.className = "tarefa";

                                                                                                                                        div.innerHTML = `
                                                                                                                                                    <strong class="${tarefa.concluida ? 'concluida' : ''}">
                                                                                                                                                                    ${tarefa.titulo}
                                                                                                                                                                                </strong>
                                                                                                                                                                                            <p>Prioridade: ${tarefa.prioridade}</p>
                                                                                                                                                                                                        <p>Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>

                                                                                                                                                                                                                    <div class="acoes">
                                                                                                                                                                                                                                    <button onclick="concluirTarefa(${index})">
                                                                                                                                                                                                                                                        Concluir
                                                                                                                                                                                                                                                                        </button>

                                                                                                                                                                                                                                                                                        <button onclick="alterarPrioridade(${index})">
                                                                                                                                                                                                                                                                                                            Alterar prioridade
                                                                                                                                                                                                                                                                                                                            </button>
                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                `;

                                                                                                                                                                                                                                                                                                                                                        lista.appendChild(div);
                                                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                            function concluirTarefa(index) {
                                                                                                                                                                                                                                                                                                                                                                tarefas[index].concluida = true;
                                                                                                                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                    function alterarPrioridade(index) {
                                                                                                                                                                                                                                                                                                                                                                        let novaPrioridade = Number(
                                                                                                                                                                                                                                                                                                                                                                                prompt("Digite a nova prioridade (1, 2 ou 3):")
                                                                                                                                                                                                                                                                                                                                                                                    );

                                                                                                                                                                                                                                                                                                                                                                                        if (![1, 2, 3].includes(novaPrioridade)) {
                                                                                                                                                                                                                                                                                                                                                                                                alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                tarefas[index].prioridade = novaPrioridade;
                                                                                                                                                                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                    