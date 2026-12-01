let botoes = document.querySelectorAll(".curtir");

botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {
            let curtidas = botao.nextElementSibling;

                    curtidas.textContent =
                                Number(curtidas.textContent) + 1;

                                        botao.textContent = "Curtido ❤️";
                                            });
                                            });