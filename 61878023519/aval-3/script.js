function calcularIMC() {

        const nome = document.getElementById("nome").value.trim();
            const peso = parseFloat(document.getElementById("peso").value);
                const altura = parseFloat(document.getElementById("altura").value);

                    if (nome === "" || isNaN(peso) || isNaN(altura) ||
                            peso <= 0 || altura <= 0) {

                                    alert("Preencha o nome, peso e altura corretamente!");
                                            return;
                                                }

                                                    const imc = peso / (altura * altura);

                                                        document.getElementById("nomeResultado").textContent = nome;
                                                            document.getElementById("valorIMC").textContent = imc.toFixed(2);
                                                                document.getElementById("mensagem").textContent =
                                                                        "Cálculo realizado com sucesso!";

                                                                            document.getElementById("resultado").classList.remove("hidden");
                                                                            }

                                                                            function limparCampos() {

                                                                                document.getElementById("nome").value = "";
                                                                                    document.getElementById("peso").value = "";
                                                                                        document.getElementById("altura").value = "";

                                                                                            document.getElementById("resultado").classList.add("hidden");
                                                                                            }
}