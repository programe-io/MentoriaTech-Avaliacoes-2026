
function curtir(botao) {
    if (botao.innerHTML === "♡") {
            botao.innerHTML = "❤️";
                    botao.style.color = "red";
                        } else {
                                botao.innerHTML = "♡";
                                        botao.style.color = "black";
                                            }
                                            }

                                            function comentar() {
                                                alert("Área de comentários! 💬");
                                                }

                                                function mostrarMensagem(mensagem) {
                                                    alert(mensagem);
                                                    }

                                                    document.querySelectorAll(".comentario").forEach(campo => {
                                                        campo.addEventListener("keydown", function(event) {
                                                                if (event.key === "Enter" && this.value.trim() !== "") {
                                                                            const novoComentario = document.createElement("p");
                                                                                        novoComentario.innerHTML = "<b>milena:</b> " + this.value;
                                                                                                    this.parentElement.appendChild(novoComentario);
                                                                                                                this.value = "";
                                                                                                                        }
                                                                                                                            });
                                                                                                                            });
                                                                                                                            