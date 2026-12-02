// Curtir uma postagem
function curtir(botao) {

    if (botao.innerHTML === "♡ Curtir") {
            botao.innerHTML = "♥ Curtido";
                    botao.style.backgroundColor = "#ffdf00";
                            botao.style.color = "#006b32";
                                }

                                    else {
                                            botao.innerHTML = "♡ Curtir";
                                                    botao.style.backgroundColor = "#00843d";
                                                            botao.style.color = "white";
                                                                }
                                                                }

                                                                // Comentar
                                                                function comentar() {
                                                                    let comentario = prompt("Digite seu comentário:");

                                                                        if (comentario !== null && comentario.trim() !== "") {
                                                                                alert("Seu comentário foi registrado: " + comentario);
                                                                                    }
                                                                                    }

                                                                                    // Compartilhar
                                                                                    function compartilhar() {
                                                                                        alert("Obrigado por compartilhar essa publicação!");
                                                                                        }

                                                                                        // Escolher time
                                                                                        function escolherTime() {
                                                                                            let time = prompt("Qual é o seu time do coração?");

                                                                                                if (time !== null && time.trim() !== "") {
                                                                                                        alert("Seu time favorito é " + time + "! ⚽");
                                                                                                            }
                                                                                                            }