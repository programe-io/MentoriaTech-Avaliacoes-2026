
function solicitarCorrida() {

    const origem = document.getElementById("origem").value;
        const destino = document.getElementById("destino").value;
            const categoria = document.getElementById("categoria").value;

                const mensagem = document.getElementById("mensagem");

                    if (origem.trim() === "" || destino.trim() === "") {
                            mensagem.style.color = "red";
                                    mensagem.innerText =
                                                "Por favor, informe a origem e o destino.";
                                                        return;
                                                            }

                                                                mensagem.style.color = "green";

                                                                    mensagem.innerText =
                                                                            "Corrida solicitada! " +
                                                                                    "Origem: " + origem +
                                                                                            " | Destino: " + destino +
                                                                                                    " | Categoria: " + categoria;

                                                                                                    }
                                                                                                    