
let tarefas = [];

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");

form.addEventListener("submit", function(event) {
    event.preventDefault();

        let codigo = document.getElementById("codigo").value.trim();
            let titulo = document.getElementById("titulo").value.trim();
                let prioridade = Number(document.getElementById("prioridade").value);

                    if (titulo.length < 5) {
                            alert("O título precisa ter pelo menos 5 caracteres!");
                                    return;
                                        }

                                            if (tarefas.some(t => t.codigo === codigo)) {
                                                    alert("Esse código já está cadastrado!");
                                                            return;
                                                                }

                                                                    tarefas.push({
                                                                            codigo,
                                                                                    titulo,
                                                                                            prioridade,
                                                                                                    concluida: false
                                                                                                        });

                                                                                                            form.reset();
                                                                                                                mostrarTarefas();
                                                                                                                });

                                                                                                                function mostrarTarefas() {
                                                                                                                    lista.innerHTML = "";

                                                                                                                        tarefas.forEach((tarefa, index) => {
                                                                                                                                let nomePrioridade = ["", "Alta", "Média", "Baixa"];
                                                                                                                                        let classe = ["", "alta", "media", "baixa"];

                                                                                                                                                let div = document.createElement("div");
                                                                                                                                                        div.className = "tarefa";

                                                                                                                                                                let titulo = document.createElement("h3");
                                                                                                                                                                        titulo.textContent = tarefa.titulo;

                                                                                                                                                                                if (tarefa.concluida) {
                                                                                                                                                                                            titulo.classList.add("concluida");
                                                                                                                                                                                                    }

                                                                                                                                                                                                            let info = document.createElement("p");
                                                                                                                                                                                                                    info.textContent =
                                                                                                                                                                                                                                "Código: " + tarefa.codigo +
                                                                                                                                                                                                                                            " | Prioridade: " + nomePrioridade[tarefa.prioridade];

                                                                                                                                                                                                                                                    info.className = classe[tarefa.prioridade];

                                                                                                                                                                                                                                                            let status = document.createElement("p");
                                                                                                                                                                                                                                                                    status.textContent = tarefa.concluida
                                                                                                                                                                                                                                                                                ? "Concluída"
                                                                                                                                                                                                                                                                                            : "Pendente";

                                                                                                                                                                                                                                                                                                    let concluir = document.createElement("button");
                                                                                                                                                                                                                                                                                                            concluir.textContent = "Concluir";
                                                                                                                                                                                                                                                                                                                    concluir.onclick = function() {
                                                                                                                                                                                                                                                                                                                                tarefa.concluida = !tarefa.concluida;
                                                                                                                                                                                                                                                                                                                                            mostrarTarefas();
                                                                                                                                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                                                                                                                                            let alterar = document.createElement("button");
                                                                                                                                                                                                                                                                                                                                                                    alterar.textContent = "Alterar prioridade";

                                                                                                                                                                                                                                                                                                                                                                            alterar.onclick = function() {
                                                                                                                                                                                                                                                                                                                                                                                        let nova = Number(prompt(
                                                                                                                                                                                                                                                                                                                                                                                                        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                                                                                                                                                                                                                                                                                                                                                                                                                    ));

                                                                                                                                                                                                                                                                                                                                                                                                                                if ([1, 2, 3].includes(nova)) {
                                                                                                                                                                                                                                                                                                                                                                                                                                                tarefa.prioridade = nova;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                mostrarTarefas();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            alert("Prioridade inválida!");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        div.append(titulo, info, status, concluir, alterar);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                lista.appendChild(div);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    