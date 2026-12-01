
let curtidas = 0;

const botao = document.getElementById("curtir");
const contador = document.getElementById("contador");

botao.addEventListener("click", function() {

    curtidas++;

        if (curtidas === 1) {
                contador.textContent = curtidas + " curtida";
                    } else {
                            contador.textContent = curtidas + " curtidas";
                                }

                                });
                                