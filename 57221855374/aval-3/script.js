const botao = document.getElementById("seguir");

let seguindo = false;

botao.addEventListener("click", function() {
    if (seguindo === false) {
            botao.innerText = "Seguindo ❤️";
                    seguindo = true;
                        } else {
                                botao.innerText = "Seguir";
                                        seguindo = false;
                                            }
                                            });