
// Valores iniciais
let seguidores = 1500;
let curtidas = 0;
let seguindo = false;

// Elementos do HTML
const botaoSeguir = document.getElementById("seguir");
const botaoCurtir = document.getElementById("curtir");

const contadorSeguidores =
    document.getElementById("seguidores");

    const contadorCurtidas =
        document.getElementById("curtidas");

        // Função de seguir
        botaoSeguir.addEventListener("click", function() {

            if (seguindo === false) {

                    seguidores++;
                            seguindo = true;

                                    botaoSeguir.textContent = "Seguindo";

                                        } else {

                                                seguidores--;
                                                        seguindo = false;

                                                                botaoSeguir.textContent = "Seguir";
                                                                    }

                                                                        contadorSeguidores.textContent = seguidores;
                                                                        });

                                                                        // Função de curtir
                                                                        botaoCurtir.addEventListener("click", function() {

                                                                            curtidas++;

                                                                                contadorCurtidas.textContent = curtidas;

                                                                                    botaoCurtir.style.background = "#e11d48";
                                                                                        botaoCurtir.style.color = "white";

                                                                                        });
                                                                                        