
let curtidas = 0;

const botao = document.getElementById("curtir");
const contador = document.getElementById("contador");

botao.addEventListener("click", function() {
    curtidas++;

        contador.textContent =
                curtidas + (curtidas === 1
                        ? " curtida"
                                : " curtidas");
                                });
                                