function mostrarMensagem() {
        let nome = prompt("Qual é o seu nome?");

            if (nome) {
                    document.getElementById("resultado").innerHTML =
                                "Olá, " + nome + "! Você está aprendendo JavaScript. Parabéns!";
                                    } else {
                                            document.getElementById("resultado").innerHTML =
                                                        "Continue aprendendo programação!";
                                                            }
                                                            }
}t