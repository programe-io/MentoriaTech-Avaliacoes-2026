
const botoes = document.querySelectorAll(".curtir");

botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {

            if (botao.textContent === "Curtir ❤️") {
                        botao.textContent = "Curtido! 💙";
                                } else {
                                            botao.textContent = "Curtir ❤️";
                                                    }

                                                        });
                                                        });
                                                        