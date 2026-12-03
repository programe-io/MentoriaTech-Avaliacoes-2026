
// MENSAGEM DE BOAS-VINDAS
function boasVindas() {
    alert("Seja bem-vindo ao meu site! 🚀");
    }

    // ALTERAR TEXTO
    function alterarTexto() {
        const titulo = document.getElementById("titulo");

            titulo.innerHTML = "Você mudou o texto com JavaScript!";
            }

            // MODO ESCURO
            function modoEscuro() {
                document.body.classList.toggle("escuro");
                }

                // MOSTRAR E ESCONDER TEXTO
                function mostrarTexto() {
                    const texto = document.getElementById("texto");

                        if (texto.style.display === "none") {
                                texto.style.display = "block";
                                    } else {
                                            texto.style.display = "none";
                                                }
                                                }

                                                // RELÓGIO DIGITAL
                                                function atualizarRelogio() {
                                                    const agora = new Date();

                                                        const hora = agora.toLocaleTimeString("pt-BR");

                                                            const relogio = document.getElementById("relogio");

                                                                if (relogio) {
                                                                        relogio.innerHTML = hora;
                                                                            }
                                                                            }

                                                                            setInterval(atualizarRelogio, 1000);
                                                                            atualizarRelogio();
                                                                            