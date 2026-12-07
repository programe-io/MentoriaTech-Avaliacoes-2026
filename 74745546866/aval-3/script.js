const botao = document.getElementById("seguir");

let seguindo = false;

botao.addEventListener("click", function() {

    seguindo = !seguindo;

        if (seguindo) {
                botao.textContent = "Seguindo";
                        botao.style.background = "#444";
                            } else {
                                    botao.textContent = "Seguir";
                                            botao.style.background = "#e1306c";
                                                }

                                                });