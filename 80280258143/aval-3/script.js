function curtir(botao) {
        let post = botao.closest(".post");
            let curtidas = post.querySelector(".curtidas");

                if (botao.textContent == "🤍") {
                        botao.textContent = "❤️";
                                curtidas.textContent = "1 curtida";
                                    } else {
                                            botao.textContent = "🤍";
                                                    curtidas.textContent = "0 curtidas";
                                                        }
                                                        }

                                                        function comentar(botao) {
                                                            let post = botao.closest(".post");
                                                                let campo = post.querySelector("input");

                                                                    if (botao.textContent == "💬") {
                                                                            campo.focus();
                                                                                    return;
                                                                                        }

                                                                                            if (campo.value.trim() == "") return;

                                                                                                let comentario = document.createElement("p");

                                                                                                    comentario.textContent = "raquel: " + campo.value;

                                                                                                        post.querySelector(".comentarios").appendChild(comentario);

                                                                                                            campo.value = "";
                                                                                                            }

                                                                                                            function salvar(botao) {
                                                                                                                if (botao.textContent == "🔖") {
                                                                                                                        botao.textContent = "✅";
                                                                                                                            } else {
                                                                                                                                    botao.textContent = "🔖";
                                                                                                                                        }
                                                                                                                                        }

                                                                                                                                        function seguir(botao) {
                                                                                                                                            if (botao.textContent == "Seguir") {
                                                                                                                                                    botao.textContent = "Seguindo";
                                                                                                                                                        } else {
                                                                                                                                                                botao.textContent = "Seguir";
                                                                                                                                                                    }
                                                                                                                                                                    }

                                                                                                                                                                    function abrirStory(imagem) {
                                                                                                                                                                        document.getElementById("imagemStory").src = imagem;
                                                                                                                                                                            document.getElementById("story").style.display = "block";
                                                                                                                                                                            }

                                                                                                                                                                            function fecharStory() {
                                                                                                                                                                                document.getElementById("story").style.display = "none";
                                                                                                                                                                                }
}