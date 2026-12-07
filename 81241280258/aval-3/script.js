
const botao = document.getElementById("seguir");

let seguindo = false;

botao.addEventListener("click", function() {
    seguindo = !seguindo;

        if (seguindo) {
                botao.innerText = "Seguindo";
                        botao.style.background = "#777";
                            } else {
                                    botao.innerText = "Seguir";
                                            botao.style.background = "#e1306c";
                                                }
                                                });
                                                