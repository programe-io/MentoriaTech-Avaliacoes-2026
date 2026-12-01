
const input = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista-tarefas");

function adicionarTarefa() {
    const texto = input.value.trim();

        if (texto === "") {
                alert("Digite uma tarefa primeiro!");
                        return;
                            }

                                const item = document.createElement("li");

                                    const nome = document.createElement("span");
                                        nome.textContent = texto;

                                            const concluir = document.createElement("button");
                                                concluir.textContent = "Concluir";

                                                    concluir.onclick = function() {
                                                            item.classList.toggle("concluida");

                                                                    concluir.textContent =
                                                                                item.classList.contains("concluida")
                                                                                            ? "Desfazer"
                                                                                                        : "Concluir";
                                                                                                            };

                                                                                                                const excluir = document.createElement("button");
                                                                                                                    excluir.textContent = "Excluir";

                                                                                                                        excluir.onclick = function() {
                                                                                                                                item.remove();
                                                                                                                                    };

                                                                                                                                        item.appendChild(nome);
                                                                                                                                            item.appendChild(concluir);
                                                                                                                                                item.appendChild(excluir);

                                                                                                                                                    lista.appendChild(item);

                                                                                                                                                        input.value = "";
                                                                                                                                                            input.focus();
                                                                                                                                                            }

                                                                                                                                                            botao.addEventListener("click", adicionarTarefa);

                                                                                                                                                            input.addEventListener("keypress", function(event) {
                                                                                                                                                                if (event.key === "Enter") {
                                                                                                                                                                        adicionarTarefa();
                                                                                                                                                                            }
                                                                                                                                                                            });
                                                                                                                                                                            