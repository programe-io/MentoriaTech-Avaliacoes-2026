
let pacientes = [];

function cadastrarPaciente() {
  const nome = document.getElementById("nome").value.trim();
    const idade = document.getElementById("idade").value;
      const contato = document.getElementById("contato").value.trim();
        const motivo = document.getElementById("motivo").value.trim();
          const alergias = document.getElementById("alergias").value;
            const medicamentos = document.getElementById("medicamentos").value;
              const historico = document.getElementById("historico").value.trim();

                if (!nome || idade === "" || !contato || !motivo ||
                      !alergias || !medicamentos) {
                          alert("Preencha todos os campos obrigatórios!");
                              return;
                                }

                                  if (Number(idade) < 0 || !Number.isInteger(Number(idade))) {
                                      alert("Informe uma idade válida!");
                                          return;
                                            }

                                              const paciente = {
                                                  id: Date.now(),
                                                      nome,
                                                          idade,
                                                              contato,
                                                                  motivo,
                                                                      alergias,
                                                                          medicamentos,
                                                                              historico
                                                                                };

                                                                                  pacientes.push(paciente);

                                                                                    document.querySelectorAll(
                                                                                        ".formulario input, .formulario textarea, .formulario select"
                                                                                          ).forEach(campo => campo.value = "");

                                                                                            mostrarPacientes();
                                                                                              alert("Ficha cadastrada com sucesso!");
                                                                                              }

                                                                                              function mostrarPacientes() {
                                                                                                const lista = document.getElementById("pacientes");
                                                                                                  const busca = document.getElementById("pesquisa").value.toLowerCase();

                                                                                                    lista.innerHTML = "";

                                                                                                      const filtrados = pacientes.filter(p =>
                                                                                                          p.nome.toLowerCase().includes(busca)
                                                                                                            );

                                                                                                              if (filtrados.length === 0) {
                                                                                                                  lista.innerHTML = '<p class="vazio">Nenhum paciente encontrado.</p>';
                                                                                                                    }

                                                                                                                      filtrados.forEach(p => {
                                                                                                                          const card = document.createElement("div");
                                                                                                                              card.className = "paciente";

                                                                                                                                  const titulo = document.createElement("h3");
                                                                                                                                      titulo.textContent = p.nome;

                                                                                                                                          const dados = document.createElement("p");
                                                                                                                                              dados.textContent = "Idade: " + p.idade + " anos";

                                                                                                                                                  const contato = document.createElement("p");
                                                                                                                                                      contato.textContent = "Contato: " + p.contato;

                                                                                                                                                          const motivo = document.createElement("p");
                                                                                                                                                              motivo.textContent = "Motivo: " + p.motivo;

                                                                                                                                                                  const alergias = document.createElement("p");
                                                                                                                                                                      alergias.textContent = "Alergias: " + p.alergias;

                                                                                                                                                                          const medicamentos = document.createElement("p");
                                                                                                                                                                              medicamentos.textContent = "Medicamentos: " + p.medicamentos;

                                                                                                                                                                                  const historico = document.createElement("p");
                                                                                                                                                                                      historico.textContent = "Histórico: " + (p.historico || "Não informado");

                                                                                                                                                                                          const excluir = document.createElement("button");
                                                                                                                                                                                              excluir.textContent = "Excluir ficha";
                                                                                                                                                                                                  excluir.onclick = () => excluirPaciente(p.id);

                                                                                                                                                                                                      card.append(
                                                                                                                                                                                                            titulo, dados, contato, motivo,
                                                                                                                                                                                                                  alergias, medicamentos, historico, excluir
                                                                                                                                                                                                                      );

                                                                                                                                                                                                                          lista.appendChild(card);
                                                                                                                                                                                                                            });

                                                                                                                                                                                                                              document.getElementById("contador").textContent =
                                                                                                                                                                                                                                  "Total de fichas: " + pacientes.length;
                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                  function excluirPaciente(id) {
                                                                                                                                                                                                                                    if (confirm("Deseja excluir esta ficha?")) {
                                                                                                                                                                                                                                        pacientes = pacientes.filter(p => p.id !== id);
                                                                                                                                                                                                                                            mostrarPacientes();
                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                              mostrarPacientes();
                                                                                                                                                                                                                                              