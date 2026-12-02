
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach((botao) => {

    botao.addEventListener("click", function() {

            this.classList.toggle("ativo");

                    if (this.classList.contains("ativo")) {
                                this.classList.remove("fa-regular");
                                            this.classList.add("fa-solid");
                                                    } else {
                                                                this.classList.remove("fa-solid");
                                                                            this.classList.add("fa-regular");
                                                                                    }

                                                                                        });

                                                                                        });

                                                                                        // Curtir a publicação com dois cliques na foto
                                                                                        document.querySelectorAll(".post-img").forEach((foto) => {

                                                                                            foto.addEventListener("dblclick", function() {

                                                                                                    const botao = this.parentElement.querySelector(".curtir");

                                                                                                            if (!botao.classList.contains("ativo")) {
                                                                                                                        botao.click();
                                                                                                                                }

                                                                                                                                    });

                                                                                                                                    });
                                                                                                                                    