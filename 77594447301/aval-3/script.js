
// FUNCIONALIDADE DE CURTIR PUBLICAÇÕES

document.querySelectorAll(".like").forEach(botao => {

    botao.addEventListener("click", function() {

            if (this.innerHTML === "♡") {

                        this.innerHTML = "♥";
                                    this.style.color = "#e6005c";

                                            } else {

                                                        this.innerHTML = "♡";
                                                                    this.style.color = "#d65f8c";

                                                                            }

                                                                                });

                                                                                });
                                                                                