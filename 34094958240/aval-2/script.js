// Lista de tarefas cadastradas
let tarefas = [
  { codigo: "T01", titulo: "Revisar lógica de programação", prioridade: 1, concluida: false },
    { codigo: "T02", titulo: "Entregar exercício de JavaScript", prioridade: 2, concluida: true }
    ];

    function formatarPrioridade(valor) {
      if (valor === 1) return "1 (Alta)";
        if (valor === 2) return "2 (Média)";
          return "3 (Baixa)";
          }

          // 1. Cadastrar uma nova tarefa com validação de título e prioridade
          function cadastrarTarefa() {
            const codigo = document.getElementById("codigo").value.trim();
              const titulo = document.getElementById("titulo").value.trim();
                const prioridade = parseInt(document.getElementById("prioridade").value, 10);

                  if (!codigo) {
                      mostrarMensagem("Informe o código da tarefa.");
                          return;
                            }

                              if (titulo.length < 5) {
                                  mostrarMensagem("O título deve ter no mínimo 5 caracteres.");
                                      return;
                                        }

                                          if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
                                              mostrarMensagem("A prioridade deve estar entre 1 (alta) e 3 (baixa).");
                                                  return;
                                                    }

                                                      const duplicada = tarefas.some(t => t.codigo === codigo);
                                                        if (duplicada) {
                                                            mostrarMensagem("Já existe uma tarefa com esse código.");
                                                                return;
                                                                  }

                                                                    tarefas.push({
                                                                        codigo: codigo,
                                                                            titulo: titulo,
                                                                                prioridade: prioridade,
                                                                                    concluida: false
                                                                                      });

                                                                                        document.getElementById("codigo").value = "";
                                                                                          document.getElementById("titulo").value = "";
                                                                                            document.getElementById("prioridade").value = "2";

                                                                                              mostrarMensagem("Tarefa cadastrada com sucesso!");
                                                                                                listarTarefas();
                                                                                                }

                                                                                                // 2. Listar as tarefas cadastradas
                                                                                                function listarTarefas() {
                                                                                                  const tabela = document.getElementById("tabelaTarefas");
                                                                                                    tabela.innerHTML = "";

                                                                                                      if (tarefas.length === 0) {
                                                                                                          tabela.innerHTML = "<tr><td colspan='4'>Nenhuma tarefa cadastrada.</td></tr>";
                                                                                                              return;
                                                                                                                }

                                                                                                                  for (let i = 0; i < tarefas.length; i++) {
                                                                                                                      const tarefa = tarefas[i];
                                                                                                                          const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";

                                                                                                                              const linha = `
                                                                                                                                    <tr>
                                                                                                                                            <td>${tarefa.codigo}</td>
                                                                                                                                                    <td>${tarefa.titulo}</td>
                                                                                                                                                            <td>${formatarPrioridade(tarefa.prioridade)}</td>
                                                                                                                                                                    <td>${statusTexto}</td>
                                                                                                                                                                          </tr>
                                                                                                                                                                              `;
                                                                                                                                                                                  tabela.innerHTML += linha;
                                                                                                                                                                                    }
                                                                                                                                                                                    }

                                                                                                                                                                                    // 3. Marcar uma tarefa como concluída
                                                                                                                                                                                    function marcarConcluida() {
                                                                                                                                                                                      const codigo = document.getElementById("codigoConcluir").value.trim();

                                                                                                                                                                                        if (!codigo) {
                                                                                                                                                                                            mostrarMensagem("Informe o código da tarefa para concluir.");
                                                                                                                                                                                                return;
                                                                                                                                                                                                  }

                                                                                                                                                                                                    const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                      if (!tarefa) {
                                                                                                                                                                                                          mostrarMensagem("Tarefa não encontrada com esse código.");
                                                                                                                                                                                                              return;
                                                                                                                                                                                                                }

                                                                                                                                                                                                                  tarefa.concluida = true;
                                                                                                                                                                                                                    document.getElementById("codigoConcluir").value = "";

                                                                                                                                                                                                                      mostrarMensagem(`Tarefa "${tarefa.titulo}" marcada como concluída!`);
                                                                                                                                                                                                                        listarTarefas();
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        // 4. Alterar a prioridade de uma tarefa (entre 1 e 3)
                                                                                                                                                                                                                        function alterarPrioridade() {
                                                                                                                                                                                                                          const codigo = document.getElementById("codigoPrioridade").value.trim();
                                                                                                                                                                                                                            const novaPrioridade = parseInt(document.getElementById("novaPrioridade").value, 10);

                                                                                                                                                                                                                              if (!codigo) {
                                                                                                                                                                                                                                  mostrarMensagem("Informe o código da tarefa para alterar a prioridade.");
                                                                                                                                                                                                                                      return;
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                          if (isNaN(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
                                                                                                                                                                                                                                              mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
                                                                                                                                                                                                                                                  return;
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                      const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                                                                                                                                                                        if (!tarefa) {
                                                                                                                                                                                                                                                            mostrarMensagem("Tarefa não encontrada com esse código.");
                                                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                    tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                                                                                                      document.getElementById("codigoPrioridade").value = "";

                                                                                                                                                                                                                                                                        mostrarMensagem(`Prioridade da tarefa "${tarefa.titulo}" alterada para ${formatarPrioridade(novaPrioridade)}.`);
                                                                                                                                                                                                                                                                          listarTarefas();
                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                          function mostrarMensagem(texto) {
                                                                                                                                                                                                                                                                            document.getElementById("mensagem").textContent = texto;
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            listarTarefas();
                                                                                                                                                                                                                                                                            