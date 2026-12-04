
let tarefas = [];

function cadastrar() {
    let codigo = document.getElementById("codigo").value;
        let titulo = document.getElementById("titulo").value;
            let prioridade = Number(document.getElementById("prioridade").value);

                if (codigo.trim() === "" || titulo.trim().length < 5) {
                        alert("Digite o código e um título com pelo menos 5 caracteres!");
                                return;
                                    }

                                        if (tarefas.some(t => t.codigo === codigo)) {
                                                alert("Código já cadastrado!");
                                                        return;
                                                            }

                                                                tarefas.push({
                                                                        codigo: codigo,
                                                                                titulo: titulo,
                                                                                        prioridade: prioridade,
                                                                                                concluida: false
                                                                                                    });

                                                                                                        listar();

                                                                                                            document.getElementById("codigo").value = "";
                                                                                                                document.getElementById("titulo").value = "";
                                                                                                                }

                                                                                                                function listar() {
                                                                                                                    let lista = document.getElementById("lista");

                                                                                                                        lista.innerHTML = "";

                                                                                                                            tarefas.forEach((tarefa, index) => {
                                                                                                                                    lista.innerHTML += `
                                                                                                                                                <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">
                                                                                                                                                                <h3>${tarefa.titulo}</h3>

                                                                                                                                                                                <p>Código: ${tarefa.codigo}</p>
                                                                                                                                                                                                <p>Prioridade: ${tarefa.prioridade}</p>
                                                                                                                                                                                                                <p>Status: ${tarefa.concluida ? 'Concluída' : 'Pendente'}</p>

                                                                                                                                                                                                                                <button onclick="concluir(${index})">
                                                                                                                                                                                                                                                    Concluir
                                                                                                                                                                                                                                                                    </button>

                                                                                                                                                                                                                                                                                    <button onclick="alterarPrioridade(${index})">
                                                                                                                                                                                                                                                                                                        Alterar Prioridade
                                                                                                                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                            `;
                                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                function concluir(index) {
                                                                                                                                                                                                                                                                                                                                                    tarefas[index].concluida = true;
                                                                                                                                                                                                                                                                                                                                                        listar();
                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                        function alterarPrioridade(index) {
                                                                                                                                                                                                                                                                                                                                                            let nova = prompt("Digite a prioridade: 1 (Alta), 2 (Média) ou 3 (Baixa)");

                                                                                                                                                                                                                                                                                                                                                                if (["1", "2", "3"].includes(nova)) {
                                                                                                                                                                                                                                                                                                                                                                        tarefas[index].prioridade = Number(nova);
                                                                                                                                                                                                                                                                                                                                                                                listar();
                                                                                                                                                                                                                                                                                                                                                                                    } else if (nova !== null) {
                                                                                                                                                                                                                                                                                                                                                                                            alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                