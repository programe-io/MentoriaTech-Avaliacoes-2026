function curtir(botao) {

        let post = botao.closest(".post");
            let contador = post.querySelector(".likes span");

                let quantidade = Number(contador.textContent);

                    if (botao.classList.contains("curtido")) {
                            quantidade--;
                                    botao.classList.remove("curtido");
                                            botao.innerHTML = "♡ Curtir";
                                                } else {
                                                        quantidade++;
                                                                botao.classList.add("curtido");
                                                                        botao.innerHTML = "❤️ Curtido";
                                                                            }

                                                                                contador.textContent = quantidade;
                                                                                }

                                                                                function comentar() {

                                                                                    let comentario = prompt("Digite seu comentário:");

                                                                                        if (comentario && comentario.trim() !== "") {
                                                                                                alert("Comentário publicado: " + comentario);
                                                                                                    }

                                                                                                    }
}