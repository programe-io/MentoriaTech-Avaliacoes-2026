
function adicionar() {
    let campo = document.getElementById("tarefa");
        let texto = campo.value;

            if (texto === "") {
                    alert("Digite uma tarefa!");
                            return;
                                }

                                    let item = document.createElement("li");
                                        item.textContent = texto;

                                            let excluir = document.createElement("button");
                                                excluir.textContent = "X";

                                                    excluir.onclick = function() {
                                                            item.remove();
                                                                };

                                                                    item.appendChild(excluir);

                                                                        document.getElementById("lista").appendChild(item);

                                                                            campo.value = "";
                                                                            }
                                                                            