let tarefas = [];
let proximoCodigo = 1;

const form = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const mensagemEl = document.getElementById("mensagem");
const listaTarefasEl = document.getElementById("lista-tarefas");

function exibirMensagem(texto, tipo) {
  mensagemEl.textContent = texto;
    mensagemEl.className = `mensagem ${tipo}`;
    }

    function validarTarefa(titulo, prioridade) {
      if (typeof titulo !== "string" || titulo.trim().length < 5) {
          return "O título deve ter no mínimo 5 caracteres.";
            }
              if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
                  return "A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).";
                    }
                      return null;
                      }

                      function cadastrarTarefa(titulo, prioridade) {
                        const erro = validarTarefa(titulo, prioridade);
                          if (erro) {
                              exibirMensagem(erro, "erro");
                                  return;
                                    }

                                      tarefas.push({
                                          codigo: proximoCodigo++,
                                              titulo: titulo.trim(),
                                                  prioridade,
                                                      concluida: false
                                                        });

                                                          exibirMensagem("Tarefa cadastrada com sucesso!", "sucesso");
                                                            form.reset();
                                                              selectPrioridade.value = "2";
                                                                renderizarTarefas();
                                                                }

                                                                function marcarComoConcluida(codigo) {
                                                                  const tarefa = tarefas.find((item) => item.codigo === codigo);
                                                                    if (!tarefa) return;

                                                                      tarefa.concluida = true;
                                                                        exibirMensagem(`Tarefa #${codigo} marcada como concluída.`, "sucesso");
                                                                          renderizarTarefas();
                                                                          }

                                                                          function alterarPrioridade(codigo, novaPrioridade) {
                                                                            const valor = Number(novaPrioridade);
                                                                              if (!Number.isInteger(valor) || valor < 1 || valor > 3) {
                                                                                  exibirMensagem("Prioridade inválida.", "erro");
                                                                                      return;
                                                                                        }

                                                                                          const tarefa = tarefas.find((item) => item.codigo === codigo);
                                                                                            if (!tarefa) return;

                                                                                              tarefa.prioridade = valor;
                                                                                                exibirMensagem(`Prioridade da tarefa #${codigo} atualizada.`, "sucesso");
                                                                                                  renderizarTarefas();
                                                                                                  }

                                                                                                  function renderizarTarefas() {
                                                                                                    listaTarefasEl.innerHTML = "";

                                                                                                      if (tarefas.length === 0) {
                                                                                                          listaTarefasEl.innerHTML = `<li class="vazio">Nenhuma tarefa cadastrada.</li>`;
                                                                                                              return;
                                                                                                                }

                                                                                                                  for (const tarefa of tarefas) {
                                                                                                                      const li = document.createElement("li");
                                                                                                                          li.className = `tarefa-item ${tarefa.concluida ? "concluida" : ""}`;

                                                                                                                              const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";

                                                                                                                                  li.innerHTML = `
                                                                                                                                        <div class="tarefa-info">
                                                                                                                                                <span class="tarefa-codigo">Código #${tarefa.codigo}</span>
                                                                                                                                                        <span class="tarefa-titulo">${tarefa.titulo}</span>
                                                                                                                                                                <span class="tarefa-status">Status: <strong>${statusTexto}</strong></span>
                                                                                                                                                                      </div>
                                                                                                                                                                            <div class="tarefa-acoes">
                                                                                                                                                                                    <select class="select-prioridade" aria-label="Alterar prioridade da tarefa ${tarefa.codigo}">
                                                                                                                                                                                              <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
                                                                                                                                                                                                        <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>2 - Média</option>
                                                                                                                                                                                                                  <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
                                                                                                                                                                                                                          </select>
                                                                                                                                                                                                                                  <button type="button" class="btn-concluir" ${tarefa.concluida ? "disabled" : ""}>
                                                                                                                                                                                                                                            ${tarefa.concluida ? "Concluída" : "Concluir"}
                                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                              `;

                                                                                                                                                                                                                                                                  const selectItem = li.querySelector(".select-prioridade");
                                                                                                                                                                                                                                                                      selectItem.addEventListener("change", (event) => {
                                                                                                                                                                                                                                                                            alterarPrioridade(tarefa.codigo, event.target.value);
                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                    const btnConcluir = li.querySelector(".btn-concluir");
                                                                                                                                                                                                                                                                                        btnConcluir.addEventListener("click", () => {
                                                                                                                                                                                                                                                                                              marcarComoConcluida(tarefa.codigo);
                                                                                                                                                                                                                                                                                                  });

                                                                                                                                                                                                                                                                                                      listaTarefasEl.appendChild(li);
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                        form.addEventListener("submit", (event) => {
                                                                                                                                                                                                                                                                                                          event.preventDefault();
                                                                                                                                                                                                                                                                                                            cadastrarTarefa(inputTitulo.value, Number(selectPrioridade.value));
                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                            renderizarTarefas();
                                                                                                                                                                                                                                                                                                            