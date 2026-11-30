// Projeto: Sistema de gerenciamento de tarefas

// Lista de tarefas: { codigo, titulo, prioridade, concluida }
// prioridade: 1 (alta), 2 (média) ou 3 (baixa)
const tarefas = [
  { codigo: 1, titulo: "Estudar funções em JavaScript", prioridade: 1, concluida: false },
    { codigo: 2, titulo: "Fazer o desafio da Aula 14", prioridade: 1, concluida: true },
      { codigo: 3, titulo: "Revisar arrays e objetos", prioridade: 2, concluida: false },
        { codigo: 4, titulo: "Organizar as anotações do curso", prioridade: 3, concluida: false },
          { codigo: 5, titulo: "Praticar laços de repetição", prioridade: 2, concluida: true },
          ];

          let proximoCodigo = 6;

          const NOMES_PRIORIDADE = { 1: "Alta", 2: "Média", 3: "Baixa" };

          const form = document.getElementById("form-tarefa");
          const lista = document.getElementById("lista");
          const vazio = document.getElementById("vazio");
          const mensagem = document.getElementById("mensagem");

          function mostrarMensagem(texto, erro = false) {
            mensagem.textContent = texto;
              mensagem.classList.toggle("erro", erro);
              }

              function buscarTarefa(codigo) {
                return tarefas.find((t) => t.codigo === codigo);
                }

                // Regras de validação
                function tituloValido(titulo) {
                  return titulo.trim().length >= 5;
                  }

                  function prioridadeValida(prioridade) {
                    return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
                    }

                    // Listar as tarefas cadastradas
                    function listarTarefas() {
                      lista.innerHTML = "";
                        vazio.hidden = tarefas.length > 0;

                          for (const t of tarefas) {
                              const linha = document.createElement("tr");
                                  if (t.concluida) linha.classList.add("concluida");

                                      const celulaCodigo = document.createElement("td");
                                          celulaCodigo.textContent = t.codigo;

                                              const celulaTitulo = document.createElement("td");
                                                  celulaTitulo.textContent = t.titulo;

                                                      const celulaPrioridade = document.createElement("td");
                                                          celulaPrioridade.textContent = `${t.prioridade} - ${NOMES_PRIORIDADE[t.prioridade]}`;
                                                              celulaPrioridade.className = `prioridade-${t.prioridade}`;

                                                                  const celulaStatus = document.createElement("td");
                                                                      celulaStatus.textContent = t.concluida ? "Concluída" : "Pendente";

                                                                          const celulaAcoes = document.createElement("td");

                                                                              const btnConcluir = document.createElement("button");
                                                                                  btnConcluir.type = "button";
                                                                                      btnConcluir.className = "secundario";
                                                                                          btnConcluir.textContent = "Marcar como concluída";
                                                                                              btnConcluir.disabled = t.concluida;
                                                                                                  btnConcluir.addEventListener("click", () => concluirTarefa(t.codigo));

                                                                                                      const btnPrioridade = document.createElement("button");
                                                                                                          btnPrioridade.type = "button";
                                                                                                              btnPrioridade.className = "secundario";
                                                                                                                  btnPrioridade.textContent = "Alterar prioridade";
                                                                                                                      btnPrioridade.addEventListener("click", () => alterarPrioridade(t.codigo));

                                                                                                                          celulaAcoes.append(btnConcluir, btnPrioridade);
                                                                                                                              linha.append(celulaCodigo, celulaTitulo, celulaPrioridade, celulaStatus, celulaAcoes);
                                                                                                                                  lista.appendChild(linha);
                                                                                                                                    }
                                                                                                                                    }

                                                                                                                                    // Cadastrar uma nova tarefa
                                                                                                                                    form.addEventListener("submit", (evento) => {
                                                                                                                                      evento.preventDefault();

                                                                                                                                        const titulo = document.getElementById("titulo").value.trim();
                                                                                                                                          const prioridade = parseInt(document.getElementById("prioridade").value);

                                                                                                                                            if (!tituloValido(titulo)) {
                                                                                                                                                mostrarMensagem("O título deve ter no mínimo 5 caracteres.", true);
                                                                                                                                                    return;
                                                                                                                                                      }
                                                                                                                                                        if (!prioridadeValida(prioridade)) {
                                                                                                                                                            mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", true);
                                                                                                                                                                return;
                                                                                                                                                                  }

                                                                                                                                                                    tarefas.push({ codigo: proximoCodigo, titulo, prioridade, concluida: false });
                                                                                                                                                                      proximoCodigo++;

                                                                                                                                                                        form.reset();
                                                                                                                                                                          mostrarMensagem("Tarefa cadastrada com sucesso!");
                                                                                                                                                                            listarTarefas();
                                                                                                                                                                            });

                                                                                                                                                                            // Marcar uma tarefa como concluída
                                                                                                                                                                            function concluirTarefa(codigo) {
                                                                                                                                                                              const tarefa = buscarTarefa(codigo);
                                                                                                                                                                                tarefa.concluida = true;
                                                                                                                                                                                  mostrarMensagem(`Tarefa "${tarefa.titulo}" marcada como concluída!`);
                                                                                                                                                                                    listarTarefas();
                                                                                                                                                                                    }

                                                                                                                                                                                    // Alterar a prioridade de uma tarefa
                                                                                                                                                                                    function alterarPrioridade(codigo) {
                                                                                                                                                                                      const tarefa = buscarTarefa(codigo);
                                                                                                                                                                                        const entrada = prompt(
                                                                                                                                                                                            `Nova prioridade para "${tarefa.titulo}" (1 = alta, 2 = média, 3 = baixa):`,
                                                                                                                                                                                                tarefa.prioridade
                                                                                                                                                                                                  );
                                                                                                                                                                                                    if (entrada === null) return; // cancelou

                                                                                                                                                                                                      const novaPrioridade = parseInt(entrada);
                                                                                                                                                                                                        if (!prioridadeValida(novaPrioridade)) {
                                                                                                                                                                                                            mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", true);
                                                                                                                                                                                                                return;
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                    tarefa.prioridade = novaPrioridade;
                                                                                                                                                                                                                      mostrarMensagem("Prioridade alterada com sucesso!");
                                                                                                                                                                                                                        listarTarefas();
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        listarTarefas();