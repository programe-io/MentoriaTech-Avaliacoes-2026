
function mostrarMensagem() {

    const mensagens = [
            "Nunca subestime o poder de uma ideia!",
                    "O conhecimento pode mudar o seu futuro!",
                            "Grandes conquistas começam com pequenas atitudes!",
                                    "A criatividade pode encontrar soluções para grandes problemas!",
                                            "Mesmo diante das dificuldades, nunca deixe de aprender!"
                                                ];

                                                    const sorteio = Math.floor(Math.random() * mensagens.length);

                                                        document.getElementById("mensagem").innerText =
                                                                mensagens[sorteio];
                                                                }
                                                                