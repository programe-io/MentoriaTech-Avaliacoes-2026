
const botoesCurtir = document.querySelectorAll(".like");

botoesCurtir.forEach(botao => {

    botao.addEventListener("click", function() {

            const post = this.closest(".post");
                    const contador = post.querySelector(".curtidas span");

                            let quantidade = Number(contador.textContent);

                                    if (this.classList.contains("ativo")) {

                                                this.classList.remove("ativo");
                                                            this.textContent = "♡";
                                                                        quantidade--;

                                                                                } else {

                                                                                            this.classList.add("ativo");
                                                                                                        this.textContent = "♥";
                                                                                                                    quantidade++;

                                                                                                                            }

                                                                                                                                    contador.textContent = quantidade;

                                                                                                                                        });

                                                                                                                                        });
                                                                                                                                        