
let tarefas = JSON.parse(localStorage.getItem("minhasTarefas")) || [];

function salvarTarefas() {
  localStorage.setItem("minhasTarefas", JSON.stringify(tarefas));
  }

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, letra => ({
        "&": "&amp;",
            "<": "&lt;",
                ">": "&gt;",
                    '"': "&quot;",
                        "'": "&#39;"
                          })[letra]);
                          }

                          function adicionarTarefa() {
                            const campo = document.getElementById("nomeTarefa");
                              const data = document.getElementById("dataTarefa").value;
                                const nome = campo.value.trim();

                                  if (!nome) {
                                      alert("Digite o nome da tarefa!");
                                          return;
                                            }

                                              tarefas.push({
                                                  id: Date.now(),
                                                      nome: nome,
                                                          data: data,
                                                              concluida: false
                                                                });

                                                                  campo.value = "";
                                                                    document.getElementById("dataTarefa").value = "";

                                                                      salvarTarefas();
                                                                        mostrarTarefas();
                                                                        }

                                                                        function mostrarTarefas() {
                                                                          const lista = document.getElementById("listaTarefas");
                                                                            lista.innerHTML = "";

                                                                              tarefas.forEach(tarefa => {
                                                                                  const elemento = document.createElement("div");
                                                                                      elemento.className = "tarefa";

                                                                                          const titulo = document.createElement("h3");
                                                                                              titulo.className = tarefa.concluida ? "feita" : "";
                                                                                                  titulo.textContent = tarefa.nome;

                                                                                                      const data = document.createElement("p");
                                                                                                          data.textContent = tarefa.data
                                                                                                                ? "Prazo: " + tarefa.data.split("-").reverse().join("/")
                                                                                                                      : "Sem prazo definido";

                                                                                                                          const status = document.createElement("p");
                                                                                                                              status.textContent = tarefa.concluida
                                                                                                                                    ? "Concluída"
                                                                                                                                          : "Pendente";

                                                                                                                                              const concluir = document.createElement("button");
                                                                                                                                                  concluir.textContent = tarefa.concluida
                                                                                                                                                        ? "Reabrir"
                                                                                                                                                              : "Concluir";
                                                                                                                                                                  concluir.onclick = () => concluirTarefa(tarefa.id);

                                                                                                                                                                      const editar = document.createElement("button");
                                                                                                                                                                          editar.textContent = "Editar";
                                                                                                                                                                              editar.onclick = () => editarTarefa(tarefa.id);

                                                                                                                                                                                  const excluir = document.createElement("button");
                                                                                                                                                                                      excluir.textContent = "Excluir";
                                                                                                                                                                                          excluir.onclick = () => excluirTarefa(tarefa.id);

                                                                                                                                                                                              elemento.append(titulo, data, status, concluir, editar, excluir);
                                                                                                                                                                                                  lista.appendChild(elemento);
                                                                                                                                                                                                    });

                                                                                                                                                                                                      if (tarefas.length === 0) {
                                                                                                                                                                                                          lista.innerHTML = '<p class="vazia">Nenhuma tarefa cadastrada.</p>';
                                                                                                                                                                                                            }

                                                                                                                                                                                                              document.getElementById("pendentes").textContent =
                                                                                                                                                                                                                  tarefas.filter(t => !t.concluida).length;

                                                                                                                                                                                                                    document.getElementById("concluidas").textContent =
                                                                                                                                                                                                                        tarefas.filter(t => t.concluida).length;
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        function concluirTarefa(id) {
                                                                                                                                                                                                                          const tarefa = tarefas.find(t => t.id === id);
                                                                                                                                                                                                                            tarefa.concluida = !tarefa.concluida;
                                                                                                                                                                                                                              salvarTarefas();
                                                                                                                                                                                                                                mostrarTarefas();
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                function editarTarefa(id) {
                                                                                                                                                                                                                                  const tarefa = tarefas.find(t => t.id === id);
                                                                                                                                                                                                                                    const novoNome = prompt("Digite o novo nome:", tarefa.nome);

                                                                                                                                                                                                                                      if (novoNome && novoNome.trim()) {
                                                                                                                                                                                                                                          tarefa.nome = novoNome.trim();
                                                                                                                                                                                                                                              salvarTarefas();
                                                                                                                                                                                                                                                  mostrarTarefas();
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    function excluirTarefa(id) {
                                                                                                                                                                                                                                                      if (confirm("Deseja excluir esta tarefa?")) {
                                                                                                                                                                                                                                                          tarefas = tarefas.filter(t => t.id !== id);
                                                                                                                                                                                                                                                              salvarTarefas();
                                                                                                                                                                                                                                                                  mostrarTarefas();
                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    mostrarTarefas();
                                                                                                                                                                                                                                                                    