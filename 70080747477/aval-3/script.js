
function adicionarTarefa() {
    const campo = document.getElementById("novaTarefa");
        const lista = document.getElementById("listaTarefas");

            const texto = campo.value.trim();

                if (texto === "") {
                        alert("Digite uma atividade primeiro!");
                                return;
                                    }

                                        const item = document.createElement("li");

                                            const nome = document.createElement("span");
                                                nome.textContent = texto;

                                                    const botao = document.createElement("button");
                                                        botao.textContent = "Concluir";

                                                            botao.onclick = function() {
                                                                    nome.style.textDecoration = "line-through";
                                                                            nome.style.color = "gray";
                                                                                    botao.textContent = "Concluída";
                                                                                            botao.disabled = true;
                                                                                                };

                                                                                                    item.appendChild(nome);
                                                                                                        item.appendChild(botao);

                                                                                                            lista.appendChild(item);

                                                                                                                campo.value = "";
                                                                                                                }
                                                                                                                