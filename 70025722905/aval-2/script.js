const tarefas = [];

const form = document.getElementById("form");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, erro = true) {
  mensagem.textContent = texto;
    mensagem.style.color = erro ? "#c0392b" : "#00a574";
    }

    function nomePrioridade(p) {
      if (p === 1) return "1 - Alta";
        if (p === 2) return "2 - Média";
          return "3 - Baixa";
          }

          function prioridadeValida(p) {
            return Number.isInteger(p) && p >= 1 && p <= 3;
            }

            // 1) Cadastrar uma nova tarefa
            form.addEventListener("submit", function (evento) {
              evento.preventDefault();

                const codigo = document.getElementById("codigo").value.trim();
                  const titulo = document.getElementById("titulo").value.trim();
                    const prioridade = Number(document.getElementById("prioridade").value);

                      if (titulo.length < 5) {
                          mostrarMensagem("O título deve ter no mínimo 5 caracteres!");
                              return;
                                }

                                  if (!prioridadeValida(prioridade)) {
                                      mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)!");
                                          return;
                                            }

                                              if (tarefas.some(function (t) { return t.codigo === codigo; })) {
                                                  mostrarMensagem("Já existe uma tarefa com esse código!");
                                                      return;
                                                        }

                                                          tarefas.push({ codigo, titulo, prioridade, concluida: false });
                                                            form.reset();
                                                              mostrarMensagem("Tarefa cadastrada com sucesso!", false);
                                                                listarTarefas();
                                                                });

                                                                // 2) Listar as tarefas cadastradas
                                                                function listarTarefas() {
                                                                  lista.innerHTML = "";

                                                                    if (tarefas.length === 0) {
                                                                        lista.innerHTML = '<tr><td colspan="5">Nenhuma tarefa cadastrada.</td></tr>';
                                                                            return;
                                                                              }

                                                                                tarefas.forEach(function (t, i) {
                                                                                    const linha = document.createElement("tr");
                                                                                        if (t.concluida) linha.className = "concluida";

                                                                                            linha.innerHTML =
                                                                                                  "<td>" + t.codigo + "</td>" +
                                                                                                        "<td>" + t.titulo + "</td>" +
                                                                                                              "<td>" + nomePrioridade(t.prioridade) +
                                                                                                                      '<br><input type="number" id="novaPrioridade' + i + '" min="1" max="3" placeholder="1-3">' +
                                                                                                                              '<button onclick="alterarPrioridade(' + i + ')">Alterar</button></td>' +
                                                                                                                                    "<td>" + (t.concluida ? "Concluída" : "Pendente") + "</td>" +
                                                                                                                                          "<td>" + (t.concluida ? "-" : '<button onclick="concluirTarefa(' + i + ')">Concluir</button>') + "</td>";

                                                                                                                                              lista.appendChild(linha);
                                                                                                                                                });
                                                                                                                                                }

                                                                                                                                                // 3) Marcar uma tarefa como concluída
                                                                                                                                                function concluirTarefa(i) {
                                                                                                                                                  tarefas[i].concluida = true;
                                                                                                                                                    mostrarMensagem("Tarefa marcada como concluída!", false);
                                                                                                                                                      listarTarefas();
                                                                                                                                                      }

                                                                                                                                                      // 4) Alterar a prioridade de uma tarefa
                                                                                                                                                      function alterarPrioridade(i) {
                                                                                                                                                        const campo = document.getElementById("novaPrioridade" + i);
                                                                                                                                                          const nova = Number(campo.value);

                                                                                                                                                            if (campo.value === "" || !prioridadeValida(nova)) {
                                                                                                                                                                mostrarMensagem("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)!");
                                                                                                                                                                    return;
                                                                                                                                                                      }

                                                                                                                                                                        tarefas[i].prioridade = nova;
                                                                                                                                                                          mostrarMensagem("Prioridade alterada com sucesso!", false);
                                                                                                                                                                            listarTarefas();
                                                                                                                                                                            }

                                                                                                                                                                            listarTarefas();