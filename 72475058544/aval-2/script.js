let tarefas = [];
let geradorCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
      throw new Error("O titulo deve ter no minimo cinco caracteres");
        }
          if (prioridade < 1 || prioridade > 3) {
              throw new Error("A prioridade deve estar entre 1 e 3");
                }
                }

                function cadastrarTarefa() {
                  let titulo = document.getElementById("titulo").value;
                    let prioridade = Number(document.getElementById("prioridade").value);
                      let erro = document.getElementById("erro");

                        try {
                            validarDadosDaTarefa(titulo, prioridade);
                                geradorCodigo++;

                                    tarefas.push({
                                          codigo: geradorCodigo,
                                                titulo: titulo,
                                                      prioridade: prioridade,
                                                            status: true
                                                                });

                                                                    erro.textContent = "";
                                                                        document.getElementById("titulo").value = "";
                                                                            listarTarefas();
                                                                              } catch (e) {
                                                                                  erro.textContent = e.message;
                                                                                    }
                                                                                    }

                                                                                    function buscarTarefa(codigo) {
                                                                                      let tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                        if (!tarefa) throw new Error("Codigo nao encontrado");
                                                                                          return tarefa;
                                                                                          }

                                                                                          function concluirTarefa(codigo) {
                                                                                            try {
                                                                                                let tarefa = buscarTarefa(codigo);
                                                                                                    if (tarefa.status === false) throw new Error("A tarefa ja estava concluida");
                                                                                                        tarefa.status = false;
                                                                                                            listarTarefas();
                                                                                                              } catch (e) {
                                                                                                                  alert(e.message);
                                                                                                                    }
                                                                                                                    }

                                                                                                                    function alterarPrioridade(codigo) {
                                                                                                                      let nova = Number(prompt("Nova prioridade (1 a 3):"));
                                                                                                                        try {
                                                                                                                            let tarefa = buscarTarefa(codigo);
                                                                                                                                validarDadosDaTarefa(tarefa.titulo, nova);
                                                                                                                                    tarefa.prioridade = nova;
                                                                                                                                        listarTarefas();
                                                                                                                                          } catch (e) {
                                                                                                                                              alert(e.message);
                                                                                                                                                }
                                                                                                                                                }

                                                                                                                                                function listarTarefas() {
                                                                                                                                                  let lista = document.getElementById("lista");
                                                                                                                                                    lista.innerHTML = "";

                                                                                                                                                      tarefas.forEach(tarefa => {
                                                                                                                                                          lista.innerHTML += `
                                                                                                                                                                <div class="tarefa ${tarefa.status ? "" : "concluida"}">
                                                                                                                                                                        <div>
                                                                                                                                                                                  <strong>#${tarefa.codigo} - ${tarefa.titulo}</strong><br>
                                                                                                                                                                                            Prioridade: ${tarefa.prioridade} | ${tarefa.status ? "Em execução" : "Concluída"}
                                                                                                                                                                                                    </div>
                                                                                                                                                                                                            <div class="botoes">
                                                                                                                                                                                                                      <button onclick="concluirTarefa(${tarefa.codigo})">Concluir</button>
                                                                                                                                                                                                                                <button onclick="alterarPrioridade(${tarefa.codigo})">Prioridade</button>
                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                  `;
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    }