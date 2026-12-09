
function curtir(botao) {
    botao.classList.toggle("liked");

        if (botao.innerHTML === "♡") {
                botao.innerHTML = "♥";
                    } else {
                            botao.innerHTML = "♡";
                                }
                                }

                                function salvar(botao) {
                                    botao.classList.toggle("saved");
                                        alert("Publicação atualizada nos salvos!");
                                        }

                                        function comentar() {
                                            let texto = prompt("Digite seu comentário:");

                                                if (texto && texto.trim() !== "") {
                                                        alert("Comentário adicionado: " + texto);
                                                            }
                                                            }

                                                            function compartilhar() {
                                                                alert("Compartilhamento em breve!");
                                                                }

                                                                function publicar() {
                                                                    let legenda = prompt("Escreva a legenda da publicação:");

                                                                        if (legenda && legenda.trim() !== "") {
                                                                                alert("Publicação de demonstração criada: " + legenda);
                                                                                    }
                                                                                    }

                                                                                    function notificacoes() {
                                                                                        alert("Você não tem notificações novas!");
                                                                                        }

                                                                                        function mensagens() {
                                                                                            alert("Mensagens em breve!");
                                                                                            }

                                                                                            function esconderTudo() {
                                                                                                document.getElementById("feed").style.display = "none";
                                                                                                    document.getElementById("busca").style.display = "none";
                                                                                                        document.getElementById("perfil").style.display = "none";
                                                                                                            document.querySelector(".stories").style.display = "none";
                                                                                                            }

                                                                                                            function inicio() {
                                                                                                                esconderTudo();
                                                                                                                    document.getElementById("feed").style.display = "block";
                                                                                                                        document.querySelector(".stories").style.display = "flex";
                                                                                                                        }

                                                                                                                        function abrirBusca() {
                                                                                                                            esconderTudo();
                                                                                                                                document.getElementById("busca").style.display = "block";
                                                                                                                                }

                                                                                                                                function perfil() {
                                                                                                                                    esconderTudo();
                                                                                                                                        document.getElementById("perfil").style.display = "block";
                                                                                                                                        }
                                                                                                                                        