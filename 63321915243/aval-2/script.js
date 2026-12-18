
const campo = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {

    const texto = campo.value.trim();

        if (texto === "") {
                mensagem.textContent = "Digite uma tarefa primeiro!";
                        return;
                            }

                                const item = document.createElement("li");

                                    const nome = document.createElement("span");
                                        nome.textContent = texto;

                                            // Marcar tarefa como concluída
                                                nome.addEventListener("click", function() {
                                                        nome.classList.toggle("concluida");
                                                            });

                                                                // Criar botão de excluir
                                                                    const excluir = document.createElement("button");
                                                                        excluir.textContent = "Excluir";
                                                                            excluir.classList.add("excluir");

                                                                                excluir.addEventListener("click", function() {
                                                                                        item.remove();
                                                                                            });

                                                                                                item.appendChild(nome);
                                                                                                    item.appendChild(excluir);

                                                                                                        lista.appendChild(item);

                                                                                                            campo.value = "";
                                                                                                                mensagem.textContent = "Tarefa adicionada com sucesso!";
                                                                                                                }
                                                                                                                