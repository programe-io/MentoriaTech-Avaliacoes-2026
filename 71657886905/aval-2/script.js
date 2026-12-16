
function adicionar() {
    const campo = document.getElementById("texto");
        const valor = campo.value.trim();

            if (valor === "") {
                    alert("Digite um elemento!");
                            return;
                                }

                                    const lista = document.getElementById("lista");

                                        const item = document.createElement("li");

                                            const texto = document.createElement("span");
                                                texto.textContent = valor;

                                                    const botao = document.createElement("button");
                                                        botao.textContent = "Remover";
                                                            botao.className = "remover";

                                                                botao.onclick = function() {
                                                                        item.remove();
                                                                            };

                                                                                item.appendChild(texto);
                                                                                    item.appendChild(botao);

                                                                                        lista.appendChild(item);

                                                                                            campo.value = "";
                                                                                            }
                                                                                            