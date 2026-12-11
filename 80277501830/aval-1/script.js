
function mensagem() {
    alert("Seja muito bem-vindo ao meu cantinho! 💗🌷");
    }

    function enviarRecado() {
        let nome = document.getElementById("nome").value;
            let recado = document.getElementById("recado").value;

                if (nome === "" || recado === "") {
                        alert("Preencha seu nome e seu recadinho! 💕");
                                return;
                                    }

                                        document.getElementById("resultado").innerHTML =
                                                "<p>Obrigada, " + nome + "! Seu recadinho foi escrito nesta página. 💗</p>";
                                                }
                                                