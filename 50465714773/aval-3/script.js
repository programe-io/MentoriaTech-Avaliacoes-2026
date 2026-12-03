
// BOTÃO DE CURTIR
function curtirPostagem(botao) {
    const icone = botao.querySelector("i");

        if (icone.classList.contains("bx-heart")) {
                icone.classList.remove("bx-heart");
                        icone.classList.add("bxs-heart");
                                icone.style.color = "red";
                                    } else {
                                            icone.classList.remove("bxs-heart");
                                                    icone.classList.add("bx-heart");
                                                            icone.style.color = "black";
                                                                }
                                                                }

                                                                // ADICIONAR STORY
                                                                function adicionarStory() {
                                                                    const nome = prompt("Digite seu nome:");

                                                                        if (nome && nome.trim() !== "") {
                                                                                alert("Story de " + nome + " adicionado!");
                                                                                    }
                                                                                    }

                                                                                    // MENU
                                                                                    function abrirMenu() {
                                                                                        alert("Menu do Instagram aberto!");
                                                                                        }

                                                                                        // COMENTÁRIOS
                                                                                        function comentar() {
                                                                                            const comentario = prompt("Digite seu comentário:");

                                                                                                if (comentario && comentario.trim() !== "") {
                                                                                                        alert("Comentário enviado: " + comentario);
                                                                                                            }
                                                                                                            }
                                                                                                            