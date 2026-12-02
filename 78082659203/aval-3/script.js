
function mostrarHora() {
    let agora = new Date();

        let horas = agora.getHours();
            let minutos = agora.getMinutes();
                let segundos = agora.getSeconds();

                    let horario = 
                            horas + ":" + 
                                    minutos + ":" + 
                                            segundos;

                                                document.getElementById("relogio").innerHTML = horario;
                                                }

                                                setInterval(mostrarHora, 1000);

                                                mostrarHora();
                                                