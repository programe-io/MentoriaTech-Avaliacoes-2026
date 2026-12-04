
let tarefas = [];

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

form.addEventListener("submit", function(e) {
    e.preventDefault();

        let codigo = document.getElementById("codigo").value;
            let titulo = document.getElementById("titulo").value.trim();
                let prioridade = Number(document.getElementById("prioridade").value);

                    if (titulo.length < 5 || prioridade < 1 || prioridade > 3) {
                            alert("Dados inválidos!");
                                    return;
                                        }

                                            if (tarefas.some(t => t.codigo === codigo)) {
                                                    alert("Código já cadastrado!");
                                                            return;
                                                                }

                                                                    tarefas.push({
                                                                            codigo, titulo, prioridade,
                                                                                    concluida: false
                                                                                        });

                                                                                            form.reset();
                                                                                                listar();
                                                                                                });

                                                                                                function listar() {
                                                                                                    lista.innerHTML = "";

                                                                                                        tarefas.forEach((t, i) => {
                                                                                                                lista.innerHTML += `
                                                                                                                            <div class="tarefa">
                                                                                                                                            <h3>${t.titulo}</h3>
                                                                                                                                                            <p>Código: ${t.codigo}</p>
                                                                                                                                                                            <p>Prioridade: ${t.prioridade}</p>
                                                                                                                                                                                            <p>Status: ${t.concluida ? "Concluída" : "Pendente"}</p>
                                                                                                                                                                                                            <button onclick="concluir(${i})">Concluir</button>
                                                                                                                                                                                                                            <button onclick="alterar(${i})">Alterar prioridade</button>
                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    function concluir(i) {
                                                                                                                                                                                                                                                        tarefas[i].concluida = true;
                                                                                                                                                                                                                                                            listar();
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            function alterar(i) {
                                                                                                                                                                                                                                                                let p = Number(prompt("Nova prioridade (1 a 3):"));

                                                                                                                                                                                                                                                                    if ([1, 2, 3].includes(p)) {
                                                                                                                                                                                                                                                                            tarefas[i].prioridade = p;
                                                                                                                                                                                                                                                                                    listar();
                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                                alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                    