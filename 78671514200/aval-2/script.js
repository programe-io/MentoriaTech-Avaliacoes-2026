
function adicionar() {
    let campo = document.getElementById("tarefa");
        let texto = campo.value.trim();

            if (texto === "") {
                    alert("Digite uma atividade!");
                            return;
                                }

                                    let item = document.createElement("li");

                                        let nome = document.createElement("span");
                                            nome.textContent = texto;

                                                // Marcar tarefa como concluída
                                                    nome.onclick = function() {
                                                            nome.classList.toggle("concluida");
                                                                };

                                                                    // Criar botão de excluir
                                                                        let excluir = document.createElement("button");
                                                                            excluir.textContent = "Excluir";

                                                                                excluir.onclick = function() {
                                                                                        item.remove();
                                                                                            };

                                                                                                // Adicionar elementos à lista
                                                                                                    item.appendChild(nome);
                                                                                                        item.appendChild(excluir);

                                                                                                            document.getElementById("lista").appendChild(item);

                                                                                                                // Limpar campo
                                                                                                                    campo.value = "";
                                                                                                                    }
                                                                                                                    