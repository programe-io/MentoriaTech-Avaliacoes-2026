
function curtir(botao) {

    let postagem = botao.closest(".post");

        let contador = postagem.querySelector(".curtidas");

            let quantidade = Number(
                    contador.innerText.split(" ")[0]
                        );

                            quantidade++;

                                contador.innerText = quantidade + " curtidas";

                                    botao.innerText = "❤️ Curtido";
                                    }

                                    function comentar(botao) {

                                        let postagem = botao.closest(".post");

                                            let campo = postagem.querySelector("input");

                                                let comentario = campo.value.trim();

                                                    if (comentario === "") {
                                                            alert("Digite um comentário!");
                                                                    return;
                                                                        }

                                                                            let novoComentario = document.createElement("p");

                                                                                novoComentario.innerText = "Você: " + comentario;

                                                                                    campo.before(novoComentario);

                                                                                        campo.value = "";
                                                                                        }
                                                                                        