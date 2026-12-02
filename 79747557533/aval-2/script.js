
function adicionarTarefa() {

    let campo = document.getElementById("tarefa");

        let texto = campo.value.trim();

            if (texto === "") {
                    alert("Digite uma tarefa!");
                            return;
                                }

                                    let lista = document.getElementById("lista");

                                        let item = document.createElement("li");

                                            let nome = document.createElement("span");

                                                nome.textContent = texto;

                                                    nome.onclick = function() {
                                                            nome.classList.toggle("concluida");
                                                                };

                                                                    let excluir = document.createElement("button");

                                                                        excluir.textContent = "Excluir";

                                                                            excluir.onclick = function() {
                                                                                    item.remove();
                                                                                        };

                                                                                            item.appendChild(nome);
                                                                                                item.appendChild(excluir);

                                                                                                    lista.appendChild(item);

                                                                                                        campo.value = "";
                                                                                                        }
                                                                                                        