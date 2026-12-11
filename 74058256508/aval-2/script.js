let tarefas = [];
let codigo = 1;

function cadastrar() {
    let titulo = document.getElementById("titulo").value;
        let prioridade = Number(document.getElementById("prioridade").value);

            if (titulo.length < 5) {
                    alert("O título deve ter no mínimo 5 caracteres.");
                            return;
                                }

                                    if (prioridade < 1 || prioridade > 3) {
                                            alert("A prioridade deve ser entre 1 e 3.");
                                                    return;
                                                        }

                                                            tarefas.push({
                                                                    codigo: codigo++,
                                                                            titulo: titulo,
                                                                                    prioridade: prioridade,
                                                                                            concluida: false
                                                                                                });

                                                                                                    document.getElementById("titulo").value = "";
                                                                                                        document.getElementById("prioridade").value = "";

                                                                                                            listar();
                                                                                                            }

                                                                                                            function listar() {
                                                                                                                let lista = document.getElementById("lista");
                                                                                                                    lista.innerHTML = "";

                                                                                                                        tarefas.forEach((tarefa) => {
                                                                                                                                let item = document.createElement("li");

                                                                                                                                        if (tarefa.concluida) {
                                                                                                                                                    item.classList.add("concluida");
                                                                                                                                                            }

                                                                                                                                                                    item.innerHTML = `
                                                                                                                                                                                <strong>${tarefa.codigo}</strong> -
                                                                                                                                                                                            ${tarefa.titulo} |
                                                                                                                                                                                                        Prioridade: ${tarefa.prioridade}
                                                                                                                                                                                                                    <br><br>
                                                                                                                                                                                                                                <button onclick="concluir(${tarefa.codigo})">Concluir</button>
                                                                                                                                                                                                                                            <button onclick="alterar(${tarefa.codigo})">Alterar Prioridade</button>
                                                                                                                                                                                                                                                    `;

                                                                                                                                                                                                                                                            lista.appendChild(item);
                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                function concluir(codigo) {
                                                                                                                                                                                                                                                                    let tarefa = tarefas.find(t => t.codigo === codigo);

                                                                                                                                                                                                                                                                        if (tarefa) {
                                                                                                                                                                                                                                                                                tarefa.concluida = true;
                                                                                                                                                                                                                                                                                        listar();
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                            function alterar(codigo) {
                                                                                                                                                                                                                                                                                                let nova = Number(prompt("Nova prioridade (1-3):"));

                                                                                                                                                                                                                                                                                                    if (nova >= 1 && nova <= 3) {
                                                                                                                                                                                                                                                                                                            let tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                                                                                                                    tarefa.prioridade = nova;
                                                                                                                                                                                                                                                                                                                            listar();
                                                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                                                        alert("Prioridade inválida.");
                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                            }