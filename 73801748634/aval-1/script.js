let tarefas = [];
let proximoCodigo = 1;

function exibirMensagem(texto, tipo) {
  const box = document.getElementById("mensagem");
    box.textContent = texto;
      box.className = `mensagem ${tipo}`;
      }

      function validarPrioridade(prioridade) {
        return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
        }

        // 1. Cadastrar nova tarefa
        function cadastrarTarefa() {
          const inputTitulo = document.getElementById("titulo");
            const selectPrioridade = document.getElementById("prioridade");

              const titulo = inputTitulo.value.trim();
                const prioridade = Number(selectPrioridade.value);

                  // Validação: mínimo 5 caracteres
                    if (titulo.length < 5) {
                        exibirMensagem("❌ Erro: O título deve ter no mínimo 5 caracteres.", "erro");
                            return;
                              }

                                // Validação: prioridade entre 1 e 3
                                  if (!validarPrioridade(prioridade)) {
                                      exibirMensagem("❌ Erro: A prioridade deve estar entre 1 e 3.", "erro");
                                          return;
                                            }

                                              const novaTarefa = {
                                                  codigo: proximoCodigo++,
                                                      titulo: titulo,
                                                          prioridade: prioridade,
                                                              concluida: false
                                                                };

                                                                  tarefas.push(novaTarefa);
                                                                    inputTitulo.value = "";
                                                                      exibirMensagem(`✅ Tarefa "${novaTarefa.titulo}" cadastrada!`, "sucesso");
                                                                        listarTarefas();
                                                                        }

                                                                        // 2. Listar tarefas na tela
                                                                        function listarTarefas() {
                                                                          const ul = document.getElementById("lista-tarefas");
                                                                            const avisoVazio = document.getElementById("aviso-vazio");
                                                                              ul.innerHTML = "";

                                                                                if (tarefas.length === 0) {
                                                                                    avisoVazio.style.display = "block";
                                                                                        return;
                                                                                          }

                                                                                            avisoVazio.style.display = "none";

                                                                                              tarefas.forEach((tarefa) => {
                                                                                                  const li = document.createElement("li");
                                                                                                      if (tarefa.concluida) li.classList.add("concluida");

                                                                                                          li.innerHTML = `
                                                                                                                <div class="info-tarefa">
                                                                                                                        <span class="codigo">Código #${tarefa.codigo} • ${tarefa.concluida ? "Concluída" : "Pendente"}</span>
                                                                                                                                <span class="titulo-tarefa"><strong>${tarefa.titulo}</strong></span>
                                                                                                                                      </div>

                                                                                                                                            <div class="acoes">
                                                                                                                                                    <span class="badge prio-${tarefa.prioridade}">P${tarefa.prioridade}</span>
                                                                                                                                                            
                                                                                                                                                                    <select onchange="alterarPrioridade(${tarefa.codigo}, this.value)" title="Alterar prioridade">
                                                                                                                                                                              <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Alta (1)</option>
                                                                                                                                                                                        <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Média (2)</option>
                                                                                                                                                                                                  <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Baixa (3)</option>
                                                                                                                                                                                                          </select>

                                                                                                                                                                                                                  <button class="btn-concluir" onclick="concluirTarefa(${tarefa.codigo})" ${tarefa.concluida ? "disabled" : ""}>
                                                                                                                                                                                                                            ${tarefa.concluida ? "Feita" : "Concluir"}
                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                              `;

                                                                                                                                                                                                                                                  ul.appendChild(li);
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    // 3. Marcar como concluída
                                                                                                                                                                                                                                                    function concluirTarefa(codigo) {
                                                                                                                                                                                                                                                      const tarefa = tarefas.find((t) => t.codigo === codigo);
                                                                                                                                                                                                                                                        if (tarefa) {
                                                                                                                                                                                                                                                            tarefa.concluida = true;
                                                                                                                                                                                                                                                                exibirMensagem(`✅ Tarefa #${codigo} marcada como concluída.`, "sucesso");
                                                                                                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                      // 4. Alterar prioridade
                                                                                                                                                                                                                                                                      function alterarPrioridade(codigo, novaPrioridade) {
                                                                                                                                                                                                                                                                        const prioridadeNum = Number(novaPrioridade);
                                                                                                                                                                                                                                                                          if (!validarPrioridade(prioridadeNum)) return;

                                                                                                                                                                                                                                                                            const tarefa = tarefas.find((t) => t.codigo === codigo);
                                                                                                                                                                                                                                                                              if (tarefa) {
                                                                                                                                                                                                                                                                                  tarefa.prioridade = prioridadeNum;
                                                                                                                                                                                                                                                                                      exibirMensagem(`✅ Prioridade da tarefa #${codigo} atualizada.`, "sucesso");
                                                                                                                                                                                                                                                                                          listarTarefas();
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            