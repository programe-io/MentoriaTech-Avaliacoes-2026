let tarefas = [];

function cadastrar() {
  let codigo = document.getElementById("codigo").value;
    let titulo = document.getElementById("titulo").value;
      let prioridade = Number(document.getElementById("prioridade").value);
        let resultado = document.getElementById("resultado");

          if (codigo == "" || titulo == "") {
              resultado.innerText = "Preencha todos os campos.";
                  return;
                    }
                      if (titulo.length < 5) {
                          resultado.innerText = "O título deve ter no mínimo 5 caracteres.";
                              return;
                                }
                                  if (prioridade < 1 || prioridade > 3) {
                                      resultado.innerText = "A prioridade deve ser entre 1 e 3.";
                                          return;
                                            }

                                              tarefas.push({codigo, titulo, prioridade, concluida: false});
                                                resultado.innerText = "Tarefa cadastrada com sucesso!";
                                                  listar();
                                                  }

                                                  function listar() {
                                                    let lista = document.getElementById("lista");
                                                      lista.innerHTML = "";

                                                        if (tarefas.length == 0) {
                                                            document.getElementById("resultado").innerText = "Nenhuma tarefa cadastrada.";
                                                                return;
                                                                  }

                                                                    tarefas.forEach(function(t, i) {
                                                                        let status = t.concluida ? "Concluída" : "Pendente";
                                                                            lista.innerHTML += "<li><strong>Código:</strong> " + t.codigo +
                                                                                  "<br><strong>Título:</strong> " + t.titulo +
                                                                                        "<br><strong>Prioridade:</strong> " + t.prioridade +
                                                                                              "<br><strong>Status:</strong> " + status +
                                                                                                    "<br><button onclick='concluir(" + i + ")'>Concluir</button>" +
                                                                                                          "<button onclick='alterarPrioridade(" + i + ")'>Alterar prioridade</button></li>";
                                                                                                            });
                                                                                                            }

                                                                                                            function concluir(i) {
                                                                                                              tarefas[i].concluida = true;
                                                                                                                document.getElementById("resultado").innerText = "Tarefa marcada como concluída!";
                                                                                                                  listar();
                                                                                                                  }

                                                                                                                  function alterarPrioridade(i) {
                                                                                                                    let nova = Number(prompt("Nova prioridade (1 a 3):"));
                                                                                                                      if (nova >= 1 && nova <= 3) {
                                                                                                                          tarefas[i].prioridade = nova;
                                                                                                                              document.getElementById("resultado").innerText = "Prioridade alterada!";
                                                                                                                                  listar();
                                                                                                                                    } else {
                                                                                                                                        alert("Prioridade inválida. Deve ser entre 1 e 3.");
                                                                                                                                          }
                                                                                                                                          }