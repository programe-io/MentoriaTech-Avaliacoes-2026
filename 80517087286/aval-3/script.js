let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function verificar() {
    let palpite = Number(document.getElementById("palpite").value);

        if (palpite === numeroSecreto) {
                document.getElementById("mensagem").innerText =
                            "Parabéns! Você acertou!";
                                } else {
                                        document.getElementById("mensagem").innerText =
                                                    "Tente novamente!";
                                                        }
                                                        }