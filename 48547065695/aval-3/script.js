
let totalConcluidas = 0;

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
        const texto = campo.value.trim();

            if (texto === "") {
                    alert("Digite uma tarefa primeiro!");
                            return;
                                }

                                    const lista = document.getElementById("lista");

                                        const item = document.createElement("li");

                                            const nome = document.createElement("span");
                                                nome.textContent = texto;

                                                    const acoes = document.createElement("div");
                                                        acoes.className = "acoes";

                                                            const concluir = document.createElement("button");
                                                                concluir.textContent = "Concluir";

                                                                    concluir.onclick = function() {
                                                                            item.classList.toggle("concluida");

                                                                                    if (item.classList.contains("concluida")) {
                                                                                                concluir.textContent = "Desfazer";
                                                                                                            totalConcluidas++;
                                                                                                                    } else {
                                                                                                                                concluir.textContent = "Concluir";
                                                                                                                                            totalConcluidas--;
                                                                                                                                                    }

                                                                                                                                                            atualizarContador();
                                                                                                                                                                };

                                                                                                                                                                    const excluir = document.createElement("button");
                                                                                                                                                                        excluir.textContent = "Excluir";
                                                                                                                                                                            excluir.className = "excluir";

                                                                                                                                                                                excluir.onclick = function() {
                                                                                                                                                                                        if (item.classList.contains("concluida")) {
                                                                                                                                                                                                    totalConcluidas--;
                                                                                                                                                                                                            }

                                                                                                                                                                                                                    item.remove();
                                                                                                                                                                                                                            atualizarContador();
                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                    acoes.appendChild(concluir);
                                                                                                                                                                                                                                        acoes.appendChild(excluir);

                                                                                                                                                                                                                                            item.appendChild(nome);
                                                                                                                                                                                                                                                item.appendChild(acoes);

                                                                                                                                                                                                                                                    lista.appendChild(item);

                                                                                                                                                                                                                                                        campo.value = "";
                                                                                                                                                                                                                                                            campo.focus();
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            function atualizarContador() {
                                                                                                                                                                                                                                                                document.getElementById("contador").textContent =
                                                                                                                                                                                                                                                                        totalConcluidas + " tarefas concluídas";
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        