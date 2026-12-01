
let seguidores = 1500;
let curtidas = 0;
let seguindo = false;

// Botão seguir
const botaoSeguir = document.getElementById("seguir");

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

                                                                document.getElementById("seguidores").textContent = seguidores;
                                                                });

                                                                // Botão curtir
                                                                const botaoCurtir = document.getElementById("curtir");

                                                                botaoCurtir.addEventListener("click", function() {

                                                                    curtidas++;

                                                                        document.getElementById("curtidas").textContent = curtidas;

                                                                            botaoCurtir.style.background = "#e11d48";
                                                                            });
                                                                            