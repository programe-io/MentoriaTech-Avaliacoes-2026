// ===== Dados: tarefas já cadastradas no código =====
const tarefas = [
  { codigo: 1, titulo: "Estudar JavaScript", prioridade: 1, concluida: false },
    { codigo: 2, titulo: "Fazer o trabalho da aula", prioridade: 2, concluida: false },
      { codigo: 3, titulo: "Revisar laços de repetição", prioridade: 3, concluida: true },
        { codigo: 4, titulo: "Organizar os materiais", prioridade: 3, concluida: false }
        ];

        let proximoCodigo = 5;

        // ===== Elementos da página =====
        const inputTitulo = document.getElementById("titulo");
        const selectPrioridade = document.getElementById("prioridade");
        const btnCadastrar = document.getElementById("btnCadastrar");
        const mensagem = document.getElementById("mensagem");
        const listaTarefas = document.getElementById("listaTarefas");

        const nomesPrioridade = { 1: "Alta", 2: "Média", 3: "Baixa" };

        // ===== Validações =====
        function validarTitulo(titulo) {
          return titulo.trim().length >= 5;
          }

          function validarPrioridade(prioridade) {
            return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
            }

            function mostrarMensagem(texto, tipo) {
              mensagem.textContent = texto;
                mensagem.className = "mensagem " + tipo;
                }

                // ===== Funcionalidades =====
                function cadastrarTarefa(titulo, prioridade) {
                  if (!validarTitulo(titulo)) {
                      mostrarMensagem("O título deve ter no mínimo 5 caracteres.", "erro");
                          return false;
                            }
                              if (!validarPrioridade(prioridade)) {
                                  mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", "erro");
                                      return false;
                                        }

                                          tarefas.push({
                                              codigo: proximoCodigo++,
                                                  titulo: titulo.trim(),
                                                      prioridade: prioridade,
                                                          concluida: false
                                                            });
                                                              mostrarMensagem("Tarefa cadastrada com sucesso!", "sucesso");
                                                                return true;
                                                                }

                                                                function concluirTarefa(codigo) {
                                                                  const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                    if (tarefa) {
                                                                        tarefa.concluida = true;
                                                                            mostrarMensagem("Tarefa " + codigo + " marcada como concluída.", "sucesso");
                                                                                listarTarefas();
                                                                                  }
                                                                                  }

                                                                                  function alterarPrioridade(codigo, novaPrioridade) {
                                                                                    if (!validarPrioridade(novaPrioridade)) {
                                                                                        mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", "erro");
                                                                                            listarTarefas();
                                                                                                return;
                                                                                                  }
                                                                                                    const tarefa = tarefas.find(t => t.codigo === codigo);
                                                                                                      if (tarefa) {
                                                                                                          tarefa.prioridade = novaPrioridade;
                                                                                                              mostrarMensagem("Prioridade da tarefa " + codigo + " alterada.", "sucesso");
                                                                                                                  listarTarefas();
                                                                                                                    }
                                                                                                                    }

                                                                                                                    function listarTarefas() {
                                                                                                                      listaTarefas.innerHTML = "";

                                                                                                                        for (let i = 0; i < tarefas.length; i++) {
                                                                                                                            const t = tarefas[i];
                                                                                                                                const linha = document.createElement("tr");
                                                                                                                                    if (t.concluida) linha.classList.add("feita");

                                                                                                                                        linha.innerHTML = `
                                                                                                                                              <td>${t.codigo}</td>
                                                                                                                                                    <td>${t.titulo}</td>
                                                                                                                                                          <td><span class="badge p${t.prioridade}">${t.prioridade} - ${nomesPrioridade[t.prioridade]}</span></td>
                                                                                                                                                                <td class="${t.concluida ? "concluida" : "pendente"}">${t.concluida ? "Concluída" : "Pendente"}</td>
                                                                                                                                                                      <td class="acoes">
                                                                                                                                                                              <button ${t.concluida ? "disabled" : ""} onclick="concluirTarefa(${t.codigo})">Concluir</button>
                                                                                                                                                                                      <select onchange="alterarPrioridade(${t.codigo}, parseInt(this.value))">
                                                                                                                                                                                                <option value="1" ${t.prioridade === 1 ? "selected" : ""}>1</option>
                                                                                                                                                                                                          <option value="2" ${t.prioridade === 2 ? "selected" : ""}>2</option>
                                                                                                                                                                                                                    <option value="3" ${t.prioridade === 3 ? "selected" : ""}>3</option>
                                                                                                                                                                                                                            </select>
                                                                                                                                                                                                                                  </td>
                                                                                                                                                                                                                                      `;
                                                                                                                                                                                                                                          listaTarefas.appendChild(linha);
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                            // ===== Eventos =====
                                                                                                                                                                                                                                            btnCadastrar.addEventListener("click", function () {
                                                                                                                                                                                                                                              const titulo = inputTitulo.value;
                                                                                                                                                                                                                                                const prioridade = parseInt(selectPrioridade.value);

                                                                                                                                                                                                                                                  if (cadastrarTarefa(titulo, prioridade)) {
                                                                                                                                                                                                                                                      inputTitulo.value = "";
                                                                                                                                                                                                                                                          selectPrioridade.value = "3";
                                                                                                                                                                                                                                                              listarTarefas();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                // Lista inicial (com as tarefas já cadastradas)
                                                                                                                                                                                                                                                                listarTarefas();