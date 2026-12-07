let tarefas = [];

function cadastrarTarefa() {
  let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
      let prioridade = Number(document.getElementById("prioridade").value);

        if (titulo.length < 5) {
            alert("O título deve ter no mínimo 5 caracteres!");
                return;
                  }

                    if (prioridade < 1 || prioridade > 3) {
                        alert("A prioridade deve ser entre 1 e 3!");
                            return;
                              }

                                tarefas.push({ codigo, titulo, prioridade, concluida: false });
                                  listarTarefas();
                                    alert("Tarefa cadastrada!");
                                    }

                                    function listarTarefas() {
                                      let lista = document.getElementById("lista");
                                        lista.innerHTML = "";

                                          for (let i = 0; i < tarefas.length; i++) {
                                              let t = tarefas[i];
                                                  lista.innerHTML += `
                                                        <li class="${t.concluida ? 'concluida' : ''}">
                                                                <span class="tarefa-titulo">${t.titulo}</span>
                                                                        <span class="tarefa-info">Código: ${t.codigo} | Prioridade: ${t.prioridade} | ${t.concluida ? 'Concluída' : 'Pendente'}</span>
                                                                                <button class="btn-pequeno" onclick="concluirTarefa(${i})">Marcar como concluída</button>
                                                                                        <button class="btn-pequeno" onclick="alterarPrioridade(${i})">Alterar prioridade</button>
                                                                                              </li>
                                                                                                  `;
                                                                                                    }
                                                                                                    }

                                                                                                    function concluirTarefa(i) {
                                                                                                      tarefas[i].concluida = true;
                                                                                                        listarTarefas();
                                                                                                        }

                                                                                                        function alterarPrioridade(i) {
                                                                                                          let nova = Number(prompt("Nova prioridade (1 a 3):"));
                                                                                                            if (nova < 1 || nova > 3) {
                                                                                                                alert("Prioridade inválida!");
                                                                                                                    return;
                                                                                                                      }
                                                                                                                        tarefas[i].prioridade = nova;
                                                                                                                          listarTarefas();
                                                                                                                          }